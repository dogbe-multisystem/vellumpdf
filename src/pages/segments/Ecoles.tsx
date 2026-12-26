import { useLocation } from 'react-router-dom'
import {
  Combine,
  FormInput,
  Gavel,
  Grid2x2,
  LayoutGrid,
  Lock,
  MonitorCog,
  School,
  ShieldCheck,
  SquareSlash,
  UserLock,
  Wallet,
} from 'lucide-react'
import { SegmentPage } from '../../components/SegmentPage'
import { langFromPath } from '../../lib/i18n'
import { content } from './ecoles.content.ts'

const gestesMeta = [
  { slug: 'caviarder', icon: SquareSlash },
  { slug: 'livret', icon: Grid2x2 },
  { slug: 'fusionner', icon: Combine },
  { slug: 'organiser', icon: LayoutGrid },
  { slug: 'formulaire', icon: FormInput },
  { slug: 'proteger', icon: Lock },
]


export default function Ecoles() {
  const lang = langFromPath(useLocation().pathname)
  return (
    <SegmentPage
      t={content[lang]}
      lang={lang}
      headerIcon={School}
      momentIcons={[MonitorCog, UserLock, Wallet]}
      gestesMeta={gestesMeta}
      changeIcon={ShieldCheck}
      finalIcon={Gavel}
      ctaPrimaryTo="/tarifs"
      ctaSecondaryTo="/attestation"
      ctaSecondaryIcon={Gavel}
      otherTo="/etudiants"
    />
  )
}
