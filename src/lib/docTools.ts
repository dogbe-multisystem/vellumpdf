/**
 * Structure d'un document : détection de titres et composition d'un
 * sommaire, à partir de la couche texte lue par pdf.js.
 *
 * Un PDF ne déclare jamais « ceci est un titre » : on le devine à partir de
 * signaux indirects — une taille de police nettement supérieure au corps du
 * texte, une graisse « bold » dans le nom de police, une ligne courte plutôt
 * qu'un paragraphe, une position en haut de page, ou une numérotation
 * explicite (« 1. », « 1.2 », « Article 3 », « Kapitel 4 »). Chaque signal
 * ajoute un point à un score ; en dessous d'un seuil, la ligne reste du texte
 * courant. Cette heuristique ne prétend pas rivaliser avec une vraie
 * structure sémantique (absente du format PDF) : elle propose un point de
 * départ que l'utilisateur corrige dans la liste éditable.
 */
import type { PDFDocument, PDFFont, PDFPage } from 'pdf-lib'
import { closePdfJsDoc, openPdfJsDoc } from './pdf'
// Chargement différé de pdf-lib, au premier usage réel (voir bibliotheques.ts).
import { chargerPdfLib } from './bibliotheques'
import { extrairePages, sansTexte } from './office'
import type { LigneTexte, PageTexte } from './office'
import { normaliserNiveaux } from './outline'
import type { OutlineEntry } from './outline'

/* ------------------------------------------------------------------ */
/* Détection des titres                                                 */
/* ------------------------------------------------------------------ */

/**
 * Numérotation reconnue en tête de ligne : « 1. », « 1.2 », « 1.2.3 ». La
 * profondeur (nombre de groupes séparés par un point) donne directement le
 * niveau hiérarchique, plafonné à 3.
 */
const RE_NUMEROTATION = /^(\d+(?:\.\d+){0,3})\.?\s+\S/
/** Numérotation en toutes lettres : « Article 3 », « Kapitel 4 », « Capitolo 2 »… */
const RE_NUMEROTATION_MOT =
  /^(chapitre|chapter|article|section|kapitel|abschnitt|capitolo|articolo|sezione|titre|teil|partie|part)\s+\d+/i
/** Une ligne qui n'est qu'un numéro de page ou de figure : jamais un titre. */
const RE_LIGNE_IGNOREE = /^\d{1,4}$|^(page|seite|pagina)\s+\d+/i

function profondeurNumerotation(texte: string): number | null {
  const parNumero = texte.match(RE_NUMEROTATION)
  if (parNumero) return Math.min(parNumero[1].split('.').length, 3)
  if (RE_NUMEROTATION_MOT.test(texte)) return 1
  return null
}

/** Corps de texte courant : la taille la plus fréquente, pondérée par le nombre de caractères. */
function tailleDuCorps(pages: PageTexte[]): number {
  const poids = new Map<number, number>()
  for (const page of pages) {
    for (const ligne of page.lignes) {
      const arrondie = Math.round(ligne.taille)
      poids.set(arrondie, (poids.get(arrondie) ?? 0) + ligne.texte.length)
    }
  }
  let meilleure = 11
  let meilleurPoids = -1
  for (const [taille, p] of poids) {
    if (p > meilleurPoids) {
      meilleurPoids = p
      meilleure = taille
    }
  }
  return meilleure
}

/** Jusqu'à trois paliers de taille nettement supérieurs au corps, du plus grand au plus petit. */
function paliersDeTitre(pages: PageTexte[], corps: number): number[] {
  const tailles = new Set<number>()
  for (const page of pages) {
    for (const ligne of page.lignes) {
      const arrondie = Math.round(ligne.taille)
      if (arrondie > corps * 1.1) tailles.add(arrondie)
    }
  }
  return [...tailles].sort((a, b) => b - a).slice(0, 3)
}

/** Vrai si tous les segments d'une ligne portent une police à la graisse « bold ». */
function ligneEnGras(ligne: LigneTexte): boolean {
  return ligne.segments.length > 0 && ligne.segments.every((s) => s.gras)
}

/** Hauteur (non mise à l'échelle) de chaque page, dans l'ordre du document. */
async function hauteursDePage(bytes: Uint8Array, pages: PageTexte[]): Promise<number[]> {
  const doc = await openPdfJsDoc(bytes)
  try {
    const hauteurs: number[] = []
    for (const page of pages) {
      // eslint-disable-next-line no-await-in-loop
      const pdfjsPage = await doc.getPage(page.index + 1)
      hauteurs.push(pdfjsPage.getViewport({ scale: 1 }).height || 1)
    }
    return hauteurs
  } finally {
    await closePdfJsDoc(doc)
  }
}

/** Score minimal, sur les cinq signaux ci-dessous, pour retenir une ligne comme titre. */
const SEUIL_SCORE = 3

/**
 * Détecte les titres d'un document et en propose une hiérarchie (2 à 3
 * niveaux). Le résultat est une liste plate déjà normalisée (voir
 * `normaliserNiveaux` dans outline.ts) : directement affichable dans un
 * éditeur de signets, et directement écrivable par `ecrireOutline`.
 *
 * Renvoie une liste vide sur un document sans couche texte (scan non
 * reconnu) : il n'y a alors aucun signal à exploiter.
 */
export async function detecterTitres(bytes: Uint8Array): Promise<OutlineEntry[]> {
  const pages = await extrairePages(bytes)
  if (sansTexte(pages)) return []

  const corps = tailleDuCorps(pages)
  const paliers = paliersDeTitre(pages, corps)
  const hauteurs = await hauteursDePage(bytes, pages)

  const candidats: OutlineEntry[] = []

  pages.forEach((page, indexPage) => {
    const hauteurPage = hauteurs[indexPage] ?? 1
    // Ordre de lecture : du haut de page vers le bas (l'ordonnée PDF croît
    // vers le haut), pas nécessairement l'ordre d'apparition dans le flux.
    const lignesTriees = [...page.lignes].sort((a, b) => b.y - a.y)

    for (const ligne of lignesTriees) {
      const texte = ligne.texte.trim()
      if (!texte || RE_LIGNE_IGNOREE.test(texte) || texte.length > 140) continue

      const taille = Math.round(ligne.taille)
      const rangPalier = paliers.indexOf(taille)
      const gras = ligneEnGras(ligne)
      const court = texte.length <= 90
      const profondeur = profondeurNumerotation(texte)
      const enHautDePage = (hauteurPage - ligne.y) / hauteurPage <= 0.2

      let score = 0
      if (rangPalier !== -1) score += 3 - rangPalier
      if (gras) score += 1
      if (court) score += 1
      if (profondeur !== null) score += 2
      if (enHautDePage) score += 1

      if (score < SEUIL_SCORE) continue

      let level: number
      if (profondeur !== null) level = profondeur - 1
      else if (rangPalier !== -1) level = rangPalier
      else level = Math.max(paliers.length - 1, 0)
      level = Math.min(Math.max(level, 0), 2)

      candidats.push({ title: texte, pageIndex: page.index, level })
    }
  })

  return normaliserNiveaux(candidats)
}

/* ------------------------------------------------------------------ */
/* Page de sommaire imprimée                                            */
/* ------------------------------------------------------------------ */

const MARGE_PT = 56
/** Interligne par niveau (0 = plus grand, en points). */
const INTERLIGNE: readonly number[] = [24, 18, 15]
/** Corps de police par niveau, en points. */
const TAILLE_TEXTE: readonly number[] = [13, 11.5, 10.5]
const TAILLE_TITRE_PAGE = 22
const A4: [number, number] = [595.28, 841.89]

/** Raccourcit un texte pour qu'il tienne dans `largeurMax`, avec une ellipse. */
function tronquer(texte: string, police: PDFFont, taille: number, largeurMax: number): string {
  if (police.widthOfTextAtSize(texte, taille) <= largeurMax) return texte
  let bas = 0
  let haut = texte.length
  while (bas < haut) {
    const milieu = Math.ceil((bas + haut) / 2)
    const essai = `${texte.slice(0, milieu)}…`
    if (police.widthOfTextAtSize(essai, taille) <= largeurMax) bas = milieu
    else haut = milieu - 1
  }
  return bas > 0 ? `${texte.slice(0, bas)}…` : '…'
}

/**
 * Insère au début du document une ou plusieurs pages listant chaque entrée
 * du sommaire avec son numéro de page IMPRIMÉ, c'est-à-dire déjà décalé du
 * nombre de pages de sommaire elles-mêmes (une page insérée en position 0
 * décale toutes les pages d'origine d'un cran).
 *
 * ⚠️ À appeler AVANT `ecrireOutline` : les entrées passées à l'écriture des
 * signets doivent, elles, recevoir ce même décalage sur leur `pageIndex`
 * (l'appelant s'en charge — voir TocPdf.tsx), faute de quoi les signets
 * pointeraient sur le contenu d'origine décalé.
 *
 * @returns Le nombre de pages de sommaire insérées.
 */
export async function insererPagesSommaire(
  doc: PDFDocument,
  entries: OutlineEntry[],
  titrePage: string,
): Promise<number> {
  if (entries.length === 0) return 0

  const { StandardFonts, rgb } = await chargerPdfLib()
  const premiere = doc.getPageCount() > 0 ? doc.getPages()[0] : null
  const { width, height } = premiere ? premiere.getSize() : { width: A4[0], height: A4[1] }

  const police = await doc.embedFont(StandardFonts.Helvetica)
  const policeGrasse = await doc.embedFont(StandardFonts.HelveticaBold)

  const hautDePage = height - MARGE_PT
  const basDePage = MARGE_PT
  const hauteurDispoPremierePage = hautDePage - TAILLE_TITRE_PAGE - 28 - basDePage
  const hauteurDispoSuivantes = hautDePage - basDePage

  // Pagination à l'avance : combien de pages de sommaire faut-il pour loger
  // toutes les entrées ? Le nombre de pages ne dépend que du nombre
  // d'entrées et de leur niveau, jamais du texte des numéros — une seule
  // passe suffit.
  let nbPages = 1
  let cumul = 0
  let dispo = hauteurDispoPremierePage
  for (const entree of entries) {
    const h = INTERLIGNE[Math.min(entree.level, 2)]
    if (cumul + h > dispo) {
      nbPages++
      cumul = 0
      dispo = hauteurDispoSuivantes
    }
    cumul += h
  }

  const pages: PDFPage[] = []
  for (let i = 0; i < nbPages; i++) pages.push(doc.insertPage(i, [width, height]))

  let pageCourante = 0
  let y = hautDePage
  pages[0].drawText(titrePage, {
    x: MARGE_PT,
    y,
    size: TAILLE_TITRE_PAGE,
    font: policeGrasse,
    color: rgb(0.1, 0.09, 0.08),
  })
  y -= TAILLE_TITRE_PAGE + 28

  for (const entree of entries) {
    const niveau = Math.min(entree.level, 2)
    const interligne = INTERLIGNE[niveau]
    if (y - interligne < basDePage) {
      pageCourante++
      y = hautDePage
    }
    const taille = TAILLE_TEXTE[niveau]
    const font = niveau === 0 ? policeGrasse : police
    // Le numéro imprimé compte les pages de sommaire elles-mêmes : la
    // première page d'origine devient la page (nbPages + 1).
    const texteNumero = String(entree.pageIndex + nbPages + 1)
    const largeurNumero = font.widthOfTextAtSize(texteNumero, taille)
    const x = MARGE_PT + niveau * 18
    const largeurDispo = width - MARGE_PT - x - largeurNumero - 12
    const titre = (entree.title.trim() || '—').replace(/\s+/g, ' ')

    pages[pageCourante].drawText(tronquer(titre, font, taille, Math.max(largeurDispo, 20)), {
      x,
      y,
      size: taille,
      font,
      color: rgb(0.15, 0.14, 0.12),
    })
    pages[pageCourante].drawText(texteNumero, {
      x: width - MARGE_PT - largeurNumero,
      y,
      size: taille,
      font,
      color: rgb(0.15, 0.14, 0.12),
    })
    y -= interligne
  }

  return nbPages
}
