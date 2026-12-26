import { useLocation } from 'react-router-dom'
import {
  Combine,
  EyeOff,
  Hash,
  Landmark,
  Megaphone,
  Minimize2,
  ScanSearch,
  ShieldCheck,
  Wallet,
  Wand2,
} from 'lucide-react'
import { SegmentPage } from '../../components/SegmentPage'
import { langFromPath } from '../../lib/i18n'
import { content } from './bourse.content.ts'

/**
 * Page de situation « dossier de bourse d'études ».
 *
 * Elle ne double pas /candidature : celle-ci couvre un dossier de
 * candidature quelconque (admission, stage, logement), celle-là le cas
 * précis de la bourse — des pièces intimes (relevés bancaires, avis de
 * taxation des parents, parfois un jugement de divorce), venues de
 * plusieurs personnes dans plusieurs formats, sous un délai cantonal ferme.
 */
const gestesMeta = [
  { slug: 'caviarder', icon: EyeOff },
  { slug: 'fusionner', icon: Combine },
  { slug: 'compresser', icon: Minimize2 },
  { slug: 'ameliorer-scan', icon: Wand2 },
  { slug: 'numeroter', icon: Hash },
  { slug: 'inspecter', icon: ScanSearch },
]

export default function Bourse() {
  const lang = langFromPath(useLocation().pathname)
  return (
    <SegmentPage
      t={content[lang]}
      lang={lang}
      headerIcon={Landmark}
      momentIcons={[Combine, EyeOff, ScanSearch]}
      gestesMeta={gestesMeta}
      changeIcon={Wallet}
      finalIcon={Megaphone}
      ctaPrimaryTo="/outils/monter-un-dossier"
      ctaSecondaryTo="/confidentialite"
      ctaSecondaryIcon={ShieldCheck}
      otherTo="/candidature"
    />
  )
}
