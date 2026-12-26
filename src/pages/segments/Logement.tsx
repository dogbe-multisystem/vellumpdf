import { useLocation } from 'react-router-dom'
import {
  Camera,
  Combine,
  Home,
  Megaphone,
  Minimize2,
  RotateCcwSquare,
  ShieldCheck,
  SquareSlash,
  Wallet,
  Wand2,
} from 'lucide-react'
import { SegmentPage } from '../../components/SegmentPage'
import { langFromPath } from '../../lib/i18n'
import { content } from './logement.content.ts'

/**
 * Page de situation « dossier de location ».
 *
 * Elle ne double ni /candidature (un dossier à déposer en général : bourse,
 * admission, stage, logement), ni /etudiants (un temps d'études déjà
 * entamé) : elle s'adresse au moment précis où l'on cherche un logement en
 * Suisse — le même dossier renvoyé à plusieurs régies en quelques jours,
 * avec des pièces sensibles (pièce d'identité, salaire, poursuites) et une
 * contrainte propre à ce cas : un seul PDF, sous une taille imposée par
 * courriel.
 */
const gestesMeta = [
  { slug: 'scanner', icon: Camera },
  { slug: 'redresser', icon: RotateCcwSquare },
  { slug: 'ameliorer-scan', icon: Wand2 },
  { slug: 'fusionner', icon: Combine },
  { slug: 'caviarder', icon: SquareSlash },
  { slug: 'compresser', icon: Minimize2 },
]


export default function Logement() {
  const lang = langFromPath(useLocation().pathname)
  return (
    <SegmentPage
      t={content[lang]}
      lang={lang}
      headerIcon={Home}
      momentIcons={[Camera, Combine, SquareSlash]}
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
