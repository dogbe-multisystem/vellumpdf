import { useEffect, useState } from 'react'
import type { Lang } from './i18n'
import type { VarianteCjk } from './ecritures'

/**
 * Textes et analyse de l'annonce, avant le clic, du téléchargement d'une
 * police chinoise, japonaise ou coréenne (10 à 18 Mo, voir ecritures.ts) :
 * comme les langues de l'OCR, c'est un téléchargement consenti, jamais un
 * envoi du document. Le composant est components/AnnoncePolices.tsx.
 */

export interface BesoinPolice {
  variante: VarianteCjk
  octets: number
}

export const NOMS_POLICES: Record<Lang, Record<VarianteCjk, string>> = {
  fr: { sc: 'chinois simplifié', tc: 'chinois traditionnel', jp: 'japonais', kr: 'coréen' },
  de: { sc: 'vereinfachtes Chinesisch', tc: 'traditionelles Chinesisch', jp: 'Japanisch', kr: 'Koreanisch' },
  it: { sc: 'cinese semplificato', tc: 'cinese tradizionale', jp: 'giapponese', kr: 'coreano' },
  en: { sc: 'Simplified Chinese', tc: 'Traditional Chinese', jp: 'Japanese', kr: 'Korean' },
  es: { sc: 'chino simplificado', tc: 'chino tradicional', jp: 'japonés', kr: 'coreano' },
  pt: { sc: 'chinês simplificado', tc: 'chinês tradicional', jp: 'japonês', kr: 'coreano' },
  hi: { sc: 'सरलीकृत चीनी', tc: 'पारंपरिक चीनी', jp: 'जापानी', kr: 'कोरियाई' },
  ar: { sc: 'الصينية المبسّطة', tc: 'الصينية التقليدية', jp: 'اليابانية', kr: 'الكورية' },
  th: { sc: 'จีนตัวย่อ', tc: 'จีนตัวเต็ม', jp: 'ญี่ปุ่น', kr: 'เกาหลี' },
  ja: { sc: '簡体字中国語', tc: '繁体字中国語', jp: '日本語', kr: '韓国語' },
  uk: { sc: 'спрощена китайська', tc: 'традиційна китайська', jp: 'японська', kr: 'корейська' },
  ko: { sc: '중국어 간체', tc: '중국어 번체', jp: '일본어', kr: '한국어' },
  ru: { sc: 'упрощённый китайский', tc: 'традиционный китайский', jp: 'японский', kr: 'корейский' },
  zh: { sc: '简体中文', tc: '繁体中文', jp: '日文', kr: '韩文' },
  pl: { sc: 'chiński uproszczony', tc: 'chiński tradycyjny', jp: 'japoński', kr: 'koreański' },
  tr: { sc: 'basitleştirilmiş Çince', tc: 'geleneksel Çince', jp: 'Japonca', kr: 'Korece' },
  id: { sc: 'Tionghoa sederhana', tc: 'Tionghoa tradisional', jp: 'Jepang', kr: 'Korea' },
  nl: { sc: 'vereenvoudigd Chinees', tc: 'traditioneel Chinees', jp: 'Japans', kr: 'Koreaans' },
  vi: { sc: 'tiếng Trung giản thể', tc: 'tiếng Trung phồn thể', jp: 'tiếng Nhật', kr: 'tiếng Hàn' },
}

export const ANNONCE_POLICES: Record<Lang, (liste: string) => string> = {
  fr: (l) => `Police à télécharger une fois depuis GitHub (dépôt Google Fonts), puis gardée dans le navigateur : ${l}. Le document, lui, ne quitte pas l’appareil.`,
  de: (l) => `Schrift, die einmal von GitHub (Google-Fonts-Archiv) geladen und dann im Browser gespeichert wird: ${l}. Das Dokument selbst verlässt das Gerät nicht.`,
  it: (l) => `Carattere da scaricare una volta da GitHub (archivio Google Fonts), poi conservato nel browser: ${l}. Il documento, invece, non lascia il dispositivo.`,
  en: (l) => `Font to download once from GitHub (Google Fonts repository), then kept in your browser: ${l}. The document itself never leaves your device.`,
  es: (l) => `Fuente que se descarga una vez desde GitHub (repositorio de Google Fonts) y se guarda en el navegador: ${l}. El documento, en cambio, no sale del dispositivo.`,
  pt: (l) => `Fonte baixada uma única vez do GitHub (repositório do Google Fonts) e guardada no navegador: ${l}. O documento em si não sai do dispositivo.`,
  hi: (l) => `फ़ॉन्ट को GitHub (Google Fonts रिपॉज़िटरी) से एक बार डाउनलोड किया जाएगा, फिर ब्राउज़र में रखा जाएगा: ${l}। दस्तावेज़ आपके डिवाइस से बाहर नहीं जाता।`,
  ar: (l) => `خط يُنزَّل مرة واحدة من GitHub (مستودع Google Fonts)، ثم يُحفظ في المتصفح: ${l}. أما المستند فلا يغادر الجهاز.`,
  th: (l) => `ต้องดาวน์โหลดฟอนต์หนึ่งครั้งจาก GitHub (คลัง Google Fonts) แล้วเก็บไว้ในเบราว์เซอร์: ${l} ส่วนเอกสารไม่ออกจากอุปกรณ์`,
  ja: (l) => `${l}用のフォントを、GitHub（Google Fontsのリポジトリ）から1回だけダウンロードし、ブラウザーに保存します。ドキュメント自体がデバイスの外に出ることはありません。`,
  uk: (l) => `Шрифт, який завантажується один раз із GitHub (репозиторій Google Fonts) і зберігається в браузері: ${l}. Сам документ не залишає пристрою.`,
  ko: (l) => `글꼴은 GitHub(Google Fonts 저장소)에서 한 번만 내려받아 브라우저에 보관됩니다: ${l}. 문서 자체는 기기 밖으로 나가지 않습니다.`,
  ru: (l) => `Шрифт загружается один раз с GitHub (репозиторий Google Fonts) и затем хранится в браузере: ${l}. Сам документ не покидает устройство.`,
  zh: (l) => `字体需要从 GitHub（Google Fonts 仓库）下载一次，之后保存在浏览器中：${l}。文档本身不会离开您的设备。`,
  pl: (l) => `Czcionka pobierana jednorazowo z GitHuba (repozytorium Google Fonts), a następnie zachowywana w przeglądarce: ${l}. Sam dokument nie opuszcza urządzenia.`,
  tr: (l) => `GitHub’dan (Google Fonts deposu) bir kez indirilip tarayıcıda saklanacak yazı tipi: ${l}. Belgenin kendisi ise cihazdan asla çıkmaz.`,
  id: (l) => `Font yang diunduh sekali dari GitHub (repositori Google Fonts), lalu disimpan di peramban: ${l}. Dokumennya sendiri tidak pernah keluar dari perangkat.`,
  nl: (l) => `Lettertype dat eenmalig van GitHub (Google Fonts-repository) wordt gedownload en daarna in de browser bewaard blijft: ${l}. Het document zelf verlaat uw apparaat nooit.`,
  vi: (l) => `Phông chữ được tải xuống một lần từ GitHub (kho lưu trữ Google Fonts), sau đó được giữ trong trình duyệt: ${l}. Còn tài liệu thì không rời khỏi thiết bị.`,
}

const PROGRESSION: Record<Lang, (nom: string, pct: number) => string> = {
  fr: (n, p) => `Téléchargement de la police (${n}) : ${p} %`,
  de: (n, p) => `Schrift wird geladen (${n}): ${p} %`,
  it: (n, p) => `Download del carattere (${n}): ${p} %`,
  en: (n, p) => `Downloading the font (${n}): ${p}%`,
  es: (n, p) => `Descargando la fuente (${n}): ${p} %`,
  pt: (n, p) => `Baixando a fonte (${n}): ${p}%`,
  hi: (n, p) => `फ़ॉन्ट डाउनलोड हो रहा है (${n}): ${p}%`,
  ar: (n, p) => `جارٍ تنزيل الخط (${n}): ${p}%`,
  th: (n, p) => `กำลังดาวน์โหลดฟอนต์ (${n}): ${p}%`,
  ja: (n, p) => `フォント（${n}）をダウンロード中：${p}%`,
  uk: (n, p) => `Завантаження шрифту (${n}): ${p}%`,
  ko: (n, p) => `글꼴을 내려받는 중(${n}): ${p}%`,
  ru: (n, p) => `Загрузка шрифта (${n}): ${p} %`,
  zh: (n, p) => `正在下载字体（${n}）：${p}%`,
  pl: (n, p) => `Pobieranie czcionki (${n}): ${p}%`,
  tr: (n, p) => `Yazı tipi indiriliyor (${n}): %${p}`,
  id: (n, p) => `Mengunduh font (${n}): ${p}%`,
  nl: (n, p) => `Lettertype wordt gedownload (${n}): ${p}%`,
  vi: (n, p) => `Đang tải phông chữ (${n}): ${p}%`,
}

/** Message d'attente pendant le téléchargement d'une police (voir `onPolice` de officeToPdf). */
export function messageTelechargementPolice(lang: Lang, variante: VarianteCjk, recus: number, total: number): string {
  return PROGRESSION[lang](NOMS_POLICES[lang][variante], Math.min(100, Math.round((recus / Math.max(1, total)) * 100)))
}

/**
 * Polices à télécharger pour ces fichiers, recalculées quand la liste change.
 * L'analyse lit chaque fichier dans le navigateur (rien n'est envoyé).
 */
export function useBesoinsPolices(fichiers: File[]): BesoinPolice[] {
  const [besoins, setBesoins] = useState<BesoinPolice[]>([])
  const cle = fichiers.map((f) => `${f.name}:${f.size}:${f.lastModified}`).join('|')
  useEffect(() => {
    let annule = false
    if (fichiers.length === 0) {
      setBesoins([])
      return
    }
    ;(async () => {
      const { policesATelecharger } = await import('./officeToPdf')
      const vus = new Map<VarianteCjk, number>()
      for (const f of fichiers) {
        for (const b of await policesATelecharger(f)) vus.set(b.variante, b.octets)
      }
      if (!annule) setBesoins([...vus].map(([variante, octets]) => ({ variante, octets })))
    })()
    return () => {
      annule = true
    }
    // `cle` résume la liste : un nouveau tableau aux mêmes fichiers ne relance rien.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [cle])
  return besoins
}

/**
 * Même chose pour un texte collé (Markdown) : analysé sur place, après une
 * courte pause de frappe, sans lire aucun fichier.
 */
export function useBesoinsPolicesTexte(texte: string): BesoinPolice[] {
  const [besoins, setBesoins] = useState<BesoinPolice[]>([])
  useEffect(() => {
    let annule = false
    const minuterie = setTimeout(async () => {
      const { analyserEcritures, variantesCjk, policeCjkEnCache, taillePoliceCjk } = await import('./ecritures')
      const liste: BesoinPolice[] = []
      for (const variante of variantesCjk(analyserEcritures(texte))) {
        if (!(await policeCjkEnCache(variante))) liste.push({ variante, octets: taillePoliceCjk(variante) })
      }
      if (!annule) setBesoins(liste)
    }, 400)
    return () => {
      annule = true
      clearTimeout(minuterie)
    }
  }, [texte])
  return besoins
}
