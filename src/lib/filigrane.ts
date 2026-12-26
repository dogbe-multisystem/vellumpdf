import type { PDFDocument, PDFArray, PDFFont, PDFPage } from 'pdf-lib'
import type { Lang } from './i18n'
import type { Polices, RgbFn } from './officeToPdf'
import type { ChargeurWasm, VarianteCjk } from './ecritures'

/**
 * Géométrie du filigrane (WatermarkPdf) et petits utilitaires partagés avec
 * la numérotation (PageNumbers) : conversion de couleur et de marge. Sorti
 * des composants pour rester testable en Node (voir le brouillon de session).
 *
 * Ce fichier porte aussi le texte saisi par l'utilisateur au-delà de WinAnsi
 * (polonais, grec, russe, arabe, hébreu, chinois, japonais, coréen…) pour le
 * filigrane, la numérotation de page, la numérotation Bates, le traitement
 * par lot et les formulaires : `estWinAnsi` décide s'il faut sortir du chemin
 * historique (police standard, `page.drawText`), et `preparerMultiScript` /
 * `preparerPoliceFormulaire` chargent alors officeToPdf.ts — DYNAMIQUEMENT,
 * seulement à cet instant — pour dessiner avec les polices Noto et les
 * écritures qu'il sait charger. Les imports de type ci-dessus (`Polices`,
 * `RgbFn`, `VarianteCjk`…) sont effacés à la compilation : ils ne déclenchent
 * aucun chargement.
 */

export type Rotation = 0 | 90 | 180 | 270

/** Rotation /Rotate d'une page, ramenée à {0, 90, 180, 270}. */
function rotationNormalisee(page: PDFPage): Rotation {
  const angle = ((page.getRotation().angle % 360) + 360) % 360
  return angle === 90 || angle === 180 || angle === 270 ? angle : 0
}

export interface DimensionsVisibles {
  /** Largeur/hauteur telles qu'un lecteur PDF les affiche, après /Rotate. */
  largeur: number
  hauteur: number
  rotation: Rotation
}

/**
 * Taille visible d'une page et sa rotation. pdf-lib dessine toujours dans le
 * repère brut de la MediaBox, sans tenir compte de /Rotate : un PDF scanné en
 * paysage mais marqué /Rotate 90 a une MediaBox portrait alors qu'il s'affiche
 * en paysage. Sans cette fonction, un filigrane « centré » avec `getSize()`
 * serait décentré et de travers dans tout lecteur qui respecte /Rotate.
 */
export function dimensionsVisibles(page: PDFPage): DimensionsVisibles {
  const { width, height } = page.getSize()
  const rotation = rotationNormalisee(page)
  return rotation === 90 || rotation === 270
    ? { largeur: height, hauteur: width, rotation }
    : { largeur: width, hauteur: height, rotation }
}

/**
 * Convertit un point du repère visible (bas-gauche de la page telle
 * qu'affichée, axe Y vers le haut, largeur/hauteur = dimensionsVisibles) en
 * repère brut (bas-gauche de la MediaBox, celui où pdf-lib dessine).
 *
 * Sens vérifié par rendu réel (pdf.js) : /Rotate tourne la page dans le sens
 * horaire pour l'affichage. Le repère brut d'une page tournée de 90° a donc
 * son coin bas-gauche brut qui apparaît en haut-gauche à l'écran, etc.
 * (voir scratchpad/lot-a/fixture.mjs et les PNG rendus).
 */
export function versRepereBrut(
  xVisible: number,
  yVisible: number,
  largeurBrute: number,
  hauteurBrute: number,
  rotation: Rotation,
): { x: number; y: number } {
  switch (rotation) {
    case 90:
      return { x: largeurBrute - yVisible, y: xVisible }
    case 180:
      return { x: largeurBrute - xVisible, y: hauteurBrute - yVisible }
    case 270:
      return { x: yVisible, y: hauteurBrute - xVisible }
    default:
      return { x: xVisible, y: yVisible }
  }
}

/**
 * Angle à passer à `rotate: degrees(...)` de pdf-lib pour qu'un angle voulu
 * « tel que vu » (0 = horizontal, sens anti-horaire habituel de pdf-lib)
 * reste correct une fois la rotation /Rotate appliquée par le lecteur.
 * pdf-lib tourne son contenu dans le sens anti-horaire pour un angle positif
 * (vérifié par rendu), à l'opposé du sens horaire de /Rotate : compenser
 * revient à additionner les deux.
 */
export function angleBrut(angleVisibleDeg: number, rotation: Rotation): number {
  return angleVisibleDeg + rotation
}

export type PositionGrille =
  | 'haut-gauche'
  | 'haut-centre'
  | 'haut-droite'
  | 'centre-gauche'
  | 'centre'
  | 'centre-droite'
  | 'bas-gauche'
  | 'bas-centre'
  | 'bas-droite'

/**
 * Point d'ancrage (bas-gauche de la boîte de contenu, avant rotation) dans le
 * repère visible, pour une des neuf cases de la grille de position.
 *
 * Cas « centre » : x centré sur la boîte, y à mi-hauteur de PAGE (pas de la
 * boîte) — c'est le comportement historique du filigrane (position unique,
 * toujours au milieu), gardé tel quel pour ne rien changer par défaut.
 */
export function ancreGrille(
  position: PositionGrille,
  largeurVisible: number,
  hauteurVisible: number,
  largeurBoite: number,
  hauteurBoite: number,
  marge: number,
): { x: number; y: number } {
  const gauche = position.endsWith('gauche')
  const droite = position.endsWith('droite')
  const haut = position.startsWith('haut')
  const bas = position.startsWith('bas')

  const x = gauche
    ? marge
    : droite
      ? largeurVisible - marge - largeurBoite
      : largeurVisible / 2 - largeurBoite / 2
  const y = haut ? hauteurVisible - marge - hauteurBoite : bas ? marge : hauteurVisible / 2

  return { x, y }
}

/** Marge par défaut (points) entre le filigrane et le bord, pour les 8 cases hors centre. */
export const MARGE_FILIGRANE = 36

export interface TuileMosaique {
  x: number
  y: number
}

/**
 * Centres de tuiles pour un filigrane en mosaïque (quinconce), dans le repère
 * visible : rangées décalées d'un demi-pas, en débordant d'une tuile de
 * chaque côté pour qu'aucun coin de page ne reste vide.
 */
export function tuilesMosaique(
  largeurVisible: number,
  hauteurVisible: number,
  pasX: number,
  pasY: number,
): TuileMosaique[] {
  const pX = Math.max(pasX, 10)
  const pY = Math.max(pasY, 10)
  const tuiles: TuileMosaique[] = []
  const colonnes = Math.ceil(largeurVisible / pX) + 2
  const rangees = Math.ceil(hauteurVisible / pY) + 2
  for (let r = -1; r < rangees; r++) {
    const decalage = Math.abs(r % 2) === 1 ? pX / 2 : 0
    for (let c = -1; c < colonnes; c++) {
      tuiles.push({ x: c * pX + decalage, y: r * pY })
    }
  }
  return tuiles
}

/**
 * Fait passer sous le contenu d'origine de la page le flux ajouté par les
 * derniers appels `drawText`/`drawImage` : pdf-lib ajoute toujours son flux
 * en fin de tableau /Contents (dessus). En le ramenant en tête, il s'exécute
 * avant le contenu d'origine, donc en dessous à l'affichage.
 *
 * Rien à envelopper de q/Q à la main : dès le premier flux ajouté sur une
 * page, pdf-lib isole déjà le contenu d'origine dans son propre bloc q/Q
 * (PDFPageLeaf.normalize, pour protéger son état graphique), et chaque appel
 * drawText/drawImage enveloppe lui-même ses opérateurs de q/Q. Un seul flux
 * est ajouté par page tant que les dessins se font sur le même objet
 * PDFPage — vrai ici, un seul passage par page.
 */
export function passerSousLeContenu(page: PDFPage, ArrayCtor: typeof PDFArray): void {
  const contenus = page.node.Contents()
  if (!(contenus instanceof ArrayCtor)) return
  const dernier = contenus.size() - 1
  if (dernier <= 0) return
  const ref = contenus.get(dernier)
  contenus.remove(dernier)
  contenus.insert(0, ref)
}

/** Points par millimètre (72 pt/pouce, 25.4 mm/pouce). */
export const PT_PAR_MM = 72 / 25.4

/** « #rrggbb » → composantes 0..1 pour `rgb()` de pdf-lib. Repli gris moyen si invalide. */
export function hexVersRgb01(hex: string): [number, number, number] {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return [0.5, 0.5, 0.5]
  const n = parseInt(m[1], 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

/* ------------------------------------------------------------------ */
/* Texte au-delà de WinAnsi (filigrane, numéros, Bates, formulaires)    */
/* ------------------------------------------------------------------ */

/**
 * Dupliquée à dessein de la même liste dans officeToPdf.ts et
 * formulaire-creation.ts (voir leurs commentaires) : chacun de ces fichiers
 * reste utilisable sans charger les deux autres.
 */
const WIN_ANSI_EXTRA = new Set<number>([
  0x20ac, 0x201a, 0x0192, 0x201e, 0x2026, 0x2020, 0x2021, 0x02c6, 0x2030, 0x0160, 0x2039, 0x0152,
  0x017d, 0x2018, 0x2019, 0x201c, 0x201d, 0x2022, 0x2013, 0x2014, 0x02dc, 0x2122, 0x0161, 0x203a,
  0x0153, 0x017e, 0x0178,
])

/**
 * Vrai si une police standard du PDF (WinAnsi) sait écrire ce texte tel quel
 * — français, allemand, italien, anglais, espagnol, portugais. Faux dès un
 * caractère polonais, grec, russe, arabe, hébreu, chinois, japonais, coréen…
 * : c'est alors `preparerMultiScript` ou `preparerPoliceFormulaire` qu'il
 * faut appeler, jamais `page.drawText`/`form.updateFieldAppearances`
 * directement avec une police standard (« WinAnsi cannot encode »).
 */
export function estWinAnsi(texte: string): boolean {
  for (const ch of texte) {
    const code = ch.codePointAt(0) ?? 0
    if (code === 0x0a || (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff) || WIN_ANSI_EXTRA.has(code)) continue
    return false
  }
  return true
}

/** Repli WinAnsi pur : remplace par « ? » ce que `estWinAnsi` refuse. Identité sur un texte déjà WinAnsi. */
function repliWinAnsi(texte: string): { texte: string; remplaces: number } {
  let out = ''
  let remplaces = 0
  for (const ch of texte) {
    const code = ch.codePointAt(0) ?? 0
    if (code === 0x0a || (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff) || WIN_ANSI_EXTRA.has(code)) {
      out += ch
      continue
    }
    remplaces++
    out += '?'
  }
  return { texte: out, remplaces }
}

/** Les trois polices standard d'un lecteur PDF, choisies par l'utilisateur dans ces outils. */
export type PoliceKey = 'Helvetica' | 'Times' | 'Courier'

/** Famille (officeToPdf.ts) correspondant à une police standard du PDF. */
export function familleDe(police: PoliceKey): 'sans' | 'serif' | 'mono' {
  return police === 'Times' ? 'serif' : police === 'Courier' ? 'mono' : 'sans'
}

/** Polices téléchargeables passées à `preparerPolices`/`policeUniquePour` (voir officeToPdf.ts) — vide dans le navigateur, fourni par le harnais Node. */
export interface OptionsPolicesTelechargeables {
  policesNoto?: Map<string, Uint8Array>
  policesCjk?: Map<VarianteCjk, Uint8Array>
  wasmHarfbuzz?: ChargeurWasm
  /** Progression d'un téléchargement de police chinoise, japonaise ou coréenne (10 à 18 Mo). */
  onPolice?: (variante: VarianteCjk, recus: number, total: number) => void
}

/** Réglages du texte à dessiner (voir `fragmentDefaut`/`Fragment` d'officeToPdf.ts), avant assainissement. */
export interface ReglagesTexte {
  taille: number
  couleur: { r: number; g: number; b: number }
  famille?: 'sans' | 'serif' | 'mono'
  gras?: boolean
  italique?: boolean
}

/**
 * Dessine et mesure un texte d'une seule ligne, quelle que soit son écriture,
 * avec les polices préparées par `preparerMultiScript`. `taille`, dans les
 * options, l'emporte ponctuellement sur celle de `ReglagesTexte` — le
 * filigrane du traitement par lot ajuste la sienne à la largeur de chaque
 * page. `remplaces` cumule, dessin après dessin, les caractères qu'aucune
 * police chargée ne sait tracer (voir `messageCaracteresRemplaces`).
 */
export interface MoteurMultiScript {
  pol: Polices
  largeurTexte(texte: string, taille?: number): number
  dessinerTexte(
    page: PDFPage,
    rgbFn: RgbFn,
    texte: string,
    x: number,
    y: number,
    options?: { rotation?: number; opacite?: number; taille?: number },
  ): void
  readonly remplaces: number
}

/**
 * Prépare les polices nécessaires pour dessiner `texteExemple` — et tout
 * texte qui en partage les caractères non numériques (un numéro de page,
 * un numéro Bates dont seuls les chiffres changent d'une page à l'autre) —
 * hors du chemin WinAnsi standard. À n'appeler que si
 * `estWinAnsi(texteExemple)` est faux : charge officeToPdf.ts et, au besoin,
 * les polices Noto/écritures (voir son commentaire d'en-tête).
 */
export async function preparerMultiScript(
  doc: PDFDocument,
  texteExemple: string,
  reglages: ReglagesTexte,
  options: OptionsPolicesTelechargeables = {},
): Promise<MoteurMultiScript> {
  const office = await import('./officeToPdf')
  const f0 = office.fragmentDefaut(reglages.taille)
  f0.couleur = reglages.couleur
  f0.famille = reglages.famille
  f0.gras = reglages.gras ?? false
  f0.italique = reglages.italique ?? false
  const pol = await office.preparerPolices(doc, [texteExemple], options)
  let remplaces = 0
  const fragmentPour = (taille?: number) => (taille === undefined ? f0 : { ...f0, taille })
  return {
    pol,
    get remplaces() {
      return remplaces
    },
    largeurTexte(texte, taille) {
      const { texte: t, f } = office.assainirPour(pol, fragmentPour(taille), texte)
      return office.largeurTexte(pol, f, t)
    },
    dessinerTexte(page, rgbFn, texte, x, y, opts) {
      const { texte: t, f, remplaces: r } = office.assainirPour(pol, fragmentPour(opts?.taille), texte)
      remplaces += r
      office.dessinerTexte(page, pol, rgbFn, f, t, x, y, opts)
    },
  }
}

/**
 * Une police pour tout un formulaire (FillForm, CreerFormulaire) : pdf-lib
 * n'accepte qu'une police par apparence de champ (voir `policeUniquePour`
 * d'officeToPdf.ts). `policeAlternative` reste `null` quand Helvetica suffit
 * déjà à tous les `textes` : c'est alors le chemin historique, inchangé.
 */
export interface MoteurFormulaire {
  policeAlternative: PDFFont | null
  assainir(texte: string): { texte: string; remplaces: number }
}

/**
 * À n'appeler qu'une fois par écriture/remplissage de formulaire, avec tous
 * les textes saisis par l'utilisateur qui seront dessinés (valeurs par
 * défaut, options de listes, libellé de bouton…). Charge officeToPdf.ts
 * dynamiquement seulement si l'un d'eux dépasse WinAnsi.
 */
export async function preparerPoliceFormulaire(
  doc: PDFDocument,
  textes: string[],
  options: OptionsPolicesTelechargeables = {},
): Promise<MoteurFormulaire> {
  if (textes.every(estWinAnsi)) return { policeAlternative: null, assainir: (t) => ({ texte: t, remplaces: 0 }) }
  const office = await import('./officeToPdf')
  const res = await office.policeUniquePour(doc, textes, options)
  // Réseau coupé (ou police introuvable) : mieux vaut un « ? » qu'un document perdu.
  if (!res) return { policeAlternative: null, assainir: repliWinAnsi }
  const { police, couvre } = res
  return {
    policeAlternative: police,
    assainir(texte) {
      let out = ''
      let remplaces = 0
      for (const ch of texte) {
        const code = ch.codePointAt(0) ?? 0
        if (code === 0x0a || couvre(code)) {
          out += ch
          continue
        }
        remplaces++
        out += '?'
      }
      return { texte: out, remplaces }
    },
  }
}

/** Phrase (six langues) pour `MoteurMultiScript.remplaces`/`MoteurFormulaire.assainir` > 0 : reprend l'avertissement d'officeToPdf.ts. */
export async function messageCaracteresRemplaces(lang: Lang): Promise<string> {
  const { messageAvertissement } = await import('./officeToPdf')
  return messageAvertissement('caracteres-remplaces', lang)
}
