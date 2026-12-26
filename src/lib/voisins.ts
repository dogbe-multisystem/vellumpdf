/**
 * « Outils voisins » : ce que l'on fait d'habitude juste avant ou juste après
 * l'outil de la page. Chaque page d'outil en affiche quatre, en bas de la
 * carte, avec de vrais liens.
 *
 * Deux raisons. Pour la personne, c'est l'étape suivante à portée de clic
 * (on aplatit un formulaire, puis on le compresse pour l'envoyer). Pour les
 * moteurs de recherche, c'est le seul maillage entre pages d'outils : sans
 * lui, chacune n'était reliée qu'à l'index des outils et à sa page de
 * situation, et Google peinait à comprendre lesquelles comptaient.
 *
 * La liste est choisie à la main pour les outils les plus consultés ; les
 * autres prennent, à défaut, des outils de la même catégorie.
 */
import { tools, type ToolDef } from './tools'

const VOISINS: Record<string, string[]> = {
  'qr-facture': ['creer-facture', 'fusionner', 'signer', 'pdf-a'],
  'creer-facture': ['qr-facture', 'signer', 'fusionner', 'proteger'],
  'creer-formulaire': ['formulaire', 'aplatir', 'signer-certificat', 'proteger'],
  'odt-vers-pdf': ['office-vers-pdf', 'fusionner', 'compresser', 'pdf-a'],
  'markdown-vers-pdf': ['odt-vers-pdf', 'office-vers-pdf', 'table-des-matieres', 'compresser'],
  'nettoyer-texte-ia': ['assistant', 'compter-mots', 'pdf-vers-texte', 'markdown-vers-pdf'],
  'epub-vers-pdf': ['livret', 'markdown-vers-pdf', 'editer', 'compresser'],
  'rtf-vers-pdf': ['office-vers-pdf', 'odt-vers-pdf', 'fusionner', 'compresser'],
  'pdf-vers-powerpoint': ['pdf-vers-word', 'pdf-vers-images', 'compresser', 'office-vers-pdf'],
  'couper-en-deux': ['ameliorer-scan', 'redresser', 'ocr', 'compresser'],
  'optimiser-web': ['compresser', 'pdf-a', 'accessibilite', 'metadonnees'],
  fusionner: ['compresser', 'organiser', 'diviser', 'numeroter'],
  diviser: ['extraire-pages', 'diviser-par-taille', 'fusionner', 'supprimer-pages'],
  compresser: ['diviser-par-taille', 'fusionner', 'optimiser-web', 'pdf-a'],
  'diviser-par-taille': ['compresser', 'diviser', 'monter-un-dossier', 'fusionner'],
  organiser: ['pivoter', 'supprimer-pages', 'fusionner', 'extraire-pages'],
  'extraire-pages': ['diviser', 'supprimer-pages', 'organiser', 'fusionner'],
  'supprimer-pages': ['organiser', 'pages-blanches', 'extraire-pages', 'pages-en-double'],
  pivoter: ['redresser', 'organiser', 'redimensionner', 'rogner'],
  redimensionner: ['rogner', 'pivoter', 'poster', 'livret'],
  rogner: ['redimensionner', 'pivoter', 'organiser', 'compresser'],
  aplatir: ['formulaire', 'creer-formulaire', 'signer', 'caviarder'],
  formulaire: ['creer-formulaire', 'aplatir', 'signer', 'compresser'],
  signer: ['signer-certificat', 'formulaire', 'aplatir', 'proteger'],
  'signer-certificat': ['verifier-signature', 'signer', 'pdf-a', 'proteger'],
  'verifier-signature': ['signer-certificat', 'inspecter', 'pdf-a', 'signer'],
  caviarder: ['nettoyer', 'metadonnees', 'aplatir', 'proteger'],
  nettoyer: ['caviarder', 'metadonnees', 'inspecter', 'proteger'],
  metadonnees: ['nettoyer', 'inspecter', 'caviarder', 'pdf-a'],
  proteger: ['deverrouiller', 'caviarder', 'signer', 'filigrane'],
  deverrouiller: ['proteger', 'compresser', 'fusionner', 'reparer'],
  filigrane: ['retirer-filigrane', 'proteger', 'numeroter', 'superposer'],
  'retirer-filigrane': ['filigrane', 'modifier-texte', 'caviarder', 'nettoyer'],
  superposer: ['filigrane', 'fusionner', 'editer', 'numeroter'],
  ocr: ['ameliorer-scan', 'pdf-vers-texte', 'pdf-vers-word', 'scanner'],
  scanner: ['ameliorer-scan', 'ocr', 'transfert-appareils', 'compresser'],
  'ameliorer-scan': ['ocr', 'redresser', 'couper-en-deux', 'compresser'],
  'transfert-appareils': ['scanner', 'images-vers-pdf', 'compresser', 'fusionner'],
  'pdf-vers-word': ['ocr', 'pdf-vers-texte', 'pdf-vers-excel', 'office-vers-pdf'],
  'pdf-vers-excel': ['pdf-vers-word', 'pdf-vers-powerpoint', 'pdf-vers-texte', 'ocr'],
  'office-vers-pdf': ['odt-vers-pdf', 'rtf-vers-pdf', 'markdown-vers-pdf', 'fusionner'],
  'pdf-vers-images': ['extraire-images', 'images-vers-pdf', 'compresser', 'rogner'],
  'images-vers-pdf': ['pdf-vers-images', 'compresser', 'fusionner', 'scanner'],
  'extraire-images': ['pdf-vers-images', 'images-vers-pdf', 'compresser', 'inspecter'],
  'pdf-vers-texte': ['compter-mots', 'ocr', 'pdf-vers-word', 'pdf-vers-markdown'],
  'compter-mots': ['pdf-vers-texte', 'nettoyer-texte-ia', 'ocr', 'numeroter'],
  'pdf-a': ['compresser', 'signer-certificat', 'inspecter', 'accessibilite'],
  numeroter: ['numerotation-bates', 'fusionner', 'filigrane', 'table-des-matieres'],
  'numerotation-bates': ['numeroter', 'fusionner', 'monter-un-dossier', 'caviarder'],
  'monter-un-dossier': ['fusionner', 'compresser', 'diviser-par-taille', 'numeroter'],
}

/** Quatre outils voisins de `slug`, dans l'ordre d'utilité ; jamais lui-même. */
export function voisinsDe(slug: string, nombre = 4): ToolDef[] {
  const parSlug = new Map(tools.map((t) => [t.slug, t]))
  const choisis: ToolDef[] = []
  for (const s of VOISINS[slug] ?? []) {
    const t = parSlug.get(s)
    if (t && t.slug !== slug && !choisis.includes(t)) choisis.push(t)
  }
  const moi = parSlug.get(slug)
  if (moi) {
    for (const t of tools) {
      if (choisis.length >= nombre) break
      if (t.slug !== slug && t.category === moi.category && !choisis.includes(t)) choisis.push(t)
    }
  }
  return choisis.slice(0, nombre)
}
