import { useLocation } from 'react-router-dom'
import { LinkButton } from '../components/ui'
import type { Lang } from '../lib/i18n'
import { langFromPath, withLang } from '../lib/i18n'

interface NotFoundCopy {
  message: string
  cta: string
}

const NOT_FOUND_COPY: Record<Lang, NotFoundCopy> = {
  fr: {
    message: 'Cette page s’est égarée entre deux feuilles.',
    cta: 'Retour à l’accueil',
  },
  de: {
    message: 'Diese Seite hat sich zwischen zwei Blättern verirrt.',
    cta: 'Zurück zur Startseite',
  },
  it: {
    message: 'Questa pagina si è persa tra due fogli.',
    cta: 'Tornare alla home',
  },
  en: {
    message: 'This page got lost between the pages.',
    cta: 'Back to home',
  },
  es: {
    message: 'Esta página se perdió entre dos hojas.',
    cta: 'Volver al inicio',
  },
  pt: {
    message: 'Esta página se perdeu entre duas folhas.',
    cta: 'Voltar ao início',
  },
  hi: {
    message: 'यह पृष्ठ दो पन्नों के बीच कहीं खो गया।',
    cta: 'होम पर वापस जाएँ',
  },
  ar: {
    message: 'ضاعت هذه الصفحة بين ورقتين.',
    cta: 'العودة إلى الرئيسية',
  },
  th: {
    message: 'หน้านี้หลงทางไปอยู่ระหว่างกระดาษสองแผ่น',
    cta: 'กลับไปหน้าแรก',
  },
  ja: {
    message: 'このページは、2枚の紙のあいだで迷子になりました。',
    cta: 'ホームに戻る',
  },
  uk: {
    message: 'Ця сторінка загубилася між двома аркушами.',
    cta: 'Повернутися на головну',
  },
  ko: {
    message: '이 페이지는 종이들 사이에서 길을 잃었습니다.',
    cta: '홈으로 돌아가기',
  },
  ru: {
    message: 'Эта страница затерялась между двумя листами.',
    cta: 'Вернуться на главную',
  },
  zh: {
    message: '这一页在两张纸之间走丢了。',
    cta: '返回首页',
  },
  pl: {
    message: 'Ta strona zapodziała się gdzieś między kartkami.',
    cta: 'Wróć na stronę główną',
  },
  tr: {
    message: 'Bu sayfa iki yaprak arasında kayboldu.',
    cta: 'Ana sayfaya dön',
  },
  id: {
    message: 'Halaman ini tersesat di antara dua lembar kertas.',
    cta: 'Kembali ke beranda',
  },
  nl: {
    message: 'Deze pagina is tussen twee bladen verdwaald.',
    cta: 'Terug naar de startpagina',
  },
  vi: {
    message: 'Trang này đã lạc mất giữa hai tờ giấy.',
    cta: 'Về trang chủ',
  },
}

export default function NotFound() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = NOT_FOUND_COPY[lang]

  return (
    <div className="mx-auto flex w-full max-w-2xl flex-col items-center px-4 py-24 text-center md:py-32">
      <p className="font-display text-8xl font-semibold text-ink-900 md:text-9xl">
        404
      </p>
      {/* Le message porte le h1 : le « 404 » décoratif ne fait pas un titre. */}
      <h1 className="mt-6 font-sans text-lg font-normal text-ink-500">{t.message}</h1>
      <div className="mt-8">
        <LinkButton to={withLang('/', lang)} variant="gold">
          {t.cta}
        </LinkButton>
      </div>
    </div>
  )
}
