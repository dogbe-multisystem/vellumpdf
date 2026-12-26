// Recompression des images embarquées d'un PDF, sans toucher au texte ni aux
// dessins vectoriels : contrairement à la rastérisation intégrale des pages
// (niveaux Équilibré/Maximum de CompressPdf.tsx), ce module ne touche qu'aux
// flux d'image du document — le texte reste sélectionnable.
//
// pdf-lib n'est jamais importé ici : les classes dont ce fichier a besoin
// (PDFName, PDFDict…) sont reçues en paramètre (`lib`), déjà chargées par
// l'appelant via chargerPdfLib() (voir bibliotheques.ts). Ce choix a deux
// raisons : garder pdf-lib chargé à la demande côté navigateur, et permettre
// de tester ce module depuis Node en import direct des CJS de pdf-lib, sans
// passer par Vite (voir scratchpad/lot-c pour les scripts de test).
//
// Deuxième découpage volontaire : décoder un JPEG et encoder des pixels en
// JPEG exigent `createImageBitmap`/`canvas`, absents de Node. Ces deux étapes
// sont donc injectées par l'appelant (`decoderJpeg`, `encoderJpeg`) — le
// navigateur les implémente avec un canvas, un test Node avec
// @napi-rs/canvas. Tout le reste (parcours du PDF, décision, remplacement du
// flux) est du JavaScript pur, vérifiable sans navigateur.
// Types d'instance : import de type pur (zéro coût à l'exécution). Les
// classes elles-mêmes (valeurs, pour instanceof/.of/.lookup…) voyagent dans
// le paramètre `lib` de chaque fonction — jamais importées ici en valeur.
import type { PDFDocument, PDFDict, PDFRawStream } from 'pdf-lib'

/** Le sous-ensemble de pdf-lib utilisé ici, tel que renvoyé par chargerPdfLib(). */
export type PdfLibModule = typeof import('pdf-lib')

type PDFDictI = PDFDict
type PDFRawStreamI = PDFRawStream

export interface ImagePixels {
  width: number
  height: number
  /** RGBA, 4 octets par pixel, sans prémultiplication. */
  data: Uint8Array
}

/** Décode un JPEG en pixels RGBA. Fourni par l'appelant (canvas navigateur, ou test Node). */
export type DecodeurJpeg = (bytesJpeg: Uint8Array) => Promise<ImagePixels>

/** Encode des pixels RGBA en JPEG, en redimensionnant vers `cible` si besoin. */
export type EncodeurJpeg = (
  pixels: ImagePixels,
  cible: { width: number; height: number },
  qualite: number,
) => Promise<{ bytes: Uint8Array }>

export interface OptionsCompressionImages {
  /** Plus grand côté en pixels : l'image est réduite si elle le dépasse. */
  maxSide: number
  /** Qualité JPEG, 0–1. */
  qualite: number
  /** Convertit les pixels en niveaux de gris avant l'encodage. */
  grayscale: boolean
}

export interface BilanCompressionImages {
  /** Images DCTDecode/FlateDecode rencontrées et éligibles au traitement. */
  imagesVues: number
  /** Parmi elles, celles effectivement remplacées (résultat plus léger). */
  imagesRemplacees: number
  /** Poids cumulé des flux d'image avant remplacement. */
  octetsAvant: number
  /** Poids cumulé des flux d'image après remplacement. */
  octetsApres: number
}

/** Dictionnaire d'un objet indirect, qu'il s'agisse d'un dictionnaire nu ou d'un flux. */
function dictDe(objet: unknown, lib: PdfLibModule): PDFDictI | undefined {
  const { PDFDict, PDFStream } = lib
  if (objet instanceof PDFDict) return objet as PDFDictI
  if (objet instanceof PDFStream) return objet.dict as PDFDictI
  return undefined
}

/** Nom de filtre unique, qu'il soit écrit en /Filter direct ou en tableau à un seul élément. */
function nomFiltreUnique(dict: PDFDictI, lib: PdfLibModule) {
  const { PDFName, PDFArray } = lib
  const nom = dict.lookupMaybe(PDFName.of('Filter'), PDFName)
  if (nom) return nom
  const tableau = dict.lookupMaybe(PDFName.of('Filter'), PDFArray)
  if (tableau && tableau.size() === 1) return tableau.lookupMaybe(0, PDFName)
  return undefined
}

/** /DecodeParms, qu'il soit écrit en dictionnaire direct ou en tableau à un seul élément. */
function decodeParmsUnique(dict: PDFDictI, lib: PdfLibModule) {
  const { PDFName, PDFDict, PDFArray } = lib
  const direct = dict.lookupMaybe(PDFName.of('DecodeParms'), PDFDict)
  if (direct) return direct
  const tableau = dict.lookupMaybe(PDFName.of('DecodeParms'), PDFArray)
  if (tableau && tableau.size() === 1) return tableau.lookupMaybe(0, PDFDict)
  return undefined
}

/**
 * Prédicteur PNG (10–15) ou TIFF (2) sur un flux FlateDecode : la donnée
 * décompressée n'est pas directement des pixels, il faudrait encore
 * l'« dé-prédire ». Non géré ici — on laisse ces images telles quelles,
 * proprement, plutôt que de risquer un pixel mal reconstruit.
 */
function predicteurExotique(dict: PDFDictI, lib: PdfLibModule): boolean {
  const params = decodeParmsUnique(dict, lib)
  if (!params) return false
  const predicteur = params.lookupMaybe(lib.PDFName.of('Predictor'), lib.PDFNumber)?.asNumber()
  return !!predicteur && predicteur !== 1
}

/**
 * Nombre de composantes de couleur d'une image, pour les seuls espaces pris
 * en charge : DeviceGray/DeviceRGB directs, ou ICCBased à 1 ou 3 composantes.
 * CMYK, Indexed, Separation, CalRGB/CalGray, DeviceN… → `null` (non pris en
 * charge, l'image reste telle quelle).
 */
function composantesColorSpace(dict: PDFDictI, lib: PdfLibModule): 1 | 3 | null {
  const { PDFName, PDFArray, PDFStream, PDFNumber } = lib
  const nom = dict.lookupMaybe(PDFName.of('ColorSpace'), PDFName)
  if (nom) {
    if (nom === PDFName.of('DeviceGray')) return 1
    if (nom === PDFName.of('DeviceRGB')) return 3
    return null
  }
  const tableau = dict.lookupMaybe(PDFName.of('ColorSpace'), PDFArray)
  if (tableau && tableau.size() >= 2) {
    const famille = tableau.lookupMaybe(0, PDFName)
    if (famille === PDFName.of('ICCBased')) {
      const flux = tableau.lookupMaybe(1, PDFStream)
      const n = flux && dictDe(flux, lib)?.lookupMaybe(PDFName.of('N'), PDFNumber)?.asNumber()
      if (n === 1) return 1
      if (n === 3) return 3
    }
  }
  return null
}

type PlanImage =
  | { type: 'dct' }
  | { type: 'flate'; composantes: 1 | 3; largeur: number; hauteur: number }

/**
 * Décide si une image XObject est éligible à la recompression, et avec
 * quels paramètres. Renvoie `null` pour tout ce qui doit rester intact :
 * pochoirs (/ImageMask), /Decode explicite, filtres autres que DCTDecode/
 * FlateDecode (JBIG2, CCITT, JPX, LZW…), profondeurs autres que 8 bits,
 * espaces de couleur non pris en charge, prédicteur exotique.
 */
function analyserImage(dict: PDFDictI, lib: PdfLibModule): PlanImage | null {
  const { PDFName, PDFBool, PDFNumber } = lib

  const subtype = dict.lookupMaybe(PDFName.of('Subtype'), PDFName)
  if (subtype !== PDFName.of('Image')) return null

  if (dict.lookupMaybe(PDFName.of('ImageMask'), PDFBool)?.asBoolean()) return null
  if (dict.has(PDFName.of('Decode'))) return null
  // Masque par couleur clé (/Mask en tableau) ou par pochoir (/Mask en flux) :
  // le JPEG décale les couleurs et le remplacement du flux perdrait l'entrée.
  if (dict.has(PDFName.of('Mask'))) return null
  // Un /SMask porteur de /Matte doit garder les dimensions de son image
  // (ISO 32000-1 § 11.6.5.3) : une image réduite le rendrait invalide.
  const smask = dict.lookupMaybe(PDFName.of('SMask'), lib.PDFStream)
  if (smask && dictDe(smask, lib)?.has(PDFName.of('Matte'))) return null

  const filtre = nomFiltreUnique(dict, lib)
  if (!filtre) return null

  if (filtre === PDFName.of('DCTDecode')) {
    // Un JPEG CMYK (souvent inversé par Adobe), en Separation ou DeviceN
    // ressortirait en RGB avec des couleurs fausses : seuls Gray, RGB et
    // ICCBased à 1 ou 3 composantes passent.
    if (!composantesColorSpace(dict, lib)) return null
    return { type: 'dct' }
  }

  if (filtre === PDFName.of('FlateDecode')) {
    const bpc = dict.lookupMaybe(PDFName.of('BitsPerComponent'), PDFNumber)?.asNumber()
    if (bpc !== 8) return null
    if (predicteurExotique(dict, lib)) return null

    const composantes = composantesColorSpace(dict, lib)
    if (!composantes) return null

    const largeur = dict.lookupMaybe(PDFName.of('Width'), PDFNumber)?.asNumber()
    const hauteur = dict.lookupMaybe(PDFName.of('Height'), PDFNumber)?.asNumber()
    if (!largeur || !hauteur) return null

    return { type: 'flate', composantes, largeur, hauteur }
  }

  return null
}

/** Décompresse un flux FlateDecode brut (8 bits, Gray/RGB) en pixels RGBA. */
function decoderFlateBrut(
  flux: PDFRawStreamI,
  composantes: 1 | 3,
  largeur: number,
  hauteur: number,
  lib: PdfLibModule,
): ImagePixels | null {
  const decode = lib.decodePDFRawStream(flux).decode()
  const attendu = largeur * hauteur * composantes
  if (decode.length < attendu) return null // flux tronqué ou mal compris : on n'y touche pas

  const data = new Uint8Array(largeur * hauteur * 4)
  for (let i = 0, p = 0; i < largeur * hauteur; i++, p += composantes) {
    const j = i * 4
    if (composantes === 1) {
      data[j] = data[j + 1] = data[j + 2] = decode[p]
    } else {
      data[j] = decode[p]
      data[j + 1] = decode[p + 1]
      data[j + 2] = decode[p + 2]
    }
    data[j + 3] = 255
  }
  return { width: largeur, height: hauteur, data }
}

/** Plus grand côté ramené à `maxSide`, proportions conservées ; inchangé si déjà plus petit. */
export function tailleCible(
  largeur: number,
  hauteur: number,
  maxSide: number,
): { width: number; height: number } {
  const plusGrand = Math.max(largeur, hauteur)
  if (maxSide <= 0 || plusGrand <= maxSide) return { width: largeur, height: hauteur }
  const echelle = maxSide / plusGrand
  return {
    width: Math.max(1, Math.round(largeur * echelle)),
    height: Math.max(1, Math.round(hauteur * echelle)),
  }
}

/**
 * Convertit des pixels RGBA en niveaux de gris (R=G=B=luma 601), alpha
 * conservé. Limite connue : l'encodeur JPEG des canvas (navigateur comme
 * @napi-rs/canvas) ne sait produire qu'un JPEG à 3 composantes — l'image
 * ressort donc visuellement grise, mais toujours taguée DeviceRGB par
 * JpegEmbedder (qui lit le nombre réel de composantes du JPEG produit),
 * jamais DeviceGray. Aucune bibliothèque tierce n'a été ajoutée pour lever
 * cette limite (interdit par le brief de ce lot).
 */
export function versGris(pixels: ImagePixels): ImagePixels {
  const data = new Uint8Array(pixels.data.length)
  for (let i = 0; i < pixels.data.length; i += 4) {
    const gris = Math.round(
      0.299 * pixels.data[i] + 0.587 * pixels.data[i + 1] + 0.114 * pixels.data[i + 2],
    )
    data[i] = data[i + 1] = data[i + 2] = gris
    data[i + 3] = pixels.data[i + 3]
  }
  return { width: pixels.width, height: pixels.height, data }
}

/**
 * Retire les annotations de commentaire (surlignage, note, tampon…) de toutes
 * les pages d'un document déjà chargé. Les liens (/Link) et les champs de
 * formulaire (/Widget) sont volontairement épargnés : ce ne sont pas des
 * commentaires, et les retirer casserait la navigation ou détruirait un champ
 * de formulaire. Renvoie le nombre d'annotations effectivement retirées.
 */
export function retirerAnnotationsCommentaires(doc: PDFDocument, lib: PdfLibModule): number {
  const { PDFName, PDFDict } = lib
  let retirees = 0
  for (const page of doc.getPages()) {
    const annots = page.node.Annots()
    if (!annots) continue
    // Parcours à l'envers : `remove(i)` décale les index suivants vers le bas,
    // ce qui fausserait un parcours croissant.
    for (let i = annots.size() - 1; i >= 0; i--) {
      const dict = annots.lookupMaybe(i, PDFDict)
      const subtype = dict?.lookupMaybe(PDFName.of('Subtype'), PDFName)
      if (subtype === PDFName.of('Link') || subtype === PDFName.of('Widget')) continue
      annots.remove(i)
      retirees++
    }
  }
  return retirees
}

/**
 * Recompresse les images embarquées d'un PDFDocument déjà chargé, en place :
 * chaque image DCTDecode ou FlateDecode éligible (voir `analyserImage`) est
 * décodée, éventuellement mise en niveaux de gris et réduite, puis réencodée
 * en JPEG via `encoderJpeg`. Le flux d'origine n'est remplacé — à son
 * emplacement dans le document, sans toucher aux autres objets qui le
 * référencent — que si le résultat est effectivement plus léger.
 *
 * Un /SMask existant (transparence) est préservé sur l'image remplacée ; un
 * flux qui SERT de /SMask à une autre image n'est lui-même jamais recompressé
 * (repéré en amont, avant la boucle principale).
 */
export async function compresserImagesPdf(
  doc: PDFDocument,
  lib: PdfLibModule,
  decoderJpeg: DecodeurJpeg,
  encoderJpeg: EncodeurJpeg,
  options: OptionsCompressionImages,
): Promise<BilanCompressionImages> {
  const { PDFName, PDFRawStream, PDFStream, PDFRef, JpegEmbedder } = lib
  const context = doc.context
  const paires = context.enumerateIndirectObjects()

  // Flux servant de masque doux à une autre image : jamais recompressés,
  // même s'ils ressemblent à une image ordinaire en niveaux de gris 8 bits.
  const masques = new Set<unknown>()
  for (const [, objet] of paires) {
    const smask = dictDe(objet, lib)?.get(PDFName.of('SMask'))
    if (smask instanceof PDFRef) masques.add(smask)
  }

  const bilan: BilanCompressionImages = {
    imagesVues: 0,
    imagesRemplacees: 0,
    octetsAvant: 0,
    octetsApres: 0,
  }

  for (const [ref, objet] of paires) {
    if (masques.has(ref)) continue
    if (!(objet instanceof PDFRawStream)) continue
    const dict = objet.dict as PDFDictI
    const plan = analyserImage(dict, lib)
    if (!plan) continue

    const original = objet.getContents()
    // Une image que le navigateur ne sait pas décoder (JPEG progressif
    // abîmé, flux tronqué) reste telle quelle : elle ne doit pas faire
    // échouer la compression de tout le document.
    let pixelsBruts: ImagePixels | null
    try {
      pixelsBruts =
        plan.type === 'dct'
          ? await decoderJpeg(original)
          : decoderFlateBrut(objet as PDFRawStreamI, plan.composantes, plan.largeur, plan.hauteur, lib)
    } catch {
      continue
    }
    if (!pixelsBruts) continue
    bilan.imagesVues++

    const pixels = options.grayscale ? versGris(pixelsBruts) : pixelsBruts
    const cible = tailleCible(pixels.width, pixels.height, options.maxSide)
    let encodee: { bytes: Uint8Array }
    try {
      encodee = await encoderJpeg(pixels, cible, options.qualite)
    } catch {
      continue
    }

    if (encodee.bytes.length >= original.length) continue // pas plus léger : original conservé

    const smaskExistant = dict.get(PDFName.of('SMask'))
    const embedder = await JpegEmbedder.for(encodee.bytes)
    await embedder.embedIntoContext(context, ref)
    if (smaskExistant) {
      // PDFContext.lookup ne connaît pas PDFRawStream en type de retour, seul
      // PDFStream (sa classe de base) — `.dict` y est déjà public.
      context.lookup(ref, PDFStream).dict.set(PDFName.of('SMask'), smaskExistant)
    }

    bilan.imagesRemplacees++
    bilan.octetsAvant += original.length
    bilan.octetsApres += encodee.bytes.length
  }

  return bilan
}

