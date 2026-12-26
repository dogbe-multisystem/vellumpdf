import { useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Copy, Download, RefreshCw } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, withLang, type Lang } from '../../lib/i18n'
import { baseName, downloadBlob, openPdfJsDoc, readFileBytes, closePdfJsDoc } from '../../lib/pdf'
import { confierDernierDepot } from '../../lib/relais'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('pdf-vers-markdown')!

/**
 * ---------------------------------------------------------------------
 * Heuristiques de reconstruction Markdown
 * ---------------------------------------------------------------------
 *
 * pdf.js ne connaît que des glyphes positionnés sur la page : il n'y a ni
 * titre, ni paragraphe, ni liste dans un PDF — seulement du texte à des
 * coordonnées précises, dans une police et une taille données. Le
 * Markdown produit ici est donc une DÉDUCTION à partir de la mise en
 * forme visuelle, pas une extraction fiable d'une structure réelle :
 *
 *  1. Les éléments de `getTextContent()` sont d'abord regroupés en LIGNES
 *     selon leur position verticale (`transform[5]`) : deux éléments dont
 *     l'ordonnée diffère de moins d'une fraction de la taille de police
 *     appartiennent à la même ligne. Un espace est inséré entre deux
 *     éléments d'une même ligne si un blanc visible les sépare (pdf.js
 *     scinde parfois un mot en plusieurs fragments sans espace explicite).
 *
 *  2. La taille de police du CORPS DE TEXTE est déduite comme la taille la
 *     plus fréquente sur l'ensemble du document — pondérée par le nombre
 *     de caractères, pour qu'un long paragraphe pèse plus qu'un titre de
 *     trois mots. Les tailles nettement plus grandes que ce corps de texte
 *     forment des paliers de titres : la plus grande taille rencontrée
 *     devient `#`, la suivante `##`, toutes les autres `###`.
 *
 *  3. Une ligne commençant par une puce (•, -, –, *) ou une numérotation
 *     (« 1. », « 12) ») devient un élément de liste Markdown. Les lignes
 *     suivantes qui continuent visuellement le même bloc (écart vertical
 *     et taille de police proches) sont rattachées au même paragraphe ou
 *     au même élément de liste plutôt que d'en ouvrir un nouveau.
 *
 *  4. Les caractères `*`, `_` et `#` en tête de ligne, s'ils traînent dans
 *     le texte source, sont échappés pour ne pas être réinterprétés comme
 *     de la syntaxe Markdown involontaire.
 *
 * Limite assumée : une mise en page à colonnes multiples ou un tableau
 * produira du texte mélangé ou plat, car cette heuristique ne raisonne
 * que par ligne horizontale, pas par région de page. Aucun tableau n'est
 * reconstruit — c'est explicitement hors de portée.
 */

interface RawLine {
  text: string
  fontSize: number
  x: number
  y: number
}

type BlockKind = 'heading' | 'list' | 'paragraph'

interface Block {
  kind: BlockKind
  level?: 1 | 2 | 3
  ordered?: boolean
  marker?: string
  text: string
}

const BULLET_RE = /^[•*\-–]\s+(.+)$/
const NUMBERED_RE = /^(\d{1,3})[.)]\s+(.+)$/

/** Regroupe les éléments de texte d'une page en lignes, par position verticale. */
function buildLines(
  items: { str: string; transform: number[]; width: number }[],
): RawLine[] {
  const lines: (RawLine & { endX: number })[] = []

  for (const item of items) {
    if (!item.str || item.str.trim() === '') continue
    const size = Math.abs(item.transform[3]) || 1
    const x = item.transform[4]
    const y = item.transform[5]
    const last = lines[lines.length - 1]
    const tolerance = Math.max(size, last?.fontSize ?? size) * 0.4

    if (last && Math.abs(y - last.y) <= tolerance) {
      const gap = x - last.endX
      last.text += (gap > size * 0.25 ? ' ' : '') + item.str
      last.endX = Math.max(last.endX, x + item.width)
      last.fontSize = Math.max(last.fontSize, size)
    } else {
      lines.push({ text: item.str, fontSize: size, x, y, endX: x + item.width })
    }
  }

  return lines
    .map(({ text, fontSize, x, y }) => ({ text: text.trim(), fontSize, x, y }))
    .filter((l) => l.text !== '')
}

/** Taille de police du corps de texte : la plus fréquente, pondérée en caractères. */
function computeBodyFontSize(lines: RawLine[]): number {
  const weightBySize = new Map<number, number>()
  for (const line of lines) {
    const rounded = Math.round(line.fontSize)
    weightBySize.set(rounded, (weightBySize.get(rounded) ?? 0) + line.text.length)
  }
  let best = 11
  let bestWeight = -1
  for (const [size, weight] of weightBySize) {
    if (weight > bestWeight) {
      bestWeight = weight
      best = size
    }
  }
  return best
}

/** Paliers de titres : tailles nettement plus grandes que le corps de texte, triées. */
function computeHeadingTiers(lines: RawLine[], bodySize: number): number[] {
  const sizes = new Set<number>()
  for (const line of lines) {
    const rounded = Math.round(line.fontSize)
    if (rounded > bodySize * 1.15) sizes.add(rounded)
  }
  return [...sizes].sort((a, b) => b - a)
}

function headingLevelFor(size: number, tiers: number[]): 1 | 2 | 3 | null {
  const idx = tiers.indexOf(Math.round(size))
  if (idx === -1) return null
  return (Math.min(idx, 2) + 1) as 1 | 2 | 3
}

/** Échappe les caractères Markdown involontaires, sans toucher à la syntaxe qu'on génère nous-mêmes. */
function escapeMarkdown(text: string): string {
  let out = text.replace(/[*_]/g, (m) => `\\${m}`)
  if (out.startsWith('#')) out = `\\${out}`
  return out
}

/** Regroupe les lignes classées d'une page en blocs (titres, listes, paragraphes). */
function groupBlocks(lines: RawLine[], headingTiers: number[]): Block[] {
  const blocks: Block[] = []
  let prevLine: RawLine | null = null

  for (const line of lines) {
    const level = headingLevelFor(line.fontSize, headingTiers)
    const bulletMatch = !level ? line.text.match(BULLET_RE) : null
    const numberedMatch = !level && !bulletMatch ? line.text.match(NUMBERED_RE) : null

    const gap = prevLine ? prevLine.y - line.y : Infinity
    const normalGap = (prevLine?.fontSize ?? line.fontSize) * 1.35
    const closeToPrev = gap <= normalGap
    const sameSizeAsPrev = prevLine ? Math.abs(line.fontSize - prevLine.fontSize) < 0.75 : false
    const last = blocks[blocks.length - 1]

    if (level) {
      if (last && last.kind === 'heading' && last.level === level && closeToPrev) {
        last.text += ` ${line.text}`
      } else {
        blocks.push({ kind: 'heading', level, text: line.text })
      }
    } else if (bulletMatch) {
      blocks.push({ kind: 'list', ordered: false, text: bulletMatch[1].trim() })
    } else if (numberedMatch) {
      blocks.push({
        kind: 'list',
        ordered: true,
        marker: numberedMatch[1],
        text: numberedMatch[2].trim(),
      })
    } else if (last && (last.kind === 'paragraph' || last.kind === 'list') && closeToPrev && sameSizeAsPrev) {
      last.text += ` ${line.text}`
    } else {
      blocks.push({ kind: 'paragraph', text: line.text })
    }

    prevLine = line
  }

  return blocks
}

function renderBlock(block: Block): string {
  if (block.kind === 'heading') {
    return `${'#'.repeat(block.level ?? 1)} ${escapeMarkdown(block.text)}`
  }
  if (block.kind === 'list') {
    const text = escapeMarkdown(block.text)
    return block.ordered ? `${block.marker}. ${text}` : `- ${text}`
  }
  return escapeMarkdown(block.text)
}

/** Assemble les blocs d'une page en Markdown, sans ligne vide entre deux puces d'une même liste. */
function renderPageMarkdown(blocks: Block[]): string {
  const parts: string[] = []
  for (let i = 0; i < blocks.length; i++) {
    if (i > 0) {
      const tightList = blocks[i - 1].kind === 'list' && blocks[i].kind === 'list'
      parts.push(tightList ? '\n' : '\n\n')
    }
    parts.push(renderBlock(blocks[i]))
  }
  return parts.join('')
}

interface Copy {
  dropLabel: string
  dropHint: string
  busyPreparing: string
  progressPage: (n: number, total: number) => string
  stats: (chars: number) => string
  pageBreaksLabel: string
  pageBreaksHint: string
  disclaimer: string
  downloadMd: string
  copy: string
  copied: string
  restart: string
  copyError: string
  errorNoText: string
  errorNoTextLink: string
  errorPassword: string
  errorGeneric: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'La conversion démarre automatiquement, dès le dépôt',
    busyPreparing: 'Conversion en Markdown…',
    progressPage: (n, total) => `Page ${n} sur ${total}`,
    stats: (chars) => `${chars.toLocaleString('fr-CH')} caractères de Markdown`,
    pageBreaksLabel: 'Séparer les pages par une ligne ---',
    pageBreaksHint: 'À désactiver pour un document continu, sans repère de page',
    disclaimer:
      'La structure (titres, listes) est déduite de la mise en forme visuelle du PDF, elle n’est pas garantie : un document sans hiérarchie typographique claire donnera du texte plat. Les tableaux ne sont pas reconstruits.',
    downloadMd: 'Télécharger .md',
    copy: 'Copier',
    copied: 'Copié !',
    restart: 'Recommencer',
    copyError: 'La copie dans le presse-papiers a échoué. Utilisez le téléchargement.',
    errorNoText:
      'Aucun texte n’a pu être extrait de ce PDF. Il s’agit probablement d’un document scanné (composé d’images) : passez-le d’abord par l’outil OCR pour le rendre lisible.',
    errorNoTextLink: 'Rendre ce PDF lisible (OCR)',
    errorPassword: 'Ce PDF est protégé par mot de passe : son texte ne peut pas être extrait.',
    errorGeneric:
      'Impossible de convertir ce PDF en Markdown. Vérifiez qu’il s’agit bien d’un fichier valide.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropHint: 'Die Umwandlung startet automatisch, sobald Sie die Datei ablegen',
    busyPreparing: 'Umwandlung in Markdown…',
    progressPage: (n, total) => `Seite ${n} von ${total}`,
    stats: (chars) => `${chars.toLocaleString('de-CH')} Zeichen Markdown`,
    pageBreaksLabel: 'Seiten mit einer Linie --- trennen',
    pageBreaksHint: 'Deaktivieren für ein durchgehendes Dokument ohne Seitenmarkierung',
    disclaimer:
      'Die Struktur (Überschriften, Listen) wird aus der visuellen Formatierung des PDF abgeleitet und ist nicht garantiert: Ein Dokument ohne klare typografische Hierarchie ergibt reinen Fliesstext. Tabellen werden nicht rekonstruiert.',
    downloadMd: '.md herunterladen',
    copy: 'Kopieren',
    copied: 'Kopiert!',
    restart: 'Neu starten',
    copyError: 'Das Kopieren in die Zwischenablage ist fehlgeschlagen. Nutzen Sie den Download.',
    errorNoText:
      'Aus diesem PDF konnte kein Text extrahiert werden. Es handelt sich wahrscheinlich um ein gescanntes Dokument (aus Bildern): Nutzen Sie zuerst das OCR-Werkzeug, um es lesbar zu machen.',
    errorNoTextLink: 'Dieses PDF lesbar machen (OCR)',
    errorPassword: 'Dieses PDF ist passwortgeschützt: Sein Text kann nicht extrahiert werden.',
    errorGeneric:
      'Dieses PDF kann nicht in Markdown umgewandelt werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropHint: 'La conversione parte automaticamente non appena depositato',
    busyPreparing: 'Conversione in Markdown in corso…',
    progressPage: (n, total) => `Pagina ${n} di ${total}`,
    stats: (chars) => `${chars.toLocaleString('it-CH')} caratteri di Markdown`,
    pageBreaksLabel: 'Separi le pagine con una riga ---',
    pageBreaksHint: 'Da disattivare per un documento continuo, senza indicatore di pagina',
    disclaimer:
      'La struttura (titoli, elenchi) è dedotta dalla formattazione visiva del PDF, non è garantita: un documento privo di una chiara gerarchia tipografica produrrà testo semplice. Le tabelle non vengono ricostruite.',
    downloadMd: 'Scarica .md',
    copy: 'Copia',
    copied: 'Copiato!',
    restart: 'Ricominci',
    copyError: 'La copia negli appunti non è riuscita. Utilizzi il download.',
    errorNoText:
      'Non è stato possibile estrarre testo da questo PDF. Si tratta probabilmente di un documento scansionato (composto da immagini): lo passi prima dallo strumento OCR per renderlo leggibile.',
    errorNoTextLink: 'Renda leggibile questo PDF (OCR)',
    errorPassword: 'Questo PDF è protetto da password: il suo testo non può essere estratto.',
    errorGeneric: 'Impossibile convertire questo PDF in Markdown. Verifichi che sia un file valido.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'Conversion starts automatically as soon as you drop the file',
    busyPreparing: 'Converting to Markdown…',
    progressPage: (n, total) => `Page ${n} of ${total}`,
    stats: (chars) => `${chars.toLocaleString('en-US')} Markdown characters`,
    pageBreaksLabel: 'Separate pages with a --- line',
    pageBreaksHint: 'Turn off for a continuous document, without page markers',
    disclaimer:
      'The structure (headings, lists) is inferred from the PDF’s visual formatting, so it isn’t guaranteed: a document without a clear typographic hierarchy will produce plain text. Tables are not reconstructed.',
    downloadMd: 'Download .md',
    copy: 'Copy',
    copied: 'Copied!',
    restart: 'Start over',
    copyError: 'Copying to the clipboard failed. Use the download instead.',
    errorNoText:
      'No text could be extracted from this PDF. It’s probably a scanned document (made up of images): run it through the OCR tool first to make it readable.',
    errorNoTextLink: 'Make this PDF readable (OCR)',
    errorPassword: 'This PDF is password-protected: its text cannot be extracted.',
    errorGeneric: 'This PDF could not be converted to Markdown. Make sure it’s a valid file.',
  },
  es: {
    dropLabel: 'Arrastre su PDF aquí',
    dropHint: 'La conversión empieza automáticamente en cuanto lo suelte',
    busyPreparing: 'Convirtiendo a Markdown…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    stats: (chars) => `${chars.toLocaleString('es-ES')} caracteres de Markdown`,
    pageBreaksLabel: 'Separar las páginas con una línea ---',
    pageBreaksHint: 'Desactive para un documento continuo, sin marca de página',
    disclaimer:
      'La estructura (títulos, listas) se deduce del formato visual del PDF, no está garantizada: un documento sin una jerarquía tipográfica clara producirá texto plano. Las tablas no se reconstruyen.',
    downloadMd: 'Descargar .md',
    copy: 'Copiar',
    copied: '¡Copiado!',
    restart: 'Volver a empezar',
    copyError: 'La copia al portapapeles falló. Utilice la descarga.',
    errorNoText:
      'No se pudo extraer ningún texto de este PDF. Probablemente se trate de un documento escaneado (compuesto por imágenes): páselo primero por la herramienta OCR para hacerlo legible.',
    errorNoTextLink: 'Hacer legible este PDF (OCR)',
    errorPassword: 'Este PDF está protegido con contraseña: su texto no se puede extraer.',
    errorGeneric:
      'No se pudo convertir este PDF a Markdown. Compruebe que se trate de un archivo válido.',
  },
  pt: {
    dropLabel: 'Arraste o seu PDF para cá',
    dropHint: 'A conversão começa automaticamente assim que você soltar o arquivo',
    busyPreparing: 'Convertendo para Markdown…',
    progressPage: (n, total) => `Página ${n} de ${total}`,
    stats: (chars) => `${chars.toLocaleString('pt-BR')} caracteres de Markdown`,
    pageBreaksLabel: 'Separar as páginas com uma linha ---',
    pageBreaksHint: 'Desative para um documento contínuo, sem marca de página',
    disclaimer:
      'A estrutura (títulos, listas) é deduzida da formatação visual do PDF, não é garantida: um documento sem hierarquia tipográfica clara produzirá texto simples. As tabelas não são reconstruídas.',
    downloadMd: 'Baixar .md',
    copy: 'Copiar',
    copied: 'Copiado!',
    restart: 'Recomeçar',
    copyError: 'A cópia para a área de transferência falhou. Use o download.',
    errorNoText:
      'Não foi possível extrair nenhum texto deste PDF. Provavelmente é um documento digitalizado (composto de imagens): passe-o primeiro pela ferramenta de OCR para torná-lo legível.',
    errorNoTextLink: 'Tornar este PDF legível (OCR)',
    errorPassword: 'Este PDF está protegido por senha: o texto não pode ser extraído.',
    errorGeneric:
      'Não foi possível converter este PDF para Markdown. Verifique se é um arquivo válido.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'फ़ाइल डालते ही रूपांतरण अपने आप शुरू हो जाता है',
    busyPreparing: 'Markdown में बदला जा रहा है…',
    progressPage: (n, total) => `पृष्ठ ${n} / ${total}`,
    stats: (chars) => `${chars.toLocaleString('hi-IN')} अक्षरों का Markdown`,
    pageBreaksLabel: 'पृष्ठों को --- वाली पंक्ति से अलग करें',
    pageBreaksHint: 'बिना पृष्ठ-चिह्न वाले लगातार दस्तावेज़ के लिए इसे बंद करें',
    disclaimer:
      'संरचना (शीर्षक, सूचियाँ) PDF के दृश्य फ़ॉर्मेट से अनुमानित की जाती है, उसकी कोई गारंटी नहीं: जिस दस्तावेज़ में टाइपोग्राफ़ी का स्पष्ट पदानुक्रम नहीं है, उससे सादा टेक्स्ट ही मिलेगा। तालिकाएँ दोबारा नहीं बनाई जातीं।',
    downloadMd: '.md डाउनलोड करें',
    copy: 'कॉपी करें',
    copied: 'कॉपी हो गया!',
    restart: 'फिर से शुरू करें',
    copyError: 'क्लिपबोर्ड में कॉपी नहीं हो सकी। डाउनलोड का इस्तेमाल करें।',
    errorNoText:
      'इस PDF से कोई टेक्स्ट नहीं निकाला जा सका। संभवतः यह स्कैन किया हुआ दस्तावेज़ है (इमेज से बना): उसे पढ़ने योग्य बनाने के लिए पहले OCR टूल से गुज़ारें।',
    errorNoTextLink: 'इस PDF को पढ़ने योग्य बनाएँ (OCR)',
    errorPassword: 'यह PDF पासवर्ड से सुरक्षित है: इसका टेक्स्ट नहीं निकाला जा सकता।',
    errorGeneric:
      'इस PDF को Markdown में नहीं बदला जा सका। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'يبدأ التحويل تلقائيًا بمجرد الإفلات',
    busyPreparing: 'جارٍ التحويل إلى Markdown…',
    progressPage: (n, total) => `الصفحة ${n} من ${total}`,
    stats: (chars) => `عدد أحرف Markdown: ${chars.toLocaleString('en-US')}`,
    pageBreaksLabel: 'فصل الصفحات بسطر ---',
    pageBreaksHint: 'عطّله لمستند متواصل، بلا علامات للصفحات',
    disclaimer:
      'تُستنتج البنية (العناوين والقوائم) من التنسيق البصري لملف PDF، وهي غير مضمونة: فالمستند الذي لا يملك تسلسلًا هرميًا طباعيًا واضحًا سينتج نصًا مسطحًا. ولا تُعاد بناء الجداول.',
    downloadMd: 'تنزيل .md',
    copy: 'نسخ',
    copied: 'تم النسخ!',
    restart: 'البدء من جديد',
    copyError: 'فشل النسخ إلى الحافظة. استخدم التنزيل.',
    errorNoText:
      'تعذّر استخراج أي نص من ملف PDF هذا. غالبًا ما يكون مستندًا ممسوحًا ضوئيًا (مكوّنًا من صور): مرّره أولًا بأداة OCR ليصبح مقروءًا.',
    errorNoTextLink: 'اجعل هذا الملف قابلًا للقراءة (OCR)',
    errorPassword: 'ملف PDF هذا محمي بكلمة مرور: لا يمكن استخراج نصه.',
    errorGeneric:
      'تعذّر تحويل ملف PDF هذا إلى Markdown. تأكد من أنه ملف صالح.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'การแปลงเริ่มโดยอัตโนมัติทันทีที่วางไฟล์',
    busyPreparing: 'กำลังแปลงเป็น Markdown…',
    progressPage: (n, total) => `หน้า ${n} จาก ${total}`,
    stats: (chars) => `Markdown ${chars.toLocaleString('th-TH')} อักขระ`,
    pageBreaksLabel: 'คั่นหน้าด้วยบรรทัด ---',
    pageBreaksHint: 'ปิดตัวเลือกนี้สำหรับเอกสารต่อเนื่องที่ไม่ต้องการเครื่องหมายแบ่งหน้า',
    disclaimer:
      'โครงสร้าง (หัวเรื่อง รายการ) อนุมานจากการจัดรูปแบบทางสายตาของ PDF จึงไม่รับประกันความถูกต้อง เอกสารที่ไม่มีลำดับชั้นของตัวอักษรที่ชัดเจนจะได้ข้อความธรรมดา ตารางไม่ถูกสร้างขึ้นใหม่',
    downloadMd: 'ดาวน์โหลด .md',
    copy: 'คัดลอก',
    copied: 'คัดลอกแล้ว',
    restart: 'เริ่มใหม่',
    copyError: 'คัดลอกไปยังคลิปบอร์ดไม่สำเร็จ โปรดใช้การดาวน์โหลดแทน',
    errorNoText:
      'ดึงข้อความจาก PDF นี้ไม่ได้ น่าจะเป็นเอกสารที่สแกนมา (ประกอบด้วยรูปภาพ) โปรดนำไปผ่านเครื่องมือ OCR ก่อนเพื่อให้อ่านได้',
    errorNoTextLink: 'ทำให้ PDF นี้อ่านได้ (OCR)',
    errorPassword: 'PDF นี้ป้องกันด้วยรหัสผ่าน จึงดึงข้อความไม่ได้',
    errorGeneric:
      'แปลง PDF นี้เป็น Markdown ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
  },
  ja: {
    dropLabel: 'ここにPDFをドラッグ',
    dropHint: 'ファイルをドロップすると、変換が自動的に始まります',
    busyPreparing: 'Markdownに変換しています…',
    progressPage: (n, total) => `${total}ページ中${n}ページ目`,
    stats: (chars) => `Markdown ${chars.toLocaleString('ja-JP')}文字`,
    pageBreaksLabel: 'ページの区切りに --- の行を入れる',
    pageBreaksHint: 'ページの目印のない、つながった文書にするには、オフにしてください',
    disclaimer:
      '構造（見出し、リスト）はPDFの見た目の書式から推定されるもので、保証されません。文字の大きさなどによる階層がはっきりしていないドキュメントは、プレーンテキストになります。表は再構成されません。',
    downloadMd: '.mdをダウンロード',
    copy: 'コピー',
    copied: 'コピーしました',
    restart: 'やり直す',
    copyError: 'クリップボードへのコピーに失敗しました。ダウンロードをご利用ください。',
    errorNoText:
      'このPDFからテキストを取り出せませんでした。画像で構成されたスキャン文書の可能性があります。先にOCRツールに通して、読み取れる状態にしてください。',
    errorNoTextLink: 'このPDFを読み取れる状態にする（OCR）',
    errorPassword: 'このPDFはパスワードで保護されているため、テキストを取り出せません。',
    errorGeneric:
      'このPDFをMarkdownに変換できませんでした。有効なファイルかどうかご確認ください。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Конвертація починається автоматично, щойно Ви перетягнете файл',
    busyPreparing: 'Конвертація в Markdown…',
    progressPage: (n, total) => `Сторінка ${n} із ${total}`,
    stats: (chars) => `Символів Markdown: ${chars.toLocaleString('uk-UA')}`,
    pageBreaksLabel: 'Розділяти сторінки рядком ---',
    pageBreaksHint: 'Вимкніть для суцільного документа, без позначки сторінки',
    disclaimer:
      'Структура (заголовки, списки) виводиться з візуального форматування PDF і не гарантується: документ без чіткої типографської ієрархії дасть простий текст. Таблиці не відтворюються.',
    downloadMd: 'Завантажити .md',
    copy: 'Копіювати',
    copied: 'Скопійовано!',
    restart: 'Почати спочатку',
    copyError: 'Не вдалося скопіювати в буфер обміну. Скористайтеся завантаженням.',
    errorNoText:
      'Не вдалося витягти жодного тексту з цього PDF. Імовірно, це відсканований документ (складений із зображень): спершу пропустіть його через інструмент OCR, щоб зробити його читабельним.',
    errorNoTextLink: 'Зробити цей PDF читабельним (OCR)',
    errorPassword: 'Цей PDF захищено паролем: текст витягти не можна.',
    errorGeneric:
      'Не вдалося конвертувати цей PDF у Markdown. Перевірте, чи це дійсний файл.',
  },
  ko: {
    dropLabel: 'PDF를 여기로 끌어다 놓으세요',
    dropHint: '파일을 놓으면 변환이 자동으로 시작됩니다',
    busyPreparing: 'Markdown으로 변환하는 중…',
    progressPage: (n, total) => `${total}페이지 중 ${n}페이지`,
    stats: (chars) => `Markdown ${chars.toLocaleString('ko-KR')}자`,
    pageBreaksLabel: '페이지를 --- 줄로 구분',
    pageBreaksHint: '페이지 표시 없이 이어지는 문서를 원하면 끄세요',
    disclaimer:
      '구조(제목, 목록)는 PDF의 시각적 서식에서 추정한 것이며 보장되지 않습니다. 글꼴 서식에 뚜렷한 위계가 없는 문서는 일반 텍스트가 됩니다. 표는 다시 구성되지 않습니다.',
    downloadMd: '.md 내려받기',
    copy: '복사',
    copied: '복사됨!',
    restart: '다시 시작',
    copyError: '클립보드로 복사하지 못했습니다. 내려받기를 이용해 주세요.',
    errorNoText:
      '이 PDF에서 텍스트를 추출할 수 없습니다. 이미지로 이루어진 스캔 문서일 가능성이 높습니다. 먼저 OCR 도구로 처리하여 읽을 수 있게 만드세요.',
    errorNoTextLink: '이 PDF를 읽을 수 있게 만들기(OCR)',
    errorPassword: '이 PDF는 비밀번호로 보호되어 있어 텍스트를 추출할 수 없습니다.',
    errorGeneric:
      '이 PDF를 Markdown으로 변환할 수 없습니다. 올바른 파일인지 확인해 주세요.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Преобразование начинается автоматически, сразу после загрузки',
    busyPreparing: 'Преобразование в Markdown…',
    progressPage: (n, total) => `Страница ${n} из ${total}`,
    stats: (chars) => `Markdown: ${chars.toLocaleString('ru-RU')} ${formaRu(chars, 'символ', 'символа', 'символов')}`,
    pageBreaksLabel: 'Разделять страницы строкой ---',
    pageBreaksHint: 'Отключите для сплошного документа без отметок страниц',
    disclaimer:
      'Структура (заголовки, списки) определяется по визуальному оформлению PDF и не гарантируется: документ без чёткой типографской иерархии даст простой текст. Таблицы не восстанавливаются.',
    downloadMd: 'Скачать .md',
    copy: 'Копировать',
    copied: 'Скопировано!',
    restart: 'Начать заново',
    copyError: 'Не удалось скопировать в буфер обмена. Воспользуйтесь скачиванием.',
    errorNoText:
      'Не удалось извлечь текст из этого PDF. Скорее всего, это отсканированный документ (состоящий из изображений): сначала пропустите его через инструмент OCR, чтобы сделать его читаемым.',
    errorNoTextLink: 'Сделать этот PDF читаемым (OCR)',
    errorPassword: 'Этот PDF защищён паролем: его текст невозможно извлечь.',
    errorGeneric:
      'Не удалось преобразовать этот PDF в Markdown. Убедитесь, что это действительно исправный файл.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '放入后会自动开始转换',
    busyPreparing: '正在转换为 Markdown…',
    progressPage: (n, total) => `第 ${n} 页，共 ${total} 页`,
    stats: (chars) => `${chars.toLocaleString('zh-CN')} 个 Markdown 字符`,
    pageBreaksLabel: '用一行 --- 分隔各页',
    pageBreaksHint: '如果希望得到没有页面标记的连续文档，请关闭此项',
    disclaimer:
      '结构（标题、列表）是根据 PDF 的视觉排版推断出来的，并不能保证准确：没有清晰字体层级的文档，只会得到平铺的文字。表格不会被重建。',
    downloadMd: '下载 .md',
    copy: '复制',
    copied: '已复制！',
    restart: '重新开始',
    copyError: '复制到剪贴板失败。请改用下载。',
    errorNoText:
      '无法从此 PDF 中提取任何文字。它很可能是扫描文档（由图片组成）：请先用 OCR 工具让它变得可读。',
    errorNoTextLink: '让此 PDF 可读（OCR）',
    errorPassword: '此 PDF 受密码保护：无法提取其中的文字。',
    errorGeneric:
      '无法将此 PDF 转换为 Markdown。请确认它是有效的文件。',
  },
  pl: {
    dropLabel: 'Przeciągnij tutaj swój plik PDF',
    dropHint: 'Konwersja rozpoczyna się automatycznie zaraz po upuszczeniu pliku',
    busyPreparing: 'Konwertowanie na Markdown…',
    progressPage: (n, total) => `Strona ${n} z ${total}`,
    stats: (chars) => `${chars.toLocaleString('pl-PL')} znaków Markdown`,
    pageBreaksLabel: 'Rozdziel strony linią ---',
    pageBreaksHint: 'Wyłącz dla ciągłego dokumentu, bez oznaczeń stron',
    disclaimer:
      'Struktura (nagłówki, listy) jest wywnioskowana z wizualnego formatowania pliku PDF, więc nie jest gwarantowana: dokument bez wyraźnej hierarchii typograficznej da zwykły tekst. Tabele nie są odtwarzane.',
    downloadMd: 'Pobierz .md',
    copy: 'Kopiuj',
    copied: 'Skopiowano!',
    restart: 'Zacznij od nowa',
    copyError: 'Kopiowanie do schowka nie powiodło się. Skorzystaj z pobierania.',
    errorNoText:
      'Nie udało się wyodrębnić żadnego tekstu z tego pliku PDF. To prawdopodobnie zeskanowany dokument (złożony z obrazów): przepuść go najpierw przez narzędzie OCR, aby stał się czytelny.',
    errorNoTextLink: 'Uczyń ten plik PDF czytelnym (OCR)',
    errorPassword: 'Ten plik PDF jest zabezpieczony hasłem: nie można wyodrębnić tekstu.',
    errorGeneric:
      'Nie udało się przekonwertować tego pliku PDF na Markdown. Sprawdź, czy to prawidłowy plik.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya sürükleyin',
    dropHint: 'Dosyayı bıraktığınız anda dönüştürme otomatik olarak başlar',
    busyPreparing: 'Markdown’a dönüştürülüyor…',
    progressPage: (n, total) => `${total} sayfadan ${n}.`,
    stats: (chars) => `${chars.toLocaleString('tr-TR')} Markdown karakteri`,
    pageBreaksLabel: 'Sayfaları bir --- çizgisiyle ayır',
    pageBreaksHint: 'Sayfa işareti olmadan, kesintisiz bir belge için devre dışı bırakın',
    disclaimer:
      'Yapı (başlıklar, listeler) PDF’in görsel biçimlendirmesinden çıkarılır, garanti edilmez: net bir tipografik hiyerarşisi olmayan bir belge sade metin üretecektir. Tablolar yeniden oluşturulmaz.',
    downloadMd: '.md indir',
    copy: 'Kopyala',
    copied: 'Kopyalandı!',
    restart: 'Yeniden başla',
    copyError: 'Panoya kopyalama başarısız oldu. İndirmeyi kullanın.',
    errorNoText:
      'Bu PDF’ten hiç metin çıkarılamadı. Muhtemelen taranmış (görüntülerden oluşan) bir belge: okunabilir hale getirmek için önce OCR aracından geçirin.',
    errorNoTextLink: 'Bu PDF’i okunabilir yap (OCR)',
    errorPassword: 'Bu PDF parola korumalı: metin çıkarılamıyor.',
    errorGeneric:
      'Bu PDF Markdown’a dönüştürülemedi. Geçerli bir dosya olduğundan emin olun.',
  },
  id: {
    dropLabel: 'Seret PDF Anda ke sini',
    dropHint: 'Konversi dimulai secara otomatis begitu berkas diunggah',
    busyPreparing: 'Mengonversi ke Markdown…',
    progressPage: (n, total) => `Halaman ${n} dari ${total}`,
    stats: (chars) => `${chars.toLocaleString('id-ID')} karakter Markdown`,
    pageBreaksLabel: 'Pisahkan halaman dengan garis ---',
    pageBreaksHint: 'Nonaktifkan untuk dokumen yang berkelanjutan, tanpa penanda halaman',
    disclaimer:
      'Struktur (judul, daftar) disimpulkan dari format visual PDF, tidak dijamin: dokumen tanpa hierarki tipografi yang jelas akan menghasilkan teks sederhana. Tabel tidak dibangun ulang.',
    downloadMd: 'Unduh .md',
    copy: 'Salin',
    copied: 'Tersalin!',
    restart: 'Mulai lagi',
    copyError: 'Penyalinan ke papan klip gagal. Gunakan unduhan.',
    errorNoText:
      'Tidak ada teks yang dapat diekstrak dari PDF ini. Kemungkinan ini dokumen hasil pindai (terdiri dari gambar): jalankan terlebih dahulu melalui alat OCR agar dapat dibaca.',
    errorNoTextLink: 'Buat PDF ini dapat dibaca (OCR)',
    errorPassword: 'PDF ini dilindungi kata sandi: teks tidak dapat diekstrak.',
    errorGeneric:
      'PDF ini tidak dapat dikonversi menjadi Markdown. Periksa apakah berkas ini valid.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'De conversie start automatisch zodra u het bestand loslaat',
    busyPreparing: 'Wordt geconverteerd naar Markdown…',
    progressPage: (n, total) => `Pagina ${n} van ${total}`,
    stats: (chars) => `${chars.toLocaleString('nl-NL')} tekens Markdown`,
    pageBreaksLabel: 'Pagina’s scheiden met een lijn ---',
    pageBreaksHint: 'Schakel dit uit voor een doorlopend document, zonder paginamarkering',
    disclaimer:
      'De structuur (titels, lijsten) wordt afgeleid uit de visuele opmaak van de PDF en is niet gegarandeerd: een document zonder duidelijke typografische hiërarchie levert platte tekst op. Tabellen worden niet gereconstrueerd.',
    downloadMd: '.md downloaden',
    copy: 'Kopiëren',
    copied: 'Gekopieerd!',
    restart: 'Opnieuw beginnen',
    copyError: 'Kopiëren naar het klembord is mislukt. Gebruik de download.',
    errorNoText:
      'Er kon geen tekst uit deze PDF worden gehaald. Waarschijnlijk gaat het om een gescand document (opgebouwd uit afbeeldingen): gebruik eerst de OCR-tool om het leesbaar te maken.',
    errorNoTextLink: 'Deze PDF leesbaar maken (OCR)',
    errorPassword: 'Deze PDF is met een wachtwoord beveiligd: de tekst kan niet worden geëxtraheerd.',
    errorGeneric:
      'Deze PDF kan niet naar Markdown worden geconverteerd. Controleer of het een geldig bestand is.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Quá trình chuyển đổi bắt đầu tự động ngay khi thả tệp vào',
    busyPreparing: 'Đang chuyển đổi sang Markdown…',
    progressPage: (n, total) => `Trang ${n} trên ${total}`,
    stats: (chars) => `${chars.toLocaleString('vi-VN')} ký tự Markdown`,
    pageBreaksLabel: 'Ngăn cách các trang bằng một dòng ---',
    pageBreaksHint: 'Tắt tùy chọn này cho một tài liệu liên tục, không có dấu hiệu ngắt trang',
    disclaimer:
      'Cấu trúc (tiêu đề, danh sách) được suy ra từ định dạng hiển thị của PDF, không được đảm bảo: một tài liệu không có phân cấp kiểu chữ rõ ràng sẽ cho ra văn bản đơn giản. Các bảng không được dựng lại.',
    downloadMd: 'Tải xuống .md',
    copy: 'Sao chép',
    copied: 'Đã sao chép!',
    restart: 'Bắt đầu lại',
    copyError: 'Sao chép vào bộ nhớ tạm thất bại. Hãy dùng tính năng tải xuống.',
    errorNoText:
      'Không thể trích xuất văn bản nào từ tệp PDF này. Có lẽ đây là tài liệu đã quét (gồm toàn hình ảnh): hãy xử lý qua công cụ OCR trước để làm cho tài liệu đọc được.',
    errorNoTextLink: 'Làm cho PDF này đọc được (OCR)',
    errorPassword: 'Tệp PDF này được bảo vệ bằng mật khẩu: không thể trích xuất văn bản.',
    errorGeneric:
      'Không thể chuyển đổi tệp PDF này sang Markdown. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
  },
}

export default function PdfToMarkdown() {
  const lang = langFromPath(useLocation().pathname)
  const t = COPY[lang]
  const [file, setFile] = useState<File | null>(null)
  const [pageMarkdowns, setPageMarkdowns] = useState<string[]>([])
  const [withPageBreaks, setWithPageBreaks] = useState(true)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [progressText, setProgressText] = useState('')
  const [copied, setCopied] = useState(false)

  const markdown = useMemo(
    () => pageMarkdowns.join(withPageBreaks ? '\n\n---\n\n' : '\n\n'),
    [pageMarkdowns, withPageBreaks],
  )

  const addFile = async (files: File[]) => {
    const f = files[0]
    if (!f) return
    setError('')
    setState('working')
    setProgressText(t.busyPreparing)
    try {
      const bytes = await readFileBytes(f)
      const doc = await openPdfJsDoc(bytes)
      const total: number = doc.numPages

      const linesByPage: RawLine[][] = []
      const allLines: RawLine[] = []

      for (let i = 0; i < total; i++) {
        setProgressText(t.progressPage(i + 1, total))
        // eslint-disable-next-line no-await-in-loop
        const page = await doc.getPage(i + 1)
        // eslint-disable-next-line no-await-in-loop
        const content = await page.getTextContent()
        const lines = buildLines(content.items)
        linesByPage.push(lines)
        allLines.push(...lines)
      }

      await closePdfJsDoc(doc)

      if (allLines.length === 0) {
        setError(t.errorNoText)
        setState('idle')
        return
      }

      const bodySize = computeBodyFontSize(allLines)
      const headingTiers = computeHeadingTiers(allLines, bodySize)

      const pages = linesByPage
        .map((lines) => renderPageMarkdown(groupBlocks(lines, headingTiers)))
        .filter((md) => md.trim() !== '')

      setFile(f)
      setPageMarkdowns(pages)
      setState('done')
    } catch (e) {
      const name = e instanceof Error ? e.name : ''
      const message = e instanceof Error ? e.message : ''
      setError(
        name === 'PasswordException' || /password|encrypt/i.test(message)
          ? t.errorPassword
          : t.errorGeneric,
      )
      setState('idle')
    }
  }

  const reset = () => {
    setFile(null)
    setPageMarkdowns([])
    setError('')
    setCopied(false)
    setState('idle')
  }

  const handleDownload = () => {
    if (!file) return
    downloadBlob(markdown, `${baseName(file.name)}.md`, 'text/markdown;charset=utf-8')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(markdown)
      window.dispatchEvent(new Event('vellum:usage'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setError(t.copyError)
    }
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={progressText || t.busyPreparing} />
      </ToolShell>
    )
  }

  if (state === 'done' && file) {
    return (
      <ToolShell tool={tool}>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <p className="truncate font-display text-lg font-semibold text-ink-900">
                {file.name}
              </p>
              <p className="text-xs text-ink-500">{t.stats(markdown.length)}</p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="gold" onClick={handleDownload}>
                <Download className="size-4" />
                {t.downloadMd}
              </Button>
              <Button variant="ghost" onClick={handleCopy}>
                {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
                {copied ? t.copied : t.copy}
              </Button>
            </div>
          </div>

          <label className="flex items-start gap-3 rounded-xl border border-ink-900/10 bg-white px-4 py-3">
            <input
              type="checkbox"
              checked={withPageBreaks}
              onChange={(e) => setWithPageBreaks(e.target.checked)}
              className="mt-0.5 size-4 rounded border-ink-900/30 accent-gold-500"
            />
            <span>
              <span className="text-sm font-semibold text-ink-900">{t.pageBreaksLabel}</span>
              <span className="mt-0.5 block text-xs text-ink-500">{t.pageBreaksHint}</span>
            </span>
          </label>

          <pre className="max-h-96 overflow-auto whitespace-pre-wrap rounded-2xl border border-ink-900/10 bg-vellum-100/60 p-5 font-mono text-xs leading-relaxed text-ink-800">
            {markdown}
          </pre>

          <p className="text-xs leading-relaxed text-ink-500">{t.disclaimer}</p>

          {error && <ErrorNote message={error} />}

          <button
            onClick={reset}
            className="inline-flex cursor-pointer items-center gap-2 self-center rounded-full px-5 py-3 text-sm font-medium text-ink-500 transition hover:text-ink-900"
          >
            <RefreshCw className="size-4" />
            {t.restart}
          </button>
        </div>
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        <FileDropzone
          accept="application/pdf"
          onFiles={addFile}
          label={t.dropLabel}
          hint={t.dropHint}
        />

        {error && (
          <div className="flex flex-col gap-2">
            <ErrorNote message={error} />
            {error === t.errorNoText && (
              <Link
                to={withLang('/outils/ocr', lang)}
                onClick={() => confierDernierDepot(withLang('/outils/ocr', lang))}
                className="self-start text-sm font-semibold text-gold-600 hover:text-gold-500"
              >
                {t.errorNoTextLink}
              </Link>
            )}
          </div>
        )}
      </div>
    </ToolShell>
  )
}
