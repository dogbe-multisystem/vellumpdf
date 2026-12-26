import type { Lang } from './i18n'
import type { ToolFaqEntry } from './toolfaq-1'
import { toolFaq1 } from './toolfaq-1'
import { toolFaq2 } from './toolfaq-2'
import { toolFaq3 } from './toolfaq-3'
import { toolFaq4 } from './toolfaq-4'
import { toolFaq5 } from './toolfaq-5'
import { toolFaq6 } from './toolfaq-6'
import { toolFaq7 } from './toolfaq-7'
import { toolFaq8 } from './toolfaq-8'
import { toolFaq9 } from './toolfaq-9'
import { toolFaq10 } from './toolfaq-10'
import { toolFaq11 } from './toolfaq-11'
import { toolFaq12 } from './toolfaq-12'
import { toolFaq13 } from './toolfaq-13'
import { toolFaq14 } from './toolfaq-14'
import { toolFaq15 } from './toolfaq-15'
import { toolFaq16 } from './toolfaq-16'
import { toolFaq17 } from './toolfaq-17'
import { toolFaq18 } from './toolfaq-18'

export type { ToolFaqEntry }

/**
 * FAQ par outil, fusion des fichiers de rédaction (découpés par
 * catégorie pour être rédigés en parallèle). Clé = slug de l'outil.
 */
type FaqParOutil = Record<string, Partial<Record<Lang, ToolFaqEntry[]>>>

/**
 * Fusionne plusieurs fichiers de FAQ : quand un outil apparaît dans deux
 * fichiers (ex. `livret` complété dans toolfaq-6, `fusionner` dans
 * toolfaq-7), les questions s'ajoutent à la suite au lieu de s'écraser.
 */
function fusionnerFaq(...sources: FaqParOutil[]): FaqParOutil {
  const resultat: FaqParOutil = {}
  for (const source of sources) {
    for (const [slug, parLangue] of Object.entries(source)) {
      const cible = (resultat[slug] ??= {})
      for (const [lang, entrees] of Object.entries(parLangue) as [Lang, ToolFaqEntry[]][]) {
        cible[lang] = [...(cible[lang] ?? []), ...entrees]
      }
    }
  }
  return resultat
}

const toutes: FaqParOutil = fusionnerFaq(
  toolFaq1,
  toolFaq2,
  toolFaq3,
  toolFaq4,
  toolFaq5,
  toolFaq6,
  toolFaq7,
  toolFaq8,
  toolFaq9,
  toolFaq10,
  toolFaq11,
  toolFaq12,
  toolFaq13,
  toolFaq14,
  toolFaq15,
  toolFaq16,
  toolFaq17,
  toolFaq18,
)

/**
 * Questions-réponses d'un outil dans `lang`, avec repli sur le français —
 * même convention que toolName/toolShort dans tools.ts.
 */
export function toolFaq(slug: string, lang: Lang): ToolFaqEntry[] {
  const parLangue = toutes[slug]
  if (!parLangue) return []
  return parLangue[lang] ?? parLangue.fr ?? []
}

/** Titre de la section FAQ, par langue de l'interface. */
export const faqSectionTitle: Record<Lang, string> = {
  fr: 'Questions fréquentes',
  de: 'Häufige Fragen',
  it: 'Domande frequenti',
  en: 'Frequently asked questions',
  es: 'Preguntas frecuentes',
  pt: 'Perguntas frequentes',
  hi: 'अक्सर पूछे जाने वाले प्रश्न',
  ar: 'أسئلة شائعة',
  th: 'คำถามที่พบบ่อย',
  ja: 'よくある質問',
  uk: 'Поширені запитання',
  ko: '자주 묻는 질문',
  ru: 'Частые вопросы',
  zh: '常见问题',
  pl: 'Najczęściej zadawane pytania',
  tr: 'Sık sorulan sorular',
  id: 'Pertanyaan yang sering diajukan',
  nl: 'Veelgestelde vragen',
  vi: 'Câu hỏi thường gặp',
}
