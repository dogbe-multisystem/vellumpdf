import { useLocation } from 'react-router-dom'
import {
  Archive,
  Combine,
  FileArchive,
  Grid2x2,
  Hash,
  Library,
  ListChecks,
  Megaphone,
  Minimize2,
  ShieldCheck,
} from 'lucide-react'
import { SegmentPage } from '../../components/SegmentPage'
import { langFromPath } from '../../lib/i18n'
import { content } from './memoire.content.ts'

/**
 * Page de situation « dépôt de mémoire ou de thèse ».
 *
 * Elle ne double ni /candidature (un dossier à déposer, une seule fois, pour
 * être admis) ni /etudiants (la vie étudiante en général, tout au long des
 * études). Celle-ci s'adresse au moment très spécifique du dépôt final :
 * plusieurs pièces écrites à des moments différents (corps, annexes,
 * déclaration d'authenticité signée, attestation de stage scannée) à
 * assembler en un seul fichier, avec une pagination continue, une table des
 * matières fidèle, et souvent une exigence de PDF/A que les autres pages ne
 * traitent pas.
 */
const gestesMeta = [
  { slug: 'fusionner', icon: Combine },
  { slug: 'numeroter', icon: Hash },
  { slug: 'table-des-matieres', icon: ListChecks },
  { slug: 'pdf-a', icon: FileArchive },
  { slug: 'compresser', icon: Minimize2 },
  { slug: 'livret', icon: Grid2x2 },
]

export default function Memoire() {
  const lang = langFromPath(useLocation().pathname)
  return (
    <SegmentPage
      t={content[lang]}
      lang={lang}
      headerIcon={Library}
      momentIcons={[Combine, Archive, Minimize2]}
      gestesMeta={gestesMeta}
      changeIcon={ShieldCheck}
      finalIcon={Megaphone}
      ctaPrimaryTo="/outils"
      ctaSecondaryTo="/confidentialite"
      ctaSecondaryIcon={ShieldCheck}
      otherTo="/etudiants"
    />
  )
}
