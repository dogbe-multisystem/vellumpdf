import { useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Search } from 'lucide-react'
import { toolName, toolShort, toolTagline, tools, toolsByCategory } from '../lib/tools'
import { ToolCard } from '../components/ToolCard'
import { PrivacyBadge, SectionEyebrow } from '../components/ui'
import { SoutienEncart } from '../components/SoutienEncart'
import { dict } from '../lib/dict'
import { langFromPath, type Lang } from '../lib/i18n'

interface ToolsIndexContent {
  eyebrow: string
  title: string
  subtitle: string
  /** Libellé (lecteurs d'écran) et texte d'invite du champ de recherche. */
  searchLabel: string
  searchPlaceholder: string
  /** Titre de la liste filtrée ; `n` est le nombre de résultats. */
  results: (n: number) => string
  noResults: string
}

const content: Record<Lang, ToolsIndexContent> = {
  fr: {
    eyebrow: 'Tous les outils',
    title: 'Tous les outils, zéro compromis.',
    subtitle:
      'Chaque outil travaille directement dans votre navigateur. Pas d’upload, pas d’attente, pas de compte.',
    searchLabel: 'Rechercher un outil',
    searchPlaceholder: 'Que voulez-vous faire ? Ex. alléger, signer, rendre un scan cherchable…',
    results: (n) => (n === 1 ? '1 outil correspond' : `${n} outils correspondent`),
    noResults: 'Aucun outil ne correspond. Essayez un autre mot, par exemple « fusionner », « compresser » ou « texte ».',
  },
  de: {
    eyebrow: 'Alle Werkzeuge',
    title: 'Alle Werkzeuge, null Kompromisse.',
    subtitle:
      'Jedes Werkzeug arbeitet direkt in Ihrem Browser. Kein Upload, keine Wartezeit, kein Konto.',
    searchLabel: 'Werkzeug suchen',
    searchPlaceholder: 'Was möchten Sie tun? Z. B. verkleinern, signieren, Scan durchsuchbar machen…',
    results: (n) => (n === 1 ? '1 Werkzeug passt' : `${n} Werkzeuge passen`),
    noResults: 'Kein Werkzeug passt. Versuchen Sie ein anderes Wort, zum Beispiel «zusammenführen», «komprimieren» oder «Text».',
  },
  it: {
    eyebrow: 'Tutti gli strumenti',
    title: 'Tutti gli strumenti, zero compromessi.',
    subtitle:
      'Ogni strumento funziona direttamente nel Suo browser. Nessun caricamento, nessuna attesa, nessun account.',
    searchLabel: 'Cercare uno strumento',
    searchPlaceholder: 'Cosa vuole fare? Es. alleggerire, firmare, rendere ricercabile una scansione…',
    results: (n) => (n === 1 ? '1 strumento corrisponde' : `${n} strumenti corrispondono`),
    noResults: 'Nessuno strumento corrisponde. Provi un’altra parola, per esempio «unire», «comprimere» o «testo».',
  },
  en: {
    eyebrow: 'All tools',
    title: 'All tools, zero compromises.',
    subtitle:
      'Every tool runs right in your browser. No uploads, no waiting, no account.',
    searchLabel: 'Search tools',
    searchPlaceholder: 'What do you need to do? E.g. shrink, sign, make a scan searchable…',
    results: (n) => (n === 1 ? '1 tool matches' : `${n} tools match`),
    noResults: 'No tool matches. Try another word, for example “merge”, “compress” or “text”.',
  },
  es: {
    eyebrow: 'Todas las herramientas',
    title: 'Todas las herramientas, cero concesiones.',
    subtitle:
      'Cada herramienta funciona directamente en su navegador. Sin subidas, sin esperas, sin cuenta.',
    searchLabel: 'Buscar una herramienta',
    searchPlaceholder: '¿Qué desea hacer? P. ej. reducir, firmar, hacer buscable un escaneo…',
    results: (n) => (n === 1 ? '1 herramienta coincide' : `${n} herramientas coinciden`),
    noResults: 'Ninguna herramienta coincide. Pruebe con otra palabra, por ejemplo «unir», «comprimir» o «texto».',
  },
  pt: {
    eyebrow: 'Todas as ferramentas',
    title: 'Todas as ferramentas, zero concessões.',
    subtitle:
      'Cada ferramenta funciona direto no seu navegador. Sem upload, sem espera, sem conta.',
    searchLabel: 'Pesquisar uma ferramenta',
    searchPlaceholder: 'O que você deseja fazer? Ex.: reduzir, assinar, tornar uma digitalização pesquisável…',
    results: (n) => (n === 1 ? '1 ferramenta corresponde' : `${n} ferramentas correspondem`),
    noResults: 'Nenhuma ferramenta corresponde. Tente outra palavra, por exemplo «juntar», «comprimir» ou «texto».',
  },
  hi: {
    eyebrow: 'सभी टूल',
    title: 'सभी टूल, बिना किसी समझौते के।',
    subtitle:
      'हर टूल सीधे आपके ब्राउज़र में काम करता है। न अपलोड, न इंतज़ार, न खाता।',
    searchLabel: 'कोई टूल खोजें',
    searchPlaceholder: 'आप क्या करना चाहते हैं? जैसे: हल्का करना, हस्ताक्षर, स्कैन को खोजने योग्य बनाना…',
    results: (n) => (n === 1 ? '1 टूल मिला' : `${n} टूल मिले`),
    noResults: 'कोई टूल नहीं मिला। कोई दूसरा शब्द आज़माएँ, जैसे “मर्ज”, “कंप्रेस” या “टेक्स्ट”।',
  },
  ar: {
    eyebrow: 'كل الأدوات',
    title: 'كل الأدوات، بلا تنازلات.',
    subtitle:
      'تعمل كل أداة مباشرة داخل متصفحك. بلا رفع، وبلا انتظار، وبلا حساب.',
    searchLabel: 'ابحث عن أداة',
    searchPlaceholder: 'ماذا تريد أن تفعل؟ مثلًا: تخفيف الحجم، توقيع، جعل مسح ضوئي قابلًا للبحث…',
    results: (n) => (n === 1 ? 'أداة واحدة مطابقة' : n === 2 ? 'أداتان مطابقتان' : n >= 3 && n <= 10 ? `${n} أدوات مطابقة` : `${n} أداة مطابقة`),
    noResults: 'لا توجد أداة مطابقة. جرّب كلمة أخرى، مثل «دمج» أو «ضغط» أو «نص».',
  },
  th: {
    eyebrow: 'เครื่องมือทั้งหมด',
    title: 'ครบทุกเครื่องมือ โดยไม่ประนีประนอม',
    subtitle:
      'ทุกเครื่องมือทำงานโดยตรงในเบราว์เซอร์ของคุณ ไม่ต้องอัปโหลด ไม่ต้องรอ ไม่ต้องมีบัญชี',
    searchLabel: 'ค้นหาเครื่องมือ',
    searchPlaceholder: 'คุณอยากทำอะไร เช่น ลดขนาด ลงนาม ทำให้ภาพสแกนค้นหาได้…',
    results: (n) => `พบ ${n} เครื่องมือที่ตรงกัน`,
    noResults: 'ไม่พบเครื่องมือที่ตรงกัน ลองใช้คำอื่น เช่น “รวม” “บีบอัด” หรือ “ข้อความ”',
  },
  ja: {
    eyebrow: 'すべてのツール',
    title: 'すべてのツール。妥協はありません。',
    subtitle:
      '各ツールはお使いのブラウザー上でそのまま動きます。アップロードも、待ち時間も、アカウントも不要です。',
    searchLabel: 'ツールを検索',
    searchPlaceholder: 'やりたいことを入力してください。例：軽くする、署名する、スキャンを検索可能にする…',
    results: (n) => `${n}件のツールが見つかりました`,
    noResults: '該当するツールがありません。別の言葉で試してください。たとえば「結合」「圧縮」「テキスト」などです。',
  },
  uk: {
    eyebrow: 'Усі інструменти',
    title: 'Усі інструменти, жодних поступок.',
    subtitle:
      'Кожен інструмент працює прямо у Вашому браузері. Без завантаження, без очікування, без облікового запису.',
    searchLabel: 'Знайти інструмент',
    searchPlaceholder: 'Що Ви хочете зробити? Напр.: стиснути, підписати, зробити скан придатним для пошуку…',
    results: (n) => `Знайдено інструментів: ${n}`,
    noResults: 'Жоден інструмент не відповідає запиту. Спробуйте інше слово, наприклад «обʼєднати», «стиснути» або «текст».',
  },
  ko: {
    eyebrow: '모든 도구',
    title: '모든 도구, 타협 없이.',
    subtitle:
      '각 도구는 브라우저에서 바로 작동합니다. 업로드도, 대기도, 계정도 필요 없습니다.',
    searchLabel: '도구 검색',
    searchPlaceholder: '무엇을 하고 싶으신가요? 예: 줄이기, 서명하기, 스캔본을 검색 가능하게 만들기…',
    results: (n) => (n === 1 ? '일치하는 도구 1개' : `일치하는 도구 ${n}개`),
    noResults: '일치하는 도구가 없습니다. 다른 단어로 시도해 보세요. 예: 「병합」, 「압축」, 「텍스트」.',
  },
  ru: {
    eyebrow: 'Все инструменты',
    title: 'Все инструменты, без компромиссов.',
    subtitle:
      'Каждый инструмент работает прямо в вашем браузере. Без загрузки на сервер, без ожидания, без аккаунта.',
    searchLabel: 'Найти инструмент',
    searchPlaceholder: 'Что вы хотите сделать? Например: облегчить, подписать, сделать скан доступным для поиска…',
    results: (n) => (n % 10 === 1 && n % 100 !== 11 ? `Подходит ${n} инструмент` : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `Подходят ${n} инструмента` : `Подходит ${n} инструментов`),
    noResults: 'Ни один инструмент не подходит. Попробуйте другое слово, например «объединить», «сжать» или «текст».',
  },
  zh: {
    eyebrow: '所有工具',
    title: '所有工具，毫不妥协。',
    subtitle:
      '每个工具都直接在您的浏览器中运行。无需上传，无需等待，无需账号。',
    searchLabel: '搜索工具',
    searchPlaceholder: '您想做什么？例如：压缩、签名、让扫描件可搜索……',
    results: (n) => `${n} 个工具符合`,
    noResults: '没有符合的工具。请换个词试试，例如“合并”“压缩”或“文本”。',
  },
  pl: {
    eyebrow: 'Wszystkie narzędzia',
    title: 'Wszystkie narzędzia, zero kompromisów.',
    subtitle:
      'Każde narzędzie działa bezpośrednio w Twojej przeglądarce. Bez przesyłania plików, bez oczekiwania, bez konta.',
    searchLabel: 'Szukaj narzędzia',
    searchPlaceholder: 'Co chcesz zrobić? Np.: zmniejszyć, podpisać, rozpoznać tekst ze skanu…',
    results: (n) => (n === 1 ? '1 narzędzie pasuje' : n % 10 >= 2 && n % 10 <= 4 && !(n % 100 >= 12 && n % 100 <= 14) ? `${n} narzędzia pasują` : `${n} narzędzi pasuje`),
    noResults: 'Żadne narzędzie nie pasuje. Spróbuj innego słowa, na przykład „połącz”, „skompresuj” lub „tekst”.',
  },
  tr: {
    eyebrow: 'Tüm araçlar',
    title: 'Tüm araçlar, sıfır taviz.',
    subtitle:
      'Her araç doğrudan tarayıcınızda çalışır. Yükleme yok, bekleme yok, hesap yok.',
    searchLabel: 'Bir araç ara',
    searchPlaceholder: 'Ne yapmak istiyorsunuz? Örn. küçültmek, imzalamak, bir taramayı aranabilir yapmak…',
    results: (n) => `${n} araç eşleşiyor`,
    noResults: 'Hiçbir araç eşleşmiyor. Başka bir kelime deneyin, örneğin «birleştir», «sıkıştır» veya «metin».',
  },
  id: {
    eyebrow: 'Semua alat',
    title: 'Semua alat, tanpa kompromi.',
    subtitle:
      'Setiap alat bekerja langsung di peramban Anda. Tanpa unggah, tanpa menunggu, tanpa akun.',
    searchLabel: 'Cari alat',
    searchPlaceholder: 'Apa yang ingin Anda lakukan? Mis. perkecil, tanda tangani, buat hasil pindai dapat dicari…',
    results: (n) => `${n} alat cocok`,
    noResults: 'Tidak ada alat yang cocok. Coba kata lain, misalnya «gabung», «kompres», atau «teks».',
  },
  nl: {
    eyebrow: 'Alle tools',
    title: 'Alle tools, geen compromissen.',
    subtitle:
      'Elke tool werkt rechtstreeks in uw browser. Geen upload, geen wachttijd, geen account.',
    searchLabel: 'Een tool zoeken',
    searchPlaceholder: 'Wat wilt u doen? Bijv. verkleinen, ondertekenen, een scan doorzoekbaar maken…',
    results: (n) => (n === 1 ? '1 tool komt overeen' : `${n} tools komen overeen`),
    noResults: 'Geen enkele tool komt overeen. Probeer een ander woord, bijvoorbeeld “samenvoegen”, “comprimeren” of “tekst”.',
  },
  vi: {
    eyebrow: 'Tất cả công cụ',
    title: 'Tất cả công cụ, không thỏa hiệp.',
    subtitle:
      'Mỗi công cụ hoạt động trực tiếp trong trình duyệt của bạn. Không tải lên, không chờ đợi, không cần tài khoản.',
    searchLabel: 'Tìm một công cụ',
    searchPlaceholder: 'Bạn muốn làm gì? Ví dụ: giảm dung lượng, ký, biến bản quét thành văn bản có thể tìm kiếm…',
    results: (n) => `${n} công cụ phù hợp`,
    noResults: 'Không có công cụ nào phù hợp. Hãy thử một từ khác, ví dụ « gộp », « nén » hoặc « văn bản ».',
  },
}

/** Minuscules, sans accents : « Ameliorer » trouve « Améliorer ». */
function normalise(s: string): string {
  return s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
}

export default function ToolsIndex() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = content[lang]
  const categoryLabels = dict[lang].common.categories
  const [query, setQuery] = useState('')

  // Recherche « par geste » : chaque mot tapé doit se retrouver dans le nom,
  // la description ou l'accroche de l'outil — dans la langue de la page et,
  // en repli, en français (la version de référence, toujours complète).
  const matches = useMemo(() => {
    const words = normalise(query).split(/\s+/).filter(Boolean)
    if (words.length === 0) return null
    return tools.filter((tool) => {
      const haystack = normalise(
        [
          toolName(tool, lang),
          toolShort(tool, lang),
          toolTagline(tool, lang),
          tool.name,
          tool.short,
          tool.tagline,
          tool.synonyms?.[lang] ?? '',
          tool.synonyms?.fr ?? '',
        ].join(' '),
      )
      return words.every((w) => haystack.includes(w))
    })
  }, [query, lang])

  return (
    <>
      <div className="mx-auto w-full max-w-6xl px-4 py-12 md:py-16">
        <header className="mb-12 max-w-2xl">
          <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
          <h1 className="font-display text-4xl font-semibold text-ink-900 md:text-5xl">
            {t.title}
          </h1>
          <p className="mt-4 text-lg text-ink-500">{t.subtitle}</p>
          <div className="mt-5">
            <PrivacyBadge />
          </div>
          <label className="mt-8 flex items-center gap-3 rounded-full border border-ink-900/15 bg-white px-5 py-3 shadow-card transition focus-within:border-gold-400 focus-within:ring-2 focus-within:ring-gold-400/30">
            <Search className="size-4 shrink-0 text-ink-500" aria-hidden />
            <span className="sr-only">{t.searchLabel}</span>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              autoComplete="off"
              className="w-full bg-transparent text-sm text-ink-900 outline-none placeholder:text-ink-500/70"
            />
          </label>
        </header>

        {matches !== null && (
          <section className="mb-12" aria-live="polite">
            <h2 className="mb-5 font-display text-2xl font-semibold text-ink-900">
              {matches.length === 0 ? '' : t.results(matches.length)}
            </h2>
            {matches.length === 0 ? (
              <p className="text-ink-500">{t.noResults}</p>
            ) : (
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {matches.map((tool) => (
                  <ToolCard key={tool.slug} tool={tool} lang={lang} />
                ))}
              </div>
            )}
          </section>
        )}

        {matches === null && toolsByCategory().map(([category, list]) => (
          <section key={category} className="mb-12 last:mb-0">
            <h2 className="mb-5 font-display text-2xl font-semibold text-ink-900">
              {categoryLabels[category]}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {list.map((tool) => (
                <ToolCard key={tool.slug} tool={tool} lang={lang} />
              ))}
            </div>
          </section>
        ))}
      </div>

      <SoutienEncart />
    </>
  )
}
