import { useLocation } from 'react-router-dom'
import {
  Combine,
  EyeOff,
  FileCheck2,
  Hash,
  Megaphone,
  Minimize2,
  Scissors,
  ShieldCheck,
  Upload,
  Wallet,
} from 'lucide-react'
import { SegmentPage } from '../../components/SegmentPage'
import { langFromPath } from '../../lib/i18n'
import { content } from './candidature.content.ts'

/**
 * Page de situation « dossier à déposer ».
 *
 * Elle ne double pas la page étudiants : celle-ci s'adresse à quelqu'un
 * d'inscrit, celle-là au moment où l'on CANDIDATE — admission, bourse, stage,
 * logement. C'est la douleur repérée le 11.09.2026 en dépouillant les forums :
 * le fil le plus pertinent de tout le balayage s'intitulait « Financial Aid
 * file too large to upload ». Personne ne cherche « compresser un PDF » ce
 * soir-là ; on cherche pourquoi le portail refuse le dossier.
 */
const gestesMeta = [
  { slug: 'compresser', icon: Minimize2 },
  { slug: 'diviser-par-taille', icon: Scissors },
  { slug: 'fusionner', icon: Combine },
  { slug: 'numeroter', icon: Hash },
  { slug: 'caviarder', icon: EyeOff },
  { slug: 'pdf-a', icon: FileCheck2 },
]


export default function Candidature() {
  const lang = langFromPath(useLocation().pathname)
  return (
    <SegmentPage
      t={content[lang]}
      lang={lang}
      headerIcon={Upload}
      momentIcons={[Minimize2, Combine, EyeOff]}
      gestesMeta={gestesMeta}
      changeIcon={Wallet}
      finalIcon={Megaphone}
      ctaPrimaryTo="/outils/monter-un-dossier"
      ctaSecondaryTo="/confidentialite"
      ctaSecondaryIcon={ShieldCheck}
      otherTo="/etudiants"
    />
  )
}
