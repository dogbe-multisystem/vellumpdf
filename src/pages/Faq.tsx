import { useLocation } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { SectionEyebrow } from '../components/ui'
import { langFromPath } from '../lib/i18n'
import { FAQ_COPY } from '../lib/faq'

export default function Faq() {
  const { pathname } = useLocation()
  const lang = langFromPath(pathname)
  const t = FAQ_COPY[lang]

  return (
    <div className="mx-auto w-full max-w-3xl px-4 py-16 md:py-24">
      <div className="mb-12 text-center">
        <SectionEyebrow>{t.eyebrow}</SectionEyebrow>
        <h1 className="font-display text-3xl font-semibold text-ink-900 md:text-4xl">
          {t.title}
        </h1>
      </div>

      <div className="flex flex-col gap-3">
        {t.items.map((item) => (
          <details
            key={item.q}
            className="group rounded-2xl border border-ink-900/10 bg-white px-6 py-5 shadow-card open:pb-5 [&_summary::-webkit-details-marker]:hidden"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
              <span className="font-display text-base font-semibold text-ink-900 md:text-lg">
                {item.q}
              </span>
              <ChevronDown className="size-4 shrink-0 text-ink-500 transition-transform duration-200 group-open:rotate-180" />
            </summary>
            <p className="mt-3 leading-relaxed text-ink-500">{item.a}</p>
          </details>
        ))}
      </div>
    </div>
  )
}
