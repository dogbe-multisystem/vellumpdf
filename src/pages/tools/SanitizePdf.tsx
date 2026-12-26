/**
 * Nettoie un PDF de ses mécanismes d'automatisation connus : action jouée à
 * l'ouverture (/OpenAction), actions additionnelles du catalogue et des
 * pages (/AA), scripts embarqués dans l'arbre /Names du catalogue
 * (/JavaScript), et actions de type JavaScript posées sur une annotation
 * (son /A ou son /AA). Les liens normaux (/URI) restent intacts : ce ne sont
 * pas des mécanismes d'exécution.
 *
 * Ce que cet outil NE FAIT PAS : ce n'est pas un antivirus. Il n'analyse ni
 * les images, ni les polices, ni les flux binaires embarqués à la recherche
 * d'un contenu malveillant — il retire uniquement les points d'entrée
 * d'automatisation que la structure du PDF déclare explicitement. Un PDF
 * peut rester porteur d'un risque que cet outil ne voit pas.
 */
import { useState } from 'react'
import { useLocation } from 'react-router-dom'
import type { PDFArray, PDFDict } from 'pdf-lib'
import { Sparkles } from 'lucide-react'
import { getTool } from '../../lib/tools'
import { langFromPath, type Lang } from '../../lib/i18n'
import { chargerPdfLib } from '../../lib/bibliotheques'
import {
  baseName,
  downloadBlob,
  formatBytes,
  loadPdf,
  readFileBytes,
  savePdf,
} from '../../lib/pdf'
import { ToolShell } from '../../components/ToolShell'
import { FileDropzone } from '../../components/FileDropzone'
import { Button } from '../../components/ui'
import { BusyPanel, ErrorNote, ResultPanel } from '../../components/tool-ui'
import type { JobState } from '../../components/tool-ui'

/**
 * Pluriel arabe (1 ; 2 ; 3 à 10 ; 11 et plus ; 0 au singulier) : renvoie
 * l'expression complète, nombre compris.
 */
function formaAr(n: number, un: string, deux: string, peu: string, beaucoup: string): string {
  if (n === 1) return un
  if (n === 2) return deux
  if (n >= 3 && n <= 10) return `${n} ${peu}`
  if (n === 0) return `0 ${beaucoup.replace(/ً[ا]?$/, '')}`
  return `${n} ${beaucoup}`
}

/** Pluriel ukrainien à trois formes : 1, 21… / 2-4 (sauf 12-14) / le reste. */
function formaUk(n: number, odyn: string, kilka: string, bahato: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odyn
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return kilka
  return bahato
}

/** Pluriel russe à trois formes : 1 файл / 2–4 файла / 5+ et 11–14 файлов. */
function formaRu(n: number, odin: string, dva: string, pyat: string): string {
  const m10 = n % 10
  const m100 = n % 100
  if (m10 === 1 && m100 !== 11) return odin
  if (m10 >= 2 && m10 <= 4 && !(m100 >= 12 && m100 <= 14)) return dva
  return pyat
}

const tool = getTool('nettoyer')!

const JS_ACTION = '/JavaScript'

interface Report {
  /** Actions automatiques retirées : OpenAction, AA (catalogue + pages), actions d'annotation. */
  actions: number
  /** Blocs de script retirés de l'arbre /Names du catalogue. */
  scripts: number
}

async function isJavaScriptAction(action: PDFDict): Promise<boolean> {
  const { PDFName } = await chargerPdfLib()
  const subtype = action.lookupMaybe(PDFName.of('S'), PDFName)
  return subtype?.asString() === JS_ACTION
}

/** Retire les actions JS d'une annotation (son /A direct, et chaque déclencheur JS de son /AA). */
async function sanitizeAnnotation(annot: PDFDict): Promise<number> {
  const { PDFName, PDFDict } = await chargerPdfLib()
  const N_A = PDFName.of('A')
  const N_AA = PDFName.of('AA')
  let removed = 0

  const action = annot.lookupMaybe(N_A, PDFDict)
  if (action && (await isJavaScriptAction(action))) {
    annot.delete(N_A)
    removed++
  }

  const aa = annot.lookupMaybe(N_AA, PDFDict)
  if (aa) {
    let aaTouched = false
    for (const key of aa.keys()) {
      const trigger = aa.lookupMaybe(key, PDFDict)
      if (trigger && (await isJavaScriptAction(trigger))) {
        aa.delete(key)
        aaTouched = true
        removed++
      }
    }
    // Un /AA vidé de tous ses déclencheurs n'a plus de raison d'exister.
    if (aaTouched && aa.keys().length === 0) {
      annot.delete(N_AA)
    }
  }

  return removed
}

async function sanitizePdf(bytes: Uint8Array): Promise<{ bytes: Uint8Array; report: Report }> {
  const { PDFName, PDFDict } = await chargerPdfLib()
  const N_OPEN_ACTION = PDFName.of('OpenAction')
  const N_AA = PDFName.of('AA')
  const N_NAMES = PDFName.of('Names')
  const N_JAVASCRIPT = PDFName.of('JavaScript')

  const doc = await loadPdf(bytes)
  const report: Report = { actions: 0, scripts: 0 }
  const catalog = doc.catalog

  if (catalog.has(N_OPEN_ACTION)) {
    catalog.delete(N_OPEN_ACTION)
    report.actions++
  }
  if (catalog.has(N_AA)) {
    catalog.delete(N_AA)
    report.actions++
  }

  const names = catalog.lookupMaybe(N_NAMES, PDFDict)
  if (names?.has(N_JAVASCRIPT)) {
    names.delete(N_JAVASCRIPT)
    report.scripts++
  }

  for (const page of doc.getPages()) {
    const node = page.node
    if (node.has(N_AA)) {
      node.delete(N_AA)
      report.actions++
    }

    const annots: PDFArray | undefined = node.Annots()
    if (!annots) continue
    for (let i = 0; i < annots.size(); i++) {
      const annot = annots.lookupMaybe(i, PDFDict)
      if (!annot) continue
      report.actions += await sanitizeAnnotation(annot)
    }
  }

  return { bytes: await savePdf(doc), report }
}

interface Copy {
  dropLabel: string
  dropHint: string
  fileInfo: (pageCount: number, size: string) => string
  sanitizeButton: string
  busyMessage: string
  summaryNone: string
  actionsPart: (n: number) => string
  scriptsPart: (n: number) => string
  summaryJoin: (parts: string[], total: number) => string
  errorEncrypted: string
  errorReadFailed: string
  errorSanitizeFailed: string
}

const COPY: Record<Lang, Copy> = {
  fr: {
    dropLabel: 'Déposez votre PDF ici',
    dropHint: 'Formulaire, document reçu par e-mail, fichier d’origine incertaine — PDF',
    fileInfo: (pageCount, size) => `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size}`,
    sanitizeButton: 'Nettoyer',
    busyMessage: 'Analyse et nettoyage du document…',
    summaryNone: 'Aucun élément actif trouvé : ce document était déjà inerte.',
    actionsPart: (n) => `${n} action${n > 1 ? 's' : ''} automatique${n > 1 ? 's' : ''}`,
    scriptsPart: (n) => `${n} bloc${n > 1 ? 's' : ''} JavaScript`,
    summaryJoin: (parts, total) => `${parts.join(' et ')} retiré${total > 1 ? 's' : ''}.`,
    errorEncrypted:
      'Ce fichier est protégé par mot de passe. Déverrouillez-le d’abord, puis revenez ici.',
    errorReadFailed: 'Impossible de lire ce PDF. Vérifiez qu’il s’agit bien d’un fichier valide.',
    errorSanitizeFailed: 'Impossible de nettoyer ce document.',
  },
  de: {
    dropLabel: 'PDF hier ablegen',
    dropHint: 'Formular, per E-Mail erhaltenes Dokument, Datei ungewisser Herkunft — PDF',
    fileInfo: (pageCount, size) => `${pageCount} Seite${pageCount > 1 ? 'n' : ''} · ${size}`,
    sanitizeButton: 'Bereinigen',
    busyMessage: 'Dokument wird analysiert und bereinigt…',
    summaryNone: 'Keine aktiven Elemente gefunden: Dieses Dokument war bereits inaktiv.',
    actionsPart: (n) => `${n} automatische Aktion${n > 1 ? 'en' : ''}`,
    scriptsPart: (n) => `${n} JavaScript-Block${n > 1 ? 'öcke' : ''}`,
    summaryJoin: (parts) => `${parts.join(' und ')} entfernt.`,
    errorEncrypted:
      'Diese Datei ist passwortgeschützt. Entsperren Sie sie zuerst und kommen Sie dann hierher zurück.',
    errorReadFailed:
      'Dieses PDF kann nicht gelesen werden. Prüfen Sie, ob es sich um eine gültige Datei handelt.',
    errorSanitizeFailed: 'Dieses Dokument kann nicht bereinigt werden.',
  },
  it: {
    dropLabel: 'Trascini qui il Suo PDF',
    dropHint: 'Modulo, documento ricevuto per e-mail, file di origine incerta — PDF',
    fileInfo: (pageCount, size) => `${pageCount} ${pageCount > 1 ? 'pagine' : 'pagina'} · ${size}`,
    sanitizeButton: 'Ripulire',
    busyMessage: 'Analisi e pulizia del documento in corso…',
    summaryNone: 'Nessun elemento attivo trovato: questo documento era già inerte.',
    actionsPart: (n) => `${n} ${n > 1 ? 'azioni automatiche' : 'azione automatica'}`,
    scriptsPart: (n) => `${n} ${n > 1 ? 'blocchi JavaScript' : 'blocco JavaScript'}`,
    summaryJoin: (parts, total) => `${parts.join(' e ')} rimoss${total > 1 ? 'i' : 'o'}.`,
    errorEncrypted: 'Questo file è protetto da password. Lo sblocchi prima, poi ritorni qui.',
    errorReadFailed: 'Impossibile leggere questo PDF. Verifichi che sia un file valido.',
    errorSanitizeFailed: 'Impossibile ripulire questo documento.',
  },
  en: {
    dropLabel: 'Drop your PDF here',
    dropHint: 'Form, document received by email, file of uncertain origin — PDF',
    fileInfo: (pageCount, size) => `${pageCount} page${pageCount > 1 ? 's' : ''} · ${size}`,
    sanitizeButton: 'Sanitize',
    busyMessage: 'Analyzing and sanitizing the document…',
    summaryNone: 'No active elements found: this document was already inert.',
    actionsPart: (n) => `${n} automatic action${n > 1 ? 's' : ''}`,
    scriptsPart: (n) => `${n} JavaScript block${n > 1 ? 's' : ''}`,
    summaryJoin: (parts) => `${parts.join(' and ')} removed.`,
    errorEncrypted: 'This file is password-protected. Unlock it first, then come back here.',
    errorReadFailed: 'This PDF cannot be read. Check that it is a valid file.',
    errorSanitizeFailed: 'This document cannot be sanitized.',
  },
  es: {
    dropLabel: 'Suelte su PDF aquí',
    dropHint: 'Formulario, documento recibido por correo electrónico, archivo de origen incierto — PDF',
    fileInfo: (pageCount, size) => `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size}`,
    sanitizeButton: 'Limpiar',
    busyMessage: 'Analizando y limpiando el documento…',
    summaryNone: 'No se ha encontrado ningún elemento activo: este documento ya estaba inerte.',
    actionsPart: (n) => `${n} acción${n !== 1 ? 'es' : ''} automática${n !== 1 ? 's' : ''}`,
    scriptsPart: (n) => `${n} bloque${n !== 1 ? 's' : ''} JavaScript`,
    summaryJoin: (parts, total) => `${parts.join(' y ')} eliminado${total !== 1 ? 's' : ''}.`,
    errorEncrypted:
      'Este archivo está protegido con contraseña. Desbloquéelo primero y después vuelva aquí.',
    errorReadFailed: 'No se puede leer este PDF. Compruebe que se trate de un archivo válido.',
    errorSanitizeFailed: 'No se puede limpiar este documento.',
  },
  pt: {
    dropLabel: 'Solte o seu PDF aqui',
    dropHint: 'Formulário, documento recebido por e-mail, arquivo de origem incerta — PDF',
    fileInfo: (pageCount, size) => `${pageCount} página${pageCount !== 1 ? 's' : ''} · ${size}`,
    sanitizeButton: 'Limpar',
    busyMessage: 'Analisando e limpando o documento…',
    summaryNone: 'Nenhum elemento ativo encontrado: este documento já estava inerte.',
    actionsPart: (n) => `${n} ${n !== 1 ? 'ações automáticas' : 'ação automática'}`,
    scriptsPart: (n) => `${n} bloco${n !== 1 ? 's' : ''} JavaScript`,
    summaryJoin: (parts, total) => `${parts.join(' e ')} ${total !== 1 ? 'removidos' : 'removido'}.`,
    errorEncrypted:
      'Este arquivo está protegido por senha. Desbloqueie-o primeiro e depois volte aqui.',
    errorReadFailed: 'Não foi possível ler este PDF. Verifique se é um arquivo válido.',
    errorSanitizeFailed: 'Não foi possível limpar este documento.',
  },
  hi: {
    dropLabel: 'अपनी PDF यहाँ छोड़ें',
    dropHint: 'फ़ॉर्म, ईमेल में मिला दस्तावेज़, अनिश्चित स्रोत की फ़ाइल — PDF',
    fileInfo: (pageCount, size) => `${pageCount} पृष्ठ · ${size}`,
    sanitizeButton: 'साफ़ करें',
    busyMessage: 'दस्तावेज़ का विश्लेषण और सफ़ाई हो रही है…',
    summaryNone: 'कोई सक्रिय तत्व नहीं मिला: यह दस्तावेज़ पहले से ही निष्क्रिय था।',
    actionsPart: (n) => (n === 1 ? '1 स्वचालित क्रिया' : `${n} स्वचालित क्रियाएँ`),
    scriptsPart: (n) => `${n} JavaScript ब्लॉक`,
    summaryJoin: (parts) => `हटाए गए: ${parts.join(' और ')}।`,
    errorEncrypted:
      'यह फ़ाइल पासवर्ड से सुरक्षित है। पहले इसे अनलॉक करें, फिर यहाँ लौटें।',
    errorReadFailed: 'यह PDF पढ़ी नहीं जा सकी। जाँच लें कि यह सचमुच एक मान्य फ़ाइल है।',
    errorSanitizeFailed: 'इस दस्तावेज़ को साफ़ नहीं किया जा सका।',
  },
  ar: {
    dropLabel: 'أفلت ملف PDF هنا',
    dropHint: 'نموذج، أو مستند وصل بالبريد الإلكتروني، أو ملف مجهول المصدر — PDF',
    fileInfo: (pageCount, size) => `${formaAr(pageCount, 'صفحة واحدة', 'صفحتان', 'صفحات', 'صفحة')} · ${size}`,
    sanitizeButton: 'تنظيف',
    busyMessage: 'جارٍ تحليل المستند وتنظيفه…',
    summaryNone: 'لم يُعثر على أي عنصر نشط: كان هذا المستند خاملًا بالفعل.',
    actionsPart: (n) => `إجراءات تلقائية: ${n}`,
    scriptsPart: (n) => `كتل JavaScript: ${n}`,
    summaryJoin: (parts) => `أُزيل: ${parts.join('، ')}.`,
    errorEncrypted:
      'هذا الملف محمي بكلمة مرور. أزل الحماية أولًا ثم عُد إلى هنا.',
    errorReadFailed: 'تعذّرت قراءة ملف PDF هذا. تأكد من أنه ملف صالح.',
    errorSanitizeFailed: 'تعذّر تنظيف هذا المستند.',
  },
  th: {
    dropLabel: 'วาง PDF ของคุณที่นี่',
    dropHint: 'แบบฟอร์ม เอกสารที่ได้รับทางอีเมล หรือไฟล์ที่ไม่ทราบที่มา — PDF',
    fileInfo: (pageCount, size) => `${pageCount} หน้า · ${size}`,
    sanitizeButton: 'ล้างข้อมูลอันตราย',
    busyMessage: 'กำลังวิเคราะห์และล้างเอกสาร…',
    summaryNone: 'ไม่พบองค์ประกอบที่ทำงานได้ เอกสารนี้ปลอดภัยอยู่แล้ว',
    actionsPart: (n) => `การดำเนินการอัตโนมัติ ${n} รายการ`,
    scriptsPart: (n) => `บล็อก JavaScript ${n} บล็อก`,
    summaryJoin: (parts) => `ลบ${parts.join(' และ ')}แล้ว`,
    errorEncrypted:
      'ไฟล์นี้ป้องกันด้วยรหัสผ่าน โปรดปลดล็อกก่อน แล้วกลับมาที่นี่',
    errorReadFailed: 'อ่าน PDF นี้ไม่ได้ โปรดตรวจสอบว่าเป็นไฟล์ที่ถูกต้อง',
    errorSanitizeFailed: 'ล้างเอกสารนี้ไม่ได้',
  },
  ja: {
    dropLabel: 'ここにPDFをドロップ',
    dropHint: 'フォーム、メールで受け取った書類、出所の不確かなファイル — PDF',
    fileInfo: (pageCount, size) => `${pageCount}ページ · ${size}`,
    sanitizeButton: 'クリーンアップ',
    busyMessage: 'ドキュメントを解析してクリーンアップしています…',
    summaryNone: '有効な要素は見つかりませんでした。このドキュメントは、もともと無害でした。',
    actionsPart: (n) => `自動アクション${n}件`,
    scriptsPart: (n) => `JavaScriptブロック${n}件`,
    summaryJoin: (parts) => `${parts.join('と')}を削除しました。`,
    errorEncrypted:
      'このファイルはパスワードで保護されています。先にロックを解除してから、ここに戻ってください。',
    errorReadFailed: 'このPDFを読み取れませんでした。有効なファイルかどうかご確認ください。',
    errorSanitizeFailed: 'このドキュメントをクリーンアップできませんでした。',
  },
  uk: {
    dropLabel: 'Перетягніть сюди Ваш PDF',
    dropHint: 'Форма, документ, отриманий електронною поштою, файл сумнівного походження: PDF',
    fileInfo: (pageCount, size) => `${pageCount} ${formaUk(pageCount, 'сторінка', 'сторінки', 'сторінок')} · ${size}`,
    sanitizeButton: 'Очистити',
    busyMessage: 'Аналіз і очищення документа…',
    summaryNone: 'Активних елементів не знайдено: цей документ уже був інертним.',
    actionsPart: (n) => `${n} ${formaUk(n, 'автоматична дія', 'автоматичні дії', 'автоматичних дій')}`,
    scriptsPart: (n) => `${n} ${formaUk(n, 'блок', 'блоки', 'блоків')} JavaScript`,
    summaryJoin: (parts) => `Видалено: ${parts.join(' і ')}.`,
    errorEncrypted:
      'Цей файл захищено паролем. Спершу зніміть захист, а потім поверніться сюди.',
    errorReadFailed: 'Не вдається прочитати цей PDF. Перевірте, чи це дійсний файл.',
    errorSanitizeFailed: 'Не вдалося очистити цей документ.',
  },
  ko: {
    dropLabel: 'PDF를 여기에 놓으세요',
    dropHint: '양식, 이메일로 받은 문서, 출처가 불분명한 파일 — PDF',
    fileInfo: (pageCount, size) => `${pageCount}페이지 · ${size}`,
    sanitizeButton: '정리',
    busyMessage: '문서를 분석하고 정리하는 중…',
    summaryNone: '실행 가능한 요소를 찾지 못했습니다. 이 문서는 이미 무해한 상태였습니다.',
    actionsPart: (n) => `자동 동작 ${n}개`,
    scriptsPart: (n) => `JavaScript 블록 ${n}개`,
    summaryJoin: (parts) => `${parts.join(', ')}를 제거했습니다.`,
    errorEncrypted:
      '이 파일은 비밀번호로 보호되어 있습니다. 먼저 잠금을 해제한 뒤 다시 이곳으로 오세요.',
    errorReadFailed: '이 PDF를 읽을 수 없습니다. 올바른 파일인지 확인해 주세요.',
    errorSanitizeFailed: '이 문서를 정리할 수 없습니다.',
  },
  ru: {
    dropLabel: 'Перетащите сюда ваш PDF',
    dropHint: 'Форма, документ, полученный по электронной почте, файл неясного происхождения — PDF',
    fileInfo: (pageCount, size) => `${pageCount} ${formaRu(pageCount, 'страница', 'страницы', 'страниц')} · ${size}`,
    sanitizeButton: 'Очистить',
    busyMessage: 'Анализ и очистка документа…',
    summaryNone: 'Активных элементов не найдено: этот документ уже был безопасен.',
    actionsPart: (n) => `автоматических действий: ${n}`,
    scriptsPart: (n) => `блоков JavaScript: ${n}`,
    summaryJoin: (parts) => `Удалено: ${parts.join(', ')}.`,
    errorEncrypted:
      'Этот файл защищён паролем. Сначала снимите защиту, затем вернитесь сюда.',
    errorReadFailed: 'Не удалось прочитать этот PDF. Убедитесь, что это действительно исправный файл.',
    errorSanitizeFailed: 'Не удалось очистить этот документ.',
  },
  zh: {
    dropLabel: '请把您的 PDF 放到这里',
    dropHint: '表单、通过电子邮件收到的文档、来源不明的文件——PDF',
    fileInfo: (pageCount, size) => `${pageCount} 页 · ${size}`,
    sanitizeButton: '清理',
    busyMessage: '正在分析并清理文档…',
    summaryNone: '没有发现任何活动元素：此文档本来就是无害的。',
    actionsPart: (n) => `${n} 项自动操作`,
    scriptsPart: (n) => `${n} 段 JavaScript`,
    summaryJoin: (parts) => `已移除：${parts.join('、')}。`,
    errorEncrypted:
      '此文件受密码保护。请先将其解除密码，然后再回到这里。',
    errorReadFailed: '无法读取此 PDF。请确认它是有效的文件。',
    errorSanitizeFailed: '无法清理此文档。',
  },
  pl: {
    dropLabel: 'Upuść tutaj swój plik PDF',
    dropHint: 'Formularz, dokument otrzymany e-mailem, plik o niepewnym pochodzeniu — PDF',
    fileInfo: (pageCount, size) => `${pageCount} ${pageCount === 1 ? 'strona' : pageCount % 10 >= 2 && pageCount % 10 <= 4 && !(pageCount % 100 >= 12 && pageCount % 100 <= 14) ? 'strony' : 'stron'} · ${size}`,
    sanitizeButton: 'Wyczyść',
    busyMessage: 'Analizowanie i czyszczenie dokumentu…',
    summaryNone: 'Nie znaleziono żadnego aktywnego elementu: ten dokument już był nieszkodliwy.',
    actionsPart: (n) => `${n} ${n === 1 ? 'akcja automatyczna' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'akcje automatyczne' : 'akcji automatycznych'}`,
    scriptsPart: (n) => `${n} ${n === 1 ? 'blok' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? 'bloki' : 'bloków'} JavaScript`,
    summaryJoin: (parts) => `${parts.join(' i ')} — usunięto.`,
    errorEncrypted:
      'Ten plik jest zabezpieczony hasłem. Najpierw go odblokuj, a potem wróć tutaj.',
    errorReadFailed: 'Nie udało się odczytać tego pliku PDF. Sprawdź, czy to prawidłowy plik.',
    errorSanitizeFailed: 'Nie udało się wyczyścić tego dokumentu.',
  },
  tr: {
    dropLabel: 'PDF’inizi buraya bırakın',
    dropHint: 'Form, e-postayla alınan belge, kaynağı belirsiz dosya — PDF',
    fileInfo: (pageCount, size) => `${pageCount} sayfa · ${size}`,
    sanitizeButton: 'Temizle',
    busyMessage: 'Belge inceleniyor ve temizleniyor…',
    summaryNone: 'Aktif öğe bulunamadı: bu belge zaten hareketsizdi.',
    actionsPart: (n) => `${n} otomatik eylem`,
    scriptsPart: (n) => `${n} JavaScript bloğu`,
    summaryJoin: (parts, _total) => `${parts.join(' ve ')} kaldırıldı.`,
    errorEncrypted:
      'Bu dosya parola korumalı. Önce kilidini açın, ardından buraya geri dönün.',
    errorReadFailed: 'Bu PDF okunamadı. Geçerli bir dosya olduğundan emin olun.',
    errorSanitizeFailed: 'Bu belge temizlenemedi.',
  },
  id: {
    dropLabel: 'Letakkan PDF Anda di sini',
    dropHint: 'Formulir, dokumen yang diterima lewat e-mail, berkas dari sumber yang tidak pasti — PDF',
    fileInfo: (pageCount, size) => `${pageCount} halaman · ${size}`,
    sanitizeButton: 'Bersihkan',
    busyMessage: 'Menganalisis dan membersihkan dokumen…',
    summaryNone: 'Tidak ditemukan elemen aktif: dokumen ini sudah tidak berbahaya.',
    actionsPart: (n) => `${n} tindakan otomatis`,
    scriptsPart: (n) => `${n} blok JavaScript`,
    summaryJoin: (parts) => `${parts.join(' dan ')} dihapus.`,
    errorEncrypted:
      'Berkas ini dilindungi kata sandi. Buka kuncinya terlebih dahulu lalu kembali ke sini.',
    errorReadFailed: 'PDF ini tidak dapat dibaca. Periksa apakah berkas ini valid.',
    errorSanitizeFailed: 'Dokumen ini tidak dapat dibersihkan.',
  },
  nl: {
    dropLabel: 'Sleep hier uw PDF naartoe',
    dropHint: 'Formulier, per e-mail ontvangen document, bestand van onzekere herkomst — PDF',
    fileInfo: (pageCount, size) => `${pageCount} pagina${pageCount !== 1 ? "'s" : ''} · ${size}`,
    sanitizeButton: 'Opschonen',
    busyMessage: 'Document wordt geanalyseerd en opgeschoond…',
    summaryNone: 'Geen actief element gevonden: dit document was al onschadelijk.',
    actionsPart: (n) => `${n} automatische actie${n !== 1 ? 's' : ''}`,
    scriptsPart: (n) => `${n} JavaScript-blok${n !== 1 ? 'ken' : ''}`,
    summaryJoin: (parts) => `${parts.join(' en ')} verwijderd.`,
    errorEncrypted:
      'Dit bestand is beveiligd met een wachtwoord. Ontgrendel het eerst en kom daarna hierheen terug.',
    errorReadFailed: 'Deze PDF kan niet worden gelezen. Controleer of het een geldig bestand is.',
    errorSanitizeFailed: 'Dit document kan niet worden opgeschoond.',
  },
  vi: {
    dropLabel: 'Thả tệp PDF của bạn vào đây',
    dropHint: 'Biểu mẫu, tài liệu nhận qua e-mail, tệp không rõ nguồn gốc — PDF',
    fileInfo: (pageCount, size) => `${pageCount} trang · ${size}`,
    sanitizeButton: 'Làm sạch',
    busyMessage: 'Đang phân tích và làm sạch tài liệu…',
    summaryNone: 'Không tìm thấy phần tử hoạt động nào: tài liệu này đã ở trạng thái an toàn từ đầu.',
    actionsPart: (n) => `${n} hành động tự động`,
    scriptsPart: (n) => `${n} khối JavaScript`,
    summaryJoin: (parts, _total) => `Đã xóa ${parts.join(' và ')}.`,
    errorEncrypted:
      'Tệp này được bảo vệ bằng mật khẩu. Hãy mở khóa trước, rồi quay lại đây.',
    errorReadFailed: 'Không thể đọc tệp PDF này. Hãy kiểm tra xem đây có đúng là một tệp hợp lệ không.',
    errorSanitizeFailed: 'Không thể làm sạch tài liệu này.',
  },
}

interface Loaded {
  file: File
  pageCount: number
  bytes: Uint8Array
}

export default function SanitizePdf() {
  const t = COPY[langFromPath(useLocation().pathname)]
  const [loaded, setLoaded] = useState<Loaded | null>(null)
  const [state, setState] = useState<JobState>('idle')
  const [error, setError] = useState('')
  const [result, setResult] = useState<Uint8Array | null>(null)
  const [report, setReport] = useState<Report | null>(null)

  const addFile = async (files: File[]) => {
    const file = files[0]
    if (!file) return
    setError('')
    try {
      const bytes = await readFileBytes(file)
      const doc = await loadPdf(bytes)
      setLoaded({ file, bytes, pageCount: doc.getPageCount() })
      setState('ready')
    } catch (e) {
      setError(
        e instanceof Error && /encrypted/i.test(e.message) ? t.errorEncrypted : t.errorReadFailed,
      )
    }
  }

  const reset = () => {
    setLoaded(null)
    setResult(null)
    setReport(null)
    setError('')
    setState('idle')
  }

  const sanitize = async () => {
    if (!loaded) return
    setState('working')
    setError('')
    try {
      const { bytes, report: r } = await sanitizePdf(loaded.bytes)
      setResult(bytes)
      setReport(r)
      setState('done')
    } catch {
      setError(t.errorSanitizeFailed)
      setState('ready')
    }
  }

  const summary = (r: Report): string => {
    if (r.actions === 0 && r.scripts === 0) return t.summaryNone
    const parts: string[] = []
    if (r.actions > 0) parts.push(t.actionsPart(r.actions))
    if (r.scripts > 0) parts.push(t.scriptsPart(r.scripts))
    return t.summaryJoin(parts, r.actions + r.scripts)
  }

  if (state === 'working') {
    return (
      <ToolShell tool={tool}>
        <BusyPanel message={t.busyMessage} />
      </ToolShell>
    )
  }

  if (state === 'done' && result && loaded && report) {
    const filename = `${baseName(loaded.file.name)}-nettoye.pdf`
    return (
      <ToolShell tool={tool}>
        <ResultPanel
          filename={filename}
          size={result.byteLength}
          onDownload={() => downloadBlob(result.slice(), filename)}
          onReset={reset}
          extra={<p className="max-w-md text-sm text-vellum-300">{summary(report)}</p>}
        />
      </ToolShell>
    )
  }

  return (
    <ToolShell tool={tool}>
      <div className="flex flex-col gap-5">
        {!loaded && (
          <FileDropzone
            accept="application/pdf"
            onFiles={addFile}
            label={t.dropLabel}
            hint={t.dropHint}
          />
        )}

        {error && <ErrorNote message={error} />}

        {loaded && (
          <>
            <div className="flex items-center gap-4 rounded-xl border border-ink-900/10 bg-vellum-100/60 px-5 py-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-ink-900 text-gold-300">
                <Sparkles className="size-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-ink-900">{loaded.file.name}</p>
                <p className="text-xs text-ink-500">
                  {t.fileInfo(loaded.pageCount, formatBytes(loaded.bytes.byteLength))}
                </p>
              </div>
            </div>

            <Button onClick={sanitize} className="bouton-final self-center">
              {t.sanitizeButton}
            </Button>
          </>
        )}
      </div>
    </ToolShell>
  )
}
