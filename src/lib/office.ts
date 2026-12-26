/**
 * Conversions PDF → bureautique : Word (.docx), Excel (.xlsx) et CSV.
 *
 * Un PDF ne contient ni paragraphe, ni titre, ni tableau : seulement des
 * glyphes posés à des coordonnées, dans une police et une taille données.
 * Tout ce qui suit est donc une DÉDUCTION à partir de la géométrie de la
 * page, jamais la lecture d'une structure réellement stockée. Les documents
 * produits restituent le CONTENU et une structure plausible — ils ne
 * reproduisent pas la mise en page d'origine, et ne le prétendent nulle part.
 *
 * Tout s'exécute dans le navigateur : pdf.js pour l'extraction, `docx` pour
 * le document Word, JSZip pour l'archive OOXML du classeur Excel. Aucun
 * fichier ne sort de l'appareil.
 */
import JSZip from 'jszip'
import { closePdfJsDoc, openPdfJsDoc } from './pdf'

/* ------------------------------------------------------------------ */
/* Extraction : des glyphes aux lignes                                  */
/* ------------------------------------------------------------------ */

/** Fragment de texte homogène (même police, même taille) sur une ligne. */
export interface SegmentTexte {
  texte: string
  /** Abscisse du début du fragment, en points PDF. */
  x: number
  /** Abscisse de fin (x + largeur mesurée). */
  finX: number
  /** Corps de la police, en points. */
  taille: number
  gras: boolean
  italique: boolean
  /**
   * Vrai quand un blanc visible sépare ce fragment du précédent : c'est le
   * seul indice exploitable d'une séparation de cellule dans un tableau.
   */
  debutCellule: boolean
}

/** Ligne de texte reconstruite : des fragments partageant la même ordonnée. */
export interface LigneTexte {
  texte: string
  y: number
  x: number
  finX: number
  /** Plus grand corps rencontré sur la ligne — celui qui la caractérise. */
  taille: number
  segments: SegmentTexte[]
}

/** Une page du PDF, réduite à ses lignes de texte. */
export interface PageTexte {
  /** Index 0-based dans le document d'origine. */
  index: number
  lignes: LigneTexte[]
}

interface StylePolice {
  gras: boolean
  italique: boolean
}

const RE_GRAS = /(bold|black|heavy|semibold|demibold)/i
const RE_ITALIQUE = /(italic|oblique)/i

/**
 * Délai au-delà duquel on renonce à connaître le style d'une police.
 *
 * pdf.js publie l'objet Font sur le fil principal de façon asynchrone
 * (construction d'une FontFace). Sans plafond, une police jamais résolue
 * bloquerait la conversion entière ; le gras se perd, le texte reste.
 */
const DELAI_POLICE_MS = 1500

/**
 * Récupère gras/italique pour les polices d'une page.
 *
 * `styles[nom].fontFamily` ne donne qu'une famille générique
 * (« sans-serif ») : inutilisable. L'objet Font publié dans `commonObjs`
 * porte en revanche `bold`, `italic` et le vrai nom PostScript.
 */
async function stylesDesPolices(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  page: any,
  noms: Set<string>,
): Promise<Map<string, StylePolice>> {
  const resultat = new Map<string, StylePolice>()
  await Promise.all(
    [...noms].map(async (nom) => {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      let police: any = null
      try {
        police = page.commonObjs.has(nom)
          ? page.commonObjs.get(nom)
          : await Promise.race([
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              new Promise<any>((resoudre) => page.commonObjs.get(nom, resoudre)),
              new Promise<null>((resoudre) => setTimeout(() => resoudre(null), DELAI_POLICE_MS)),
            ])
      } catch {
        police = null
      }
      const brut = `${police?.name ?? ''} ${police?.fallbackName ?? ''}`
      resultat.set(nom, {
        gras: police?.bold === true || RE_GRAS.test(brut),
        italique: police?.italic === true || RE_ITALIQUE.test(brut),
      })
    }),
  )
  return resultat
}

interface ItemPdfJs {
  str: string
  transform: number[]
  width: number
  height: number
  fontName: string
  hasEOL: boolean
}

/**
 * Regroupe les fragments d'une page en lignes.
 *
 * Deux fragments appartiennent à la même ligne si leurs ordonnées diffèrent
 * de moins de 40 % du corps de police — tolérance qui absorbe les exposants
 * et les légers décalages de ligne de base sans fusionner deux vraies lignes.
 * `hasEOL` force une rupture : c'est l'indice que pdf.js tire du document
 * lui-même, plus fiable que la géométrie.
 */
function construireLignes(
  items: ItemPdfJs[],
  styles: Map<string, StylePolice>,
): LigneTexte[] {
  const lignes: LigneTexte[] = []
  let rupture = false

  for (const item of items) {
    if (!item.str || item.str.trim() === '') {
      if (item.hasEOL) rupture = true
      continue
    }
    const taille = Math.abs(item.transform[3]) || item.height || 1
    const x = item.transform[4]
    const y = item.transform[5]
    const style = styles.get(item.fontName) ?? { gras: false, italique: false }
    const derniere = lignes[lignes.length - 1]
    const tolerance = Math.max(taille, derniere?.taille ?? taille) * 0.4

    if (!rupture && derniere && Math.abs(y - derniere.y) <= tolerance && x >= derniere.finX - taille) {
      const ecart = x - derniere.finX
      // Un blanc supérieur à un quart de cadratin sépare deux mots ; au-delà
      // d'un demi-cadratin, c'est une gouttière — candidate à une colonne.
      const espace = ecart > taille * 0.25
      derniere.segments.push({
        texte: item.str,
        x,
        finX: x + item.width,
        taille,
        gras: style.gras,
        italique: style.italique,
        debutCellule: ecart > taille * 0.6,
      })
      derniere.texte += (espace ? ' ' : '') + item.str
      derniere.finX = Math.max(derniere.finX, x + item.width)
      derniere.taille = Math.max(derniere.taille, taille)
    } else {
      lignes.push({
        texte: item.str,
        y,
        x,
        finX: x + item.width,
        taille,
        segments: [
          {
            texte: item.str,
            x,
            finX: x + item.width,
            taille,
            gras: style.gras,
            italique: style.italique,
            debutCellule: true,
          },
        ],
      })
    }
    rupture = item.hasEOL
  }

  return lignes
    .map((ligne) => ({ ...ligne, texte: ligne.texte.trim() }))
    .filter((ligne) => ligne.texte !== '')
}

export interface OptionsExtraction {
  /** Indices 0-based des pages à traiter ; toutes par défaut. */
  pages?: number[]
  /** Progression, appelée après chaque page. */
  onPage?: (fait: number, total: number) => void
}

/**
 * Ouvre un PDF et en extrait les lignes de texte, page par page.
 * Les erreurs de pdf.js (mot de passe, fichier invalide) sont propagées
 * telles quelles : c'est l'appelant qui sait comment les formuler.
 */
export async function extrairePages(
  octets: Uint8Array,
  opts: OptionsExtraction = {},
): Promise<PageTexte[]> {
  const doc = await openPdfJsDoc(octets)
  try {
    const total: number = doc.numPages
    const indices = opts.pages ?? Array.from({ length: total }, (_, i) => i)
    const retenus = indices.filter((i) => i >= 0 && i < total)
    const pages: PageTexte[] = []

    for (let n = 0; n < retenus.length; n++) {
      const index = retenus[n]
      // eslint-disable-next-line no-await-in-loop
      const page = await doc.getPage(index + 1)
      // eslint-disable-next-line no-await-in-loop
      const contenu = await page.getTextContent()
      const items = contenu.items.filter((i: unknown) => (i as ItemPdfJs).str !== undefined) as ItemPdfJs[]
      const noms = new Set<string>(items.map((i) => i.fontName).filter(Boolean))
      // eslint-disable-next-line no-await-in-loop
      const styles = await stylesDesPolices(page, noms)
      pages.push({ index, lignes: construireLignes(items, styles) })
      opts.onPage?.(n + 1, retenus.length)
    }

    return pages
  } finally {
    await closePdfJsDoc(doc)
  }
}

/** Vrai si aucune page ne porte le moindre caractère (PDF scanné, typiquement). */
export function sansTexte(pages: PageTexte[]): boolean {
  return pages.every((p) => p.lignes.length === 0)
}

/* ------------------------------------------------------------------ */
/* Structure : corps de texte et paliers de titres                      */
/* ------------------------------------------------------------------ */

/**
 * Corps du texte courant : la taille la plus fréquente, pondérée par le
 * nombre de caractères. Un paragraphe de dix lignes pèse ainsi plus lourd
 * qu'un titre de trois mots, qui serait sinon pris pour la norme.
 */
function tailleDuCorps(lignes: LigneTexte[]): number {
  const poids = new Map<number, number>()
  for (const ligne of lignes) {
    const arrondie = Math.round(ligne.taille)
    poids.set(arrondie, (poids.get(arrondie) ?? 0) + ligne.texte.length)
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

/** Tailles nettement supérieures au corps, triées de la plus grande à la plus petite. */
function paliersDeTitre(lignes: LigneTexte[], corps: number): number[] {
  const tailles = new Set<number>()
  for (const ligne of lignes) {
    const arrondie = Math.round(ligne.taille)
    if (arrondie > corps * 1.15) tailles.add(arrondie)
  }
  return [...tailles].sort((a, b) => b - a)
}

function niveauDeTitre(taille: number, paliers: number[]): 1 | 2 | 3 | null {
  const rang = paliers.indexOf(Math.round(taille))
  if (rang === -1) return null
  return (Math.min(rang, 2) + 1) as 1 | 2 | 3
}

interface Fragment {
  texte: string
  gras: boolean
  italique: boolean
  taille: number
}

interface BlocTexte {
  niveau: 1 | 2 | 3 | null
  fragments: Fragment[]
}

/** Fusionne les fragments consécutifs de même style : moins de runs dans le .docx. */
function compacter(fragments: Fragment[]): Fragment[] {
  const sortie: Fragment[] = []
  for (const f of fragments) {
    const precedent = sortie[sortie.length - 1]
    if (
      precedent &&
      precedent.gras === f.gras &&
      precedent.italique === f.italique &&
      Math.abs(precedent.taille - f.taille) < 0.5
    ) {
      precedent.texte += f.texte
    } else {
      sortie.push({ ...f })
    }
  }
  return sortie
}

function fragmentsDeLigne(ligne: LigneTexte): Fragment[] {
  const sortie: Fragment[] = []
  let finPrecedente: number | null = null
  for (const seg of ligne.segments) {
    const espace = finPrecedente !== null && seg.x - finPrecedente > seg.taille * 0.25
    sortie.push({
      texte: (espace ? ' ' : '') + seg.texte,
      gras: seg.gras,
      italique: seg.italique,
      taille: seg.taille,
    })
    finPrecedente = seg.finX
  }
  return sortie
}

/**
 * Regroupe les lignes d'une page en blocs : titres (taille de police) et
 * paragraphes (lignes rapprochées, de même corps, recollées entre elles).
 */
function grouperBlocs(lignes: LigneTexte[], paliers: number[]): BlocTexte[] {
  const blocs: BlocTexte[] = []
  let precedente: LigneTexte | null = null

  for (const ligne of lignes) {
    const niveau = niveauDeTitre(ligne.taille, paliers)
    const ecart = precedente ? precedente.y - ligne.y : Infinity
    const ecartNormal = (precedente?.taille ?? ligne.taille) * 1.35
    const rapprochee = ecart > 0 && ecart <= ecartNormal
    const memeCorps = precedente ? Math.abs(ligne.taille - precedente.taille) < 0.75 : false
    const dernier = blocs[blocs.length - 1]
    const fragments = fragmentsDeLigne(ligne)

    // Une ligne prolonge le bloc précédent quand elle le suit de près, dans
    // le même corps et au même niveau : c'est un paragraphe (ou un titre)
    // qui déborde sur plusieurs lignes, pas un nouveau bloc.
    const continuite = dernier && rapprochee && memeCorps && dernier.niveau === niveau

    if (continuite) {
      dernier.fragments.push({ ...fragments[0], texte: ` ${fragments[0].texte.trimStart()}` })
      dernier.fragments.push(...fragments.slice(1))
    } else {
      blocs.push({ niveau, fragments })
    }

    precedente = ligne
  }

  return blocs.map((b) => ({ ...b, fragments: compacter(b.fragments) }))
}

/* ------------------------------------------------------------------ */
/* Sortie Word (.docx)                                                  */
/* ------------------------------------------------------------------ */

/** Corps minimal et maximal admis dans le .docx, pour absorber les valeurs aberrantes. */
const TAILLE_MIN = 6
const TAILLE_MAX = 72

/**
 * Construit un document Word à partir des pages extraites.
 *
 * La bibliothèque `docx` est importée dynamiquement : elle ne pèse sur le
 * téléchargement que si l'on convertit réellement un fichier.
 */
export async function construireDocx(pages: PageTexte[]): Promise<Blob> {
  const { Document, HeadingLevel, PageBreak, Packer, Paragraph, TextRun } = await import('docx')

  const toutes = pages.flatMap((p) => p.lignes)
  const corps = tailleDuCorps(toutes)
  const paliers = paliersDeTitre(toutes, corps)

  const niveauxWord = {
    1: HeadingLevel.HEADING_1,
    2: HeadingLevel.HEADING_2,
    3: HeadingLevel.HEADING_3,
  } as const

  const enfants: InstanceType<typeof Paragraph>[] = []
  let premierePageEcrite = false

  for (const page of pages) {
    if (page.lignes.length === 0) continue
    if (premierePageEcrite) {
      enfants.push(new Paragraph({ children: [new PageBreak()] }))
    }
    premierePageEcrite = true

    for (const bloc of grouperBlocs(page.lignes, paliers)) {
      const runs = bloc.fragments
        .filter((f) => f.texte !== '')
        .map(
          (f) =>
            new TextRun({
              text: f.texte,
              bold: f.gras,
              italics: f.italique,
              // Les titres tirent leur corps du style Word : lui imposer une
              // taille ferait perdre la hiérarchie visuelle du document.
              ...(bloc.niveau
                ? {}
                : {
                    size: Math.round(
                      Math.min(TAILLE_MAX, Math.max(TAILLE_MIN, f.taille)) * 2,
                    ),
                  }),
            }),
        )
      if (runs.length === 0) continue
      enfants.push(
        new Paragraph({
          children: runs,
          ...(bloc.niveau ? { heading: niveauxWord[bloc.niveau] } : {}),
        }),
      )
    }
  }

  if (enfants.length === 0) {
    enfants.push(new Paragraph({ children: [new TextRun({ text: '' })] }))
  }

  const document = new Document({ sections: [{ children: enfants }] })
  return Packer.toBlob(document)
}

/* ------------------------------------------------------------------ */
/* Détection des tableaux                                               */
/* ------------------------------------------------------------------ */

/** Écart, en points, en deçà duquel deux débuts de cellule visent la même colonne. */
const TOLERANCE_COLONNE = 9

/** Part des lignes qu'une gouttière doit traverser pour valoir comme colonne. */
const PART_LIGNES_COLONNE = 0.3

interface GroupeCellule {
  x: number
  texte: string
}

/** Découpe une ligne en cellules candidates, aux gouttières repérées à l'extraction. */
function groupesDeCellule(ligne: LigneTexte): GroupeCellule[] {
  const groupes: GroupeCellule[] = []
  let finPrecedente: number | null = null
  for (const seg of ligne.segments) {
    const dernier = groupes[groupes.length - 1]
    if (!dernier || seg.debutCellule) {
      groupes.push({ x: seg.x, texte: seg.texte })
    } else {
      const espace = finPrecedente !== null && seg.x - finPrecedente > seg.taille * 0.25
      dernier.texte += (espace ? ' ' : '') + seg.texte
    }
    finPrecedente = seg.finX
  }
  return groupes.map((g) => ({ ...g, texte: g.texte.trim() })).filter((g) => g.texte !== '')
}

/**
 * Repère les colonnes d'une page : les abscisses de début de cellule qui
 * reviennent sur une part suffisante des lignes. Un alignement ponctuel
 * (une indentation, un mot isolé) n'atteint jamais le seuil.
 */
function detecterColonnes(groupesParLigne: GroupeCellule[][]): number[] {
  const grappes: { xs: number[]; lignes: Set<number> }[] = []

  groupesParLigne.forEach((groupes, iLigne) => {
    for (const groupe of groupes) {
      const grappe = grappes.find(
        (g) => Math.abs(g.xs.reduce((a, b) => a + b, 0) / g.xs.length - groupe.x) <= TOLERANCE_COLONNE,
      )
      if (grappe) {
        grappe.xs.push(groupe.x)
        grappe.lignes.add(iLigne)
      } else {
        grappes.push({ xs: [groupe.x], lignes: new Set([iLigne]) })
      }
    }
  })

  const seuil = Math.max(2, Math.ceil(groupesParLigne.length * PART_LIGNES_COLONNE))
  return grappes
    .filter((g) => g.lignes.size >= seuil)
    .map((g) => g.xs.reduce((a, b) => a + b, 0) / g.xs.length)
    .sort((a, b) => a - b)
}

/** Range les cellules d'une ligne dans la grille de colonnes détectée. */
function repartir(groupes: GroupeCellule[], colonnes: number[]): string[] {
  const cellules = new Array<string>(colonnes.length).fill('')
  for (const groupe of groupes) {
    let index = 0
    for (let i = 0; i < colonnes.length; i++) {
      if (groupe.x >= colonnes[i] - TOLERANCE_COLONNE) index = i
    }
    cellules[index] = cellules[index] ? `${cellules[index]} ${groupe.texte}` : groupe.texte
  }
  return cellules
}

/**
 * Reconstruit le tableau d'une page, ou `null` si la page n'en contient pas.
 *
 * Un tableau est reconnu quand au moins deux colonnes se répètent sur au
 * moins deux lignes. Les lignes qui n'occupent qu'une seule colonne (titre
 * de section, phrase d'introduction) sont écartées : elles produiraient des
 * rangées bancales au milieu des données.
 */
export function detecterTableau(page: PageTexte): string[][] | null {
  if (page.lignes.length < 2) return null
  const groupesParLigne = page.lignes.map(groupesDeCellule)
  const colonnes = detecterColonnes(groupesParLigne)
  if (colonnes.length < 2) return null

  const rangees: string[][] = []
  for (const groupes of groupesParLigne) {
    if (groupes.length < 2) continue
    const cellules = repartir(groupes, colonnes)
    if (cellules.filter((c) => c !== '').length < 2) continue
    rangees.push(cellules)
  }

  return rangees.length >= 2 ? rangees : null
}

/** Export de repli : une ligne du PDF par rangée, une seule colonne. */
export function lignesBrutes(page: PageTexte): string[][] {
  return page.lignes.map((ligne) => [ligne.texte])
}

/** Une feuille de calcul : un nom et ses rangées. */
export interface Feuille {
  nom: string
  rangees: string[][]
}

/* ------------------------------------------------------------------ */
/* Sortie CSV                                                           */
/* ------------------------------------------------------------------ */

export type SeparateurCsv = ';' | ','

/** Échappement RFC 4180 : guillemets doublés, champ cité dès qu'il le faut. */
function champCsv(valeur: string, separateur: SeparateurCsv): string {
  const doitCiter =
    valeur.includes(separateur) || valeur.includes('"') || /[\r\n]/.test(valeur)
  return doitCiter ? `"${valeur.replace(/"/g, '""')}"` : valeur
}

/**
 * Assemble les feuilles en un seul CSV (RFC 4180, fins de ligne CRLF).
 * Les feuilles sont séparées par une ligne vide : un CSV n'a pas d'onglets.
 */
export function versCsv(feuilles: Feuille[], separateur: SeparateurCsv): string {
  return feuilles
    .map((feuille) =>
      feuille.rangees
        .map((rangee) => rangee.map((c) => champCsv(c, separateur)).join(separateur))
        .join('\r\n'),
    )
    .join('\r\n\r\n')
}

/**
 * Blob CSV prêt au téléchargement.
 *
 * Le BOM UTF-8 est indispensable : sans lui, Excel sous Windows lit un CSV
 * en codage local et transforme « Genève » en « GenÃ¨ve ».
 */
export function blobCsv(texte: string): Blob {
  return new Blob([`\uFEFF${texte}`], { type: 'text/csv;charset=utf-8' })
}

/* ------------------------------------------------------------------ */
/* Sortie Excel (.xlsx)                                                 */
/* ------------------------------------------------------------------ */

/** Échappe une valeur pour du XML et retire les caractères que XML 1.0 interdit. */
function echapperXml(valeur: string): string {
  return valeur
    // eslint-disable-next-line no-control-regex
    .replace(/[ --]/g, '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

/** Référence de colonne façon tableur : 0 → A, 25 → Z, 26 → AA. */
function lettreColonne(index: number): string {
  let n = index + 1
  let lettres = ''
  while (n > 0) {
    const reste = (n - 1) % 26
    lettres = String.fromCharCode(65 + reste) + lettres
    n = Math.floor((n - 1) / 26)
  }
  return lettres
}

/** Séparateurs de milliers admis : apostrophe suisse, espaces fines ou insécables. */
const RE_GROUPES_MILLIERS = /^[+-]?\d{1,3}(?:['’   ]\d{3})+(?:[.,]\d+)?$/
/** Un seul séparateur suivi de trois chiffres : « 1,234 » ou « 1.234 » — indécidable. */
const RE_AMBIGU = /^[+-]?\d{1,3}[.,]\d{3}$/
/** Groupement de milliers strict : « 1.234.567 » — impose des tranches de trois chiffres. */
const RE_MILLIERS_POINT = /^[+-]?\d{1,3}(?:\.\d{3})+$/
const RE_MILLIERS_VIRGULE = /^[+-]?\d{1,3}(?:,\d{3})+$/

/**
 * Reconnaît un nombre écrit à la suisse, à l'allemande ou à l'anglaise, et
 * renvoie `null` dès qu'un doute subsiste.
 *
 * La prudence est délibérée : écrire un texte dans une cellule ne coûte
 * qu'un alignement à gauche, tandis qu'interpréter « 1.234 » comme mille
 * deux cent trente-quatre corrompt la donnée sans que personne le voie.
 * Restent donc en texte : les valeurs à séparateur unique suivi de trois
 * chiffres, les nombres à zéro initial (références, codes postaux), et tout
 * ce qui porte une unité, un symbole monétaire ou un signe de pourcentage.
 */
export function analyserNombre(brut: string): number | null {
  const valeur = brut.trim()
  if (valeur === '' || valeur.length > 24) return null

  let normalise = valeur
  if (RE_GROUPES_MILLIERS.test(valeur)) {
    normalise = valeur.replace(/['’   ]/g, '')
  } else if (/['’  \s]/.test(valeur)) {
    return null
  }

  if (!/^[+-]?[\d.,]+$/.test(normalise)) return null
  if (!/\d/.test(normalise)) return null
  if (RE_AMBIGU.test(normalise)) return null
  if (/^[+-]?0\d/.test(normalise)) return null

  const points = (normalise.match(/\./g) ?? []).length
  const virgules = (normalise.match(/,/g) ?? []).length

  let brutNumerique: string
  if (points > 0 && virgules > 0) {
    // Le dernier séparateur rencontré est le décimal ; l'autre doit alors
    // former un groupement de milliers irréprochable, faute de quoi on a
    // affaire à autre chose qu'un nombre (une date, une référence…).
    const dernier = Math.max(normalise.lastIndexOf('.'), normalise.lastIndexOf(','))
    const entiere = normalise.slice(0, dernier)
    const decimales = normalise.slice(dernier + 1)
    const groupementValide =
      normalise[dernier] === '.'
        ? RE_MILLIERS_VIRGULE.test(entiere)
        : RE_MILLIERS_POINT.test(entiere)
    if (!groupementValide || !/^\d+$/.test(decimales)) return null
    brutNumerique = `${entiere.replace(/[.,]/g, '')}.${decimales}`
  } else if (points > 1 || virgules > 1) {
    // Plusieurs séparateurs identiques : soit des milliers (« 1.234.567 »),
    // soit une date (« 12.03.2026 ») — que le groupement strict recale.
    const valide = points > 1 ? RE_MILLIERS_POINT.test(normalise) : RE_MILLIERS_VIRGULE.test(normalise)
    if (!valide) return null
    brutNumerique = normalise.replace(/[.,]/g, '')
  } else {
    brutNumerique = normalise.replace(',', '.')
  }

  if (!/^[+-]?\d+(?:\.\d+)?$/.test(brutNumerique)) return null
  const nombre = Number(brutNumerique)
  return Number.isFinite(nombre) ? nombre : null
}

/** Caractères interdits par Excel dans un nom d'onglet, plus la limite de 31 signes. */
function nomDeFeuilleValide(nom: string, deja: Set<string>): string {
  const base =
    nom
      .replace(/[\\/?*[\]:]/g, ' ')
      .replace(/^'+|'+$/g, '')
      .trim()
      .slice(0, 31) || 'Feuille'
  let final = base
  let n = 2
  while (deja.has(final.toLowerCase())) {
    const suffixe = ` (${n++})`
    final = base.slice(0, 31 - suffixe.length) + suffixe
  }
  deja.add(final.toLowerCase())
  return final
}

const ENTETE_XML = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
const NS_MAIN = 'http://schemas.openxmlformats.org/spreadsheetml/2006/main'
const NS_REL_DOC = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships'

function feuilleXml(rangees: string[][]): string {
  const lignes = rangees.map((rangee, iLigne) => {
    const cellules = rangee
      .map((valeur, iColonne) => {
        if (valeur === '') return ''
        const ref = `${lettreColonne(iColonne)}${iLigne + 1}`
        const nombre = analyserNombre(valeur)
        if (nombre !== null) return `<c r="${ref}"><v>${nombre}</v></c>`
        return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${echapperXml(valeur)}</t></is></c>`
      })
      .join('')
    return `<row r="${iLigne + 1}">${cellules}</row>`
  })
  return `${ENTETE_XML}<worksheet xmlns="${NS_MAIN}"><sheetData>${lignes.join('')}</sheetData></worksheet>`
}

/**
 * Feuille de styles minimale.
 *
 * Excel ouvre un classeur sans `styles.xml`, mais LibreOffice et quelques
 * lecteurs mobiles refusent le fichier : ces quelques lignes coûtent moins
 * d'un kilo-octet et évitent des rapports de bug insolubles.
 */
const STYLES_XML =
  `${ENTETE_XML}<styleSheet xmlns="${NS_MAIN}">` +
  '<fonts count="1"><font><sz val="11"/><name val="Calibri"/><family val="2"/></font></fonts>' +
  '<fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills>' +
  '<borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders>' +
  '<cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs>' +
  '<cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs>' +
  '<cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles>' +
  '</styleSheet>'

/**
 * Assemble un classeur .xlsx à la main (OOXML SpreadsheetML minimal).
 *
 * Les chaînes sont écrites en `inlineStr` plutôt que dans une table
 * partagée : un tableau extrait d'un PDF comporte peu de répétitions, et
 * l'absence de `sharedStrings.xml` supprime une source d'incohérence entre
 * l'index déclaré et la table réelle — la panne classique d'un classeur
 * qu'Excel refuse d'ouvrir.
 */
export async function versXlsx(feuilles: Feuille[]): Promise<Blob> {
  const zip = new JSZip()
  const pris = new Set<string>()
  const nommees = feuilles.map((f) => ({
    nom: nomDeFeuilleValide(f.nom, pris),
    rangees: f.rangees.length > 0 ? f.rangees : [['']],
  }))
  const liste = nommees.length > 0 ? nommees : [{ nom: 'Feuille 1', rangees: [['']] }]

  const overrides = liste
    .map(
      (_, i) =>
        `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`,
    )
    .join('')

  zip.file(
    '[Content_Types].xml',
    `${ENTETE_XML}<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">` +
      '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>' +
      '<Default Extension="xml" ContentType="application/xml"/>' +
      '<Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>' +
      '<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' +
      `${overrides}</Types>`,
  )

  zip.file(
    '_rels/.rels',
    `${ENTETE_XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `<Relationship Id="rId1" Type="${NS_REL_DOC}/officeDocument" Target="xl/workbook.xml"/>` +
      '</Relationships>',
  )

  const onglets = liste
    .map((f, i) => `<sheet name="${echapperXml(f.nom)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`)
    .join('')
  zip.file(
    'xl/workbook.xml',
    `${ENTETE_XML}<workbook xmlns="${NS_MAIN}" xmlns:r="${NS_REL_DOC}"><sheets>${onglets}</sheets></workbook>`,
  )

  // Les feuilles occupent rId1..rIdN ; la feuille de styles prend le suivant.
  const relations = liste
    .map(
      (_, i) =>
        `<Relationship Id="rId${i + 1}" Type="${NS_REL_DOC}/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`,
    )
    .join('')
  zip.file(
    'xl/_rels/workbook.xml.rels',
    `${ENTETE_XML}<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">` +
      `${relations}<Relationship Id="rId${liste.length + 1}" Type="${NS_REL_DOC}/styles" Target="styles.xml"/>` +
      '</Relationships>',
  )

  zip.file('xl/styles.xml', STYLES_XML)
  liste.forEach((f, i) => zip.file(`xl/worksheets/sheet${i + 1}.xml`, feuilleXml(f.rangees)))

  return zip.generateAsync({
    type: 'blob',
    mimeType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    compression: 'DEFLATE',
  })
}
