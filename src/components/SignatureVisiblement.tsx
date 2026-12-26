import type { Lang } from '../lib/i18n'

/**
 * Signature de l'agence Visiblement, posée sur tout site qu'elle a conçu.
 * Kit de référence : ~/projets/_outils/signature-visiblement/.
 * Les langues non listées reprennent l'anglais.
 */
const TEXTES: Record<string, { avant: string; titre: string; conception: string; legal: string }> = {
  fr: { avant: 'Site conçu par', titre: 'Visiblement, création de sites web', conception: 'Conception du site', legal: 'Site conçu et réalisé par' },
  en: { avant: 'Website by', titre: 'Visiblement, website design', conception: 'Website design', legal: 'Website designed and built by' },
  de: { avant: 'Website von', titre: 'Visiblement, Webdesign', conception: 'Webdesign', legal: 'Website konzipiert und umgesetzt von' },
  it: { avant: 'Sito realizzato da', titre: 'Visiblement, realizzazione di siti web', conception: 'Realizzazione del sito', legal: 'Sito ideato e realizzato da' },
}

export const VISIBLEMENT_URL = 'https://www.visiblement.ch/'

export function textesVisiblement(lang: Lang) {
  return TEXTES[lang] ?? TEXTES.en
}

export function SignatureVisiblement({ lang }: { lang: Lang }) {
  const t = textesVisiblement(lang)
  return (
    <a
      className="sig-visiblement"
      href={VISIBLEMENT_URL}
      target="_blank"
      rel="noopener"
      title={t.titre}
    >
      <svg
        className="sig-visiblement-marque"
        viewBox="0 0 64 64"
        width="20"
        height="20"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="64" height="64" rx="14" fill="#14161A" />
        <text
          x="30"
          y="46"
          fontFamily="Georgia,'Times New Roman',serif"
          fontStyle="italic"
          fontSize="40"
          fontWeight="600"
          fill="#F7F5F0"
          textAnchor="middle"
        >
          V
        </text>
        <circle cx="50" cy="45" r="5.5" fill="#2544FF" />
      </svg>
      <span>
        {t.avant} <strong>Visiblement</strong>
      </span>
    </a>
  )
}
