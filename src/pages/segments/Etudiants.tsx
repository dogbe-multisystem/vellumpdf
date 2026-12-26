import { useLocation } from 'react-router-dom'
import {
  Combine,
  FileText,
  GraduationCap,
  Grid2x2,
  Megaphone,
  Minimize2,
  ScanText,
  ShieldCheck,
  SquarePen,
  Upload,
  Wallet,
} from 'lucide-react'
import { SegmentPage } from '../../components/SegmentPage'
import { langFromPath } from '../../lib/i18n'
import { content } from './etudiants.content.ts'

const gestesMeta = [
  { slug: 'compresser', icon: Minimize2 },
  { slug: 'fusionner', icon: Combine },
  { slug: 'ocr', icon: ScanText },
  { slug: 'pdf-vers-texte', icon: FileText },
  { slug: 'editer', icon: SquarePen },
  { slug: 'livret', icon: Grid2x2 },
]


export default function Etudiants() {
  const lang = langFromPath(useLocation().pathname)
  return (
    <SegmentPage
      t={content[lang]}
      lang={lang}
      headerIcon={GraduationCap}
      momentIcons={[Upload, Combine, ScanText]}
      gestesMeta={gestesMeta}
      changeIcon={Wallet}
      finalIcon={Megaphone}
      ctaPrimaryTo="/outils"
      ctaSecondaryTo="/confidentialite"
      ctaSecondaryIcon={ShieldCheck}
      otherTo="/ecoles"
    />
  )
}
