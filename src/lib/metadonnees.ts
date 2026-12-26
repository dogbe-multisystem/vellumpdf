/**
 * Les deux entrées du catalogue PDF que l'outil Métadonnées sait écrire en
 * plus des champs /Info : la langue du document et l'affichage du titre.
 *
 * Ce sont les deux points que le contrôle d'accessibilité
 * (`accessibilite.ts`, points « titre » et « langue ») signalait sans
 * pouvoir renvoyer vers un correcteur :
 *
 *  - `/Lang` (ISO 32000-1 § 14.9.2, ISO 14289-1 § 7.2) : la langue
 *    principale du document, sous forme d'étiquette BCP 47. Sans elle, un
 *    lecteur d'écran lit un texte français avec les règles de prononciation
 *    de sa langue par défaut. C'est aussi le critère WCAG 2.1 3.1.1.
 *  - `/ViewerPreferences /DisplayDocTitle` (ISO 32000-1 § 12.2, ISO
 *    14289-1 § 7.1) : demande au lecteur d'afficher le titre du document, et
 *    non le nom du fichier, dans sa barre de titre. Sa valeur par défaut est
 *    « false », donc son absence est un défaut à part entière — un titre
 *    renseigné mais jamais affiché ne sert à personne.
 *
 * Tout se passe dans l'appareil : ces fonctions ne manipulent qu'un
 * document pdf-lib déjà chargé en mémoire.
 */
import type { PDFDict, PDFDocument } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'

/**
 * Étiquettes de langue proposées par l'interface. Les quatre langues
 * nationales d'abord, en variante suisse, puis les formes sans région et
 * l'anglais — ce que produisent les administrations et les traitements de
 * texte d'ici.
 */
export const LANGUES_PROPOSEES = [
  'fr-CH',
  'de-CH',
  'it-CH',
  'rm-CH',
  'fr',
  'de',
  'it',
  'en',
] as const

/**
 * Vrai si le code est une étiquette de langue syntaxiquement valide (BCP 47).
 * La vérification reste syntaxique, comme celle du contrôle d'accessibilité :
 * aucun registre de langues n'est embarqué dans le navigateur.
 */
export function langueValide(code: string): boolean {
  return /^[A-Za-z]{2,3}(-[A-Za-z0-9]{1,8})*$/.test(code)
}

/** Langue déclarée dans le catalogue (/Lang), ou chaîne vide. */
export async function lireLangueDuDocument(doc: PDFDocument): Promise<string> {
  const { PDFHexString, PDFName, PDFString } = await chargerPdfLib()
  const valeur = doc.catalog.lookup(PDFName.of('Lang'))
  if (valeur instanceof PDFString || valeur instanceof PDFHexString) {
    return valeur.decodeText().trim()
  }
  return ''
}

/**
 * Écrit /Lang dans le catalogue. Une chaîne vide retire la déclaration
 * plutôt que d'écrire une étiquette vide, qu'un validateur compterait comme
 * une langue invalide.
 */
export async function ecrireLangueDuDocument(doc: PDFDocument, code: string): Promise<void> {
  const { PDFName, PDFString } = await chargerPdfLib()
  const propre = code.trim()
  if (propre) doc.catalog.set(PDFName.of('Lang'), PDFString.of(propre))
  else doc.catalog.delete(PDFName.of('Lang'))
}

/**
 * Valeur de /ViewerPreferences /DisplayDocTitle. Son absence vaut « false »
 * d'après ISO 32000-1 : c'est la règle appliquée ici, pas une supposition.
 */
export async function lireAffichageDuTitre(doc: PDFDocument): Promise<boolean> {
  const { PDFBool, PDFDict, PDFName } = await chargerPdfLib()
  const prefs = doc.catalog.lookupMaybe(PDFName.of('ViewerPreferences'), PDFDict)
  const valeur = prefs?.lookupMaybe(PDFName.of('DisplayDocTitle'), PDFBool)
  return valeur?.asBoolean() ?? false
}

/**
 * Écrit /ViewerPreferences /DisplayDocTitle, en créant le dictionnaire de
 * préférences s'il manque. La valeur « false » est écrite explicitement :
 * elle dit la même chose que l'absence de la clé, mais elle se relit.
 */
export async function ecrireAffichageDuTitre(doc: PDFDocument, afficher: boolean): Promise<void> {
  const { PDFBool, PDFDict, PDFName } = await chargerPdfLib()
  let prefs = doc.catalog.lookupMaybe(PDFName.of('ViewerPreferences'), PDFDict)
  if (!prefs) {
    prefs = doc.context.obj({}) as PDFDict
    doc.catalog.set(PDFName.of('ViewerPreferences'), prefs)
  }
  prefs.set(PDFName.of('DisplayDocTitle'), afficher ? PDFBool.True : PDFBool.False)
}

/**
 * « Tout effacer » de l'outil Métadonnées : retire l'entrée /Metadata du
 * catalogue (ISO 32000-1 § 14.3.2), le flux XMP qu'une autre application a
 * pu y déposer, et vide le dictionnaire /Info de tout ce que l'utilisateur
 * n'a pas saisi.
 *
 * pdf-lib ne lit ni n'écrit jamais le flux XMP : vider les champs /Info
 * laisserait les mêmes valeurs lisibles dans le XMP sans ce retrait. Le flux
 * est aussi retiré du contexte (`context.delete`), pas seulement débranché
 * du catalogue : sinon l'objet orphelin serait quand même écrit.
 *
 * Dans /Info, on ne garde que les cinq champs de l'écran encore remplis.
 * Producer, CreationDate, ModDate et les clés propres à une application
 * (« Company », « SourceModified »…) partent. pdf-lib pose son propre
 * Producer au chargement (`updateInfoDict`, appelé par le constructeur),
 * jamais à l'enregistrement : le retirer ici suffit pour qu'il manque au
 * fichier produit.
 */
export async function effacerMetadonnees(doc: PDFDocument): Promise<void> {
  const { PDFName, PDFRef, PDFDict, PDFString, PDFHexString } = await chargerPdfLib()
  const cle = PDFName.of('Metadata')
  const valeur = doc.catalog.get(cle)
  doc.catalog.delete(cle)
  if (valeur instanceof PDFRef) doc.context.delete(valeur)

  const info = doc.context.lookup(doc.context.trailerInfo.Info)
  if (!(info instanceof PDFDict)) return
  const gardees = new Set(['Title', 'Author', 'Subject', 'Keywords', 'Creator'])
  for (const [nom, v] of info.entries()) {
    const vide =
      (v instanceof PDFString || v instanceof PDFHexString) && v.decodeText().trim() === ''
    if (!gardees.has(nom.decodeText()) || vide) info.delete(nom)
  }
}

/** Option « Retirer les métadonnées » de Compresser : les cinq champs de
 * l'écran Métadonnées vidés, puis le même nettoyage que « Tout effacer ». */
export async function viderMetadonnees(doc: PDFDocument): Promise<void> {
  doc.setTitle('')
  doc.setAuthor('')
  doc.setSubject('')
  doc.setKeywords([])
  doc.setCreator('')
  await effacerMetadonnees(doc)
}
