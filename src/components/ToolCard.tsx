import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { toolName, toolShort, type ToolDef } from '../lib/tools'
import { withLang, type Lang } from '../lib/i18n'

const openToolLabel: Record<Lang, string> = {
  fr: 'Ouvrir l’outil',
  de: 'Werkzeug öffnen',
  it: 'Aprire lo strumento',
  en: 'Open the tool',
  es: 'Abrir la herramienta',
  pt: 'Abrir a ferramenta',
  hi: 'टूल खोलें',
  ar: 'افتح الأداة',
  th: 'เปิดเครื่องมือ',
  ja: 'ツールを開く',
  uk: 'Відкрити інструмент',
  ko: '도구 열기',
  ru: 'Открыть инструмент',
  zh: '打开工具',
  pl: 'Otwórz narzędzie',
  tr: 'Aracı aç',
  id: 'Buka alat',
  nl: 'Tool openen',
  vi: 'Mở công cụ',
}

export function ToolCard({ tool, lang = 'fr' }: { tool: ToolDef; lang?: Lang }) {
  const Icon = tool.icon
  return (
    <Link
      to={withLang(`/outils/${tool.slug}`, lang)}
      className="group relative flex flex-col gap-3 rounded-2xl border border-ink-900/8 bg-white p-5 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:shadow-card-hover"
    >
      <span className="flex size-10 items-center justify-center rounded-xl bg-ink-900 text-gold-300 transition-transform duration-200 group-hover:scale-105">
        <Icon className="size-4.5" />
      </span>
      <div className="flex-1">
        <p className="font-semibold text-ink-900">{toolName(tool, lang)}</p>
        <p className="mt-1 text-sm leading-relaxed text-ink-500">{toolShort(tool, lang)}</p>
      </div>
      <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-700 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
        {openToolLabel[lang]} <ArrowRight className="size-3" />
      </span>
    </Link>
  )
}
