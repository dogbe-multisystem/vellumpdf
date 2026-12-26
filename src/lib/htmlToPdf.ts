/**
 * HTML → PDF.
 *
 * Choix assumé : pas de `DOMParser`. Comme pour `analyserXml` dans
 * officeToPdf.ts (voir son en-tête), un analyseur maison — ici tolérant au
 * HTML réel plutôt que strict comme le XML — permet à ce module de tourner
 * identiquement, et donc d'être vérifié, dans le navigateur et en Node. Le
 * résultat est le même arbre `NoeudXml` que `analyserXml` : les éléments
 * vides (`br`, `img`, `hr`…) se ferment tout seuls, les attributs peuvent
 * être sans guillemets, et une balise de fermeture oubliée (`<li>` sans
 * `</li>` avant le suivant) est récupérée au lieu de corrompre l'arbre.
 *
 * Le rendu réutilise le moteur de mise en page d'officeToPdf.ts, exactement
 * comme markdownToPdf.ts : titres → signets, tableaux, liens cliquables.
 * Aucune feuille de style n'est appliquée (ni externe, ni `<style>`), aucun
 * script n'est exécuté ; seul un style en ligne minimal est repris
 * (alignement, gras, italique, couleur). Aucune image distante n'est
 * téléchargée.
 */
import type { PDFDocument, PDFImage } from 'pdf-lib'
import {
  BLEU_LIEN,
  GRIS_GRILLE,
  A4_H,
  A4_L,
  assainirTexte,
  dessinerTexte,
  garderEcritures,
  att,
  decoderEntites,
  enf,
  fragmentDefaut,
  largeurTexte,
  largeurUtile,
  morceauTexte,
  necessiteNoto,
  notoDisponiblePour,
  nouvellePage,
  pageVide,
  paragrapheVide,
  prem,
  rendreParagraphe,
  rendreTableau,
  tous,
  typeImage,
} from './officeToPdf'
import type {
  Alignement,
  Cadre,
  CelluleDocx,
  Collecte,
  Contexte,
  Couleur,
  Fragment,
  MiseEnPageTexte,
  Morceau,
  NoeudXml,
  Paragraphe,
  Polices,
  RgbFn,
} from './officeToPdf'

/** Identique à `ArgsTexte` de markdownToPdf.ts (voir le rapport du lot). */
export interface ArgsTexte {
  doc: PDFDocument
  pol: Polices
  rgb: RgbFn
  avert: Set<string>
  collecte: Collecte
  miseEnPage: MiseEnPageTexte
  ressources?: Map<string, Uint8Array>
  onProgress?: (fraction: number, label?: string) => void
}

export interface OptionsHtml {
  /**
   * Faux pour un chapitre d'EPUB : le `<title>` de chaque fichier XHTML ne
   * doit pas écraser le titre du document, déjà posé depuis l'OPF.
   */
  definirTitre?: boolean
}

/* ------------------------------------------------------------------ */
/* Page (mêmes formats que markdownToPdf.ts, dupliqués à dessein)       */
/* ------------------------------------------------------------------ */

const FORMATS: Record<MiseEnPageTexte['format'], [number, number]> = {
  a4: [A4_L, A4_H],
  letter: [612, 792],
  a5: [419.53, 595.28],
}
const MARGES: Record<MiseEnPageTexte['marges'], number> = {
  etroites: 36,
  normales: 56.7,
  larges: 72,
}

function cadreDe(m: MiseEnPageTexte): Cadre {
  let [largeur, hauteur] = FORMATS[m.format] ?? FORMATS.a4
  if (m.orientation === 'paysage') [largeur, hauteur] = [hauteur, largeur]
  const marge = MARGES[m.marges] ?? MARGES.normales
  return { largeur, hauteur, margeG: marge, margeD: marge, margeH: marge, margeB: m.numeros ? Math.max(marge, 44) : marge }
}

/* ------------------------------------------------------------------ */
/* Analyseur HTML tolérant → NoeudXml                                   */
/* ------------------------------------------------------------------ */

const VIDE = new Set([
  'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'param', 'source', 'track', 'wbr',
])

/** Éléments qui, ouverts de nouveau, ferment implicitement le même élément resté ouvert. */
const FERME_IMPLICITEMENT = new Set(['p', 'li', 'tr', 'td', 'th', 'dt', 'dd', 'option'])

/** Fin de la balise ouverte en `debut`, en ignorant les « > » entre guillemets. */
function finBaliseHtml(src: string, debut: number): number {
  let quote = ''
  for (let i = debut + 1; i < src.length; i++) {
    const c = src[i]
    if (quote) {
      if (c === quote) quote = ''
      continue
    }
    if (c === '"' || c === "'") quote = c
    else if (c === '>') return i
  }
  return -1
}

const RE_ATTR_HTML = /([^\s/"'<>=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g

function analyserAttributsHtml(s: string): Record<string, string> {
  const attrs: Record<string, string> = {}
  RE_ATTR_HTML.lastIndex = 0
  let m: RegExpExecArray | null
  while ((m = RE_ATTR_HTML.exec(s)) !== null) {
    const nom = m[1].toLowerCase()
    if (!nom) continue
    attrs[nom] = decoderEntites(m[2] ?? m[3] ?? m[4] ?? '')
  }
  return attrs
}

/**
 * Analyse un fragment ou document HTML en arbre `NoeudXml`, tolérant : les
 * noms de balises sont ramenés en minuscules (le HTML est insensible à la
 * casse, contrairement à l'OOXML/ODF que lit `analyserXml`), le contenu de
 * `<script>`/`<style>` est pris tel quel (jamais interprété comme balisage).
 */
export function analyserHtml(source: string): NoeudXml {
  const racine: NoeudXml = { nom: '#document', attrs: {}, enfants: [], texte: '' }
  const pile: NoeudXml[] = [racine]
  const n = source.length
  let i = 0
  const sommet = () => pile[pile.length - 1]

  const ajouterTexte = (brut: string) => {
    if (!brut) return
    const texte = decoderEntites(brut)
    const courant = sommet()
    courant.texte += texte
    courant.enfants.push({ nom: '#text', attrs: {}, enfants: [], texte })
  }

  while (i < n) {
    const lt = source.indexOf('<', i)
    if (lt < 0) {
      ajouterTexte(source.slice(i))
      break
    }
    if (lt > i) ajouterTexte(source.slice(i, lt))

    if (source.startsWith('<!--', lt)) {
      const fin = source.indexOf('-->', lt)
      i = fin < 0 ? n : fin + 3
      continue
    }
    if (source.startsWith('<!', lt) || source.startsWith('<?', lt)) {
      const fin = source.indexOf('>', lt)
      i = fin < 0 ? n : fin + 1
      continue
    }

    if (source[lt + 1] === '/') {
      const fin = source.indexOf('>', lt)
      const nomFerme = source.slice(lt + 2, fin < 0 ? n : fin).trim().toLowerCase()
      i = fin < 0 ? n : fin + 1
      let k = pile.length - 1
      while (k > 0 && pile[k].nom !== nomFerme) k--
      if (k > 0) pile.length = k
      continue
    }

    const fin = finBaliseHtml(source, lt)
    if (fin < 0) {
      // Balise jamais refermée jusqu'à la fin du fichier : le reste est du texte.
      ajouterTexte(source.slice(lt))
      break
    }
    const corps = source.slice(lt + 1, fin)
    i = fin + 1
    const autoFermante = /\/\s*$/.test(corps)
    const corpsPropre = autoFermante ? corps.replace(/\/\s*$/, '') : corps
    const espace = corpsPropre.search(/\s/)
    const nom = (espace < 0 ? corpsPropre : corpsPropre.slice(0, espace)).toLowerCase().trim()
    if (!nom || !/^[a-z][a-z0-9:-]*$/.test(nom)) continue

    const noeud: NoeudXml = { nom, attrs: espace > 0 ? analyserAttributsHtml(corpsPropre.slice(espace)) : {}, enfants: [], texte: '' }

    if (nom === 'script' || nom === 'style') {
      const re = new RegExp(`</${nom}\\s*>`, 'i')
      const reste = source.slice(i)
      const m = re.exec(reste)
      noeud.texte = m ? reste.slice(0, m.index) : reste
      i = m ? i + m.index + m[0].length : n
      sommet().enfants.push(noeud)
      continue
    }

    if (FERME_IMPLICITEMENT.has(nom) && sommet().nom === nom) {
      pile.pop()
    }

    sommet().enfants.push(noeud)
    if (!autoFermante && !VIDE.has(nom)) pile.push(noeud)
  }

  return racine
}

/* ------------------------------------------------------------------ */
/* Style en ligne minimal                                               */
/* ------------------------------------------------------------------ */

const COULEURS_NOMMEES: Record<string, Couleur> = {
  black: { r: 0, g: 0, b: 0 },
  white: { r: 1, g: 1, b: 1 },
  red: { r: 0.8, g: 0.1, b: 0.1 },
  green: { r: 0.1, g: 0.5, b: 0.2 },
  blue: { r: 0.1, g: 0.3, b: 0.8 },
  gray: { r: 0.5, g: 0.5, b: 0.5 },
  grey: { r: 0.5, g: 0.5, b: 0.5 },
  orange: { r: 0.9, g: 0.5, b: 0.1 },
  yellow: { r: 0.85, g: 0.75, b: 0.1 },
  purple: { r: 0.5, g: 0.2, b: 0.6 },
}

function couleurCss(v: string): Couleur | undefined {
  const s = v.trim().toLowerCase()
  const hex = /^#([0-9a-f]{3}|[0-9a-f]{6})$/.exec(s)
  if (hex) {
    const h = hex[1]
    const [r, g, b] =
      h.length === 3
        ? [h[0] + h[0], h[1] + h[1], h[2] + h[2]]
        : [h.slice(0, 2), h.slice(2, 4), h.slice(4, 6)]
    return { r: Number.parseInt(r, 16) / 255, g: Number.parseInt(g, 16) / 255, b: Number.parseInt(b, 16) / 255 }
  }
  const rgbFn = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/.exec(s)
  if (rgbFn) {
    return { r: Number(rgbFn[1]) / 255, g: Number(rgbFn[2]) / 255, b: Number(rgbFn[3]) / 255 }
  }
  return COULEURS_NOMMEES[s]
}

/** `style="text-align:center;font-weight:bold;color:#c00"` → ajustements du fragment/paragraphe. */
function styleEnLigne(attrs: Record<string, string>): { f?: Partial<Fragment>; alignement?: Alignement } {
  const style = attrs.style
  if (!style) return {}
  const f: Partial<Fragment> = {}
  let alignement: Alignement | undefined
  for (const decl of style.split(';')) {
    const i = decl.indexOf(':')
    if (i < 0) continue
    const prop = decl.slice(0, i).trim().toLowerCase()
    const valeur = decl.slice(i + 1).trim().toLowerCase()
    if (prop === 'text-align') {
      if (valeur === 'center') alignement = 'centre'
      else if (valeur === 'right') alignement = 'droite'
      else if (valeur === 'justify') alignement = 'justifie'
      else if (valeur === 'left') alignement = 'gauche'
    } else if (prop === 'font-weight') {
      const n = Number.parseInt(valeur, 10)
      if (valeur === 'bold' || valeur === 'bolder' || (Number.isFinite(n) && n >= 600)) f.gras = true
    } else if (prop === 'font-style') {
      if (valeur === 'italic' || valeur === 'oblique') f.italique = true
    } else if (prop === 'color') {
      const c = couleurCss(valeur)
      if (c) f.couleur = c
    }
  }
  return { f, alignement }
}

/* ------------------------------------------------------------------ */
/* Images (data: URI, ressources déposées avec le fichier)              */
/* ------------------------------------------------------------------ */

function base64VersOctets(b64: string): Uint8Array {
  const bin = atob(b64.replace(/\s+/g, ''))
  const o = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) o[i] = bin.charCodeAt(i)
  return o
}

function mimeDeNom(nom: string): string {
  const ext = nom.toLowerCase().split('.').pop() ?? ''
  return (
    { gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif' }[ext] ??
    'application/octet-stream'
  )
}

/** GIF, WEBP, SVG, BMP : redessinés dans un canevas puis réencodés en PNG (navigateur seulement). */
async function versPng(octets: Uint8Array, mime: string): Promise<Uint8Array | null> {
  if (typeof document === 'undefined') return null
  const blob = new Blob([octets.slice()], { type: mime })
  const url = URL.createObjectURL(blob)
  try {
    const img = new Image()
    img.decoding = 'async'
    img.src = url
    await img.decode()
    const l = img.naturalWidth || 800
    const h = img.naturalHeight || 600
    const canvas = document.createElement('canvas')
    canvas.width = Math.min(4000, l)
    canvas.height = Math.round((canvas.width / l) * h)
    const c2d = canvas.getContext('2d')
    if (!c2d) return null
    c2d.drawImage(img, 0, 0, canvas.width, canvas.height)
    const png = await new Promise<Blob | null>((ok) => canvas.toBlob(ok, 'image/png'))
    return png ? new Uint8Array(await png.arrayBuffer()) : null
  } catch {
    return null
  } finally {
    URL.revokeObjectURL(url)
  }
}

interface EtatHtml {
  ctx: Contexte
  args: ArgsTexte
  corps: number
  cacheImg: Map<string, PDFImage | null>
  absentes: Set<string>
  /** Sens d'écriture hérité (`dir="rtl"` sur un ancêtre : html, body, div…). */
  dir?: 'ltr' | 'rtl'
}

/** Attribut `dir` d'un élément, s'il est valable. */
function sensDe(attrs: Record<string, string>): 'ltr' | 'rtl' | undefined {
  const d = attrs.dir?.trim().toLowerCase()
  return d === 'rtl' || d === 'ltr' ? d : undefined
}

async function chargerImage(etat: EtatHtml, src: string): Promise<PDFImage | null | 'distante'> {
  const deja = etat.cacheImg.get(src)
  if (deja !== undefined) return deja
  let octets: Uint8Array | null = null
  let mime = 'application/octet-stream'
  const data = /^data:([^;,]+)(;base64)?,(.*)$/is.exec(src)
  if (data) {
    mime = data[1].toLowerCase()
    try {
      octets = data[2] ? base64VersOctets(data[3]) : new TextEncoder().encode(decodeURIComponent(data[3]))
    } catch {
      octets = null
    }
  } else if (/^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('//')) {
    return 'distante'
  } else {
    let chemin = src.split(/[?#]/)[0]
    try {
      chemin = decodeURIComponent(chemin)
    } catch {
      // Chemin déjà lisible.
    }
    const nom = chemin.split('/').pop()?.toLowerCase() ?? ''
    octets = etat.args.ressources?.get(chemin.toLowerCase().replace(/^\.\//, '')) ?? etat.args.ressources?.get(nom) ?? null
    mime = mimeDeNom(nom)
    if (!octets) {
      etat.absentes.add(nom || src)
      etat.cacheImg.set(src, null)
      return null
    }
  }
  let resultat: PDFImage | null = null
  if (octets) {
    let type = typeImage(octets)
    if (!type) {
      const png = await versPng(octets, mime)
      if (png) {
        octets = png
        type = 'png'
      }
    }
    try {
      if (type === 'png') resultat = await etat.args.doc.embedPng(octets)
      else if (type === 'jpg') resultat = await etat.args.doc.embedJpg(octets)
      else etat.args.avert.add(`image-ignoree:${(mime.split('/')[1] ?? '?').toUpperCase()}`)
    } catch {
      etat.args.avert.add('image-ignoree:?')
    }
  }
  etat.cacheImg.set(src, resultat)
  return resultat
}

/* ------------------------------------------------------------------ */
/* Préformaté (<pre>)                                                   */
/* ------------------------------------------------------------------ */

const FOND_CODE: Couleur = { r: 0.955, g: 0.953, b: 0.945 }

/** Comme dans markdownToPdf.ts : dessiné ligne à ligne pour garder les espaces intacts. */
function rendrePreformate(ctx: Contexte, texte: string, f: Fragment, fond?: Couleur): void {
  // Même règle que markdownToPdf.ts : un bloc préformaté n'a qu'une police,
  // Noto s'il contient un caractère hors WinAnsi qu'elle couvre.
  const notoOk = necessiteNoto(texte) && notoDisponiblePour(ctx.pol, f.famille ?? 'sans', f.gras, f.italique)
  if (notoOk) f = { ...f, secoursNoto: true }
  const pad = fond ? 6 : 0
  const x = ctx.cadre.margeG
  const largeur = largeurUtile(ctx.cadre)
  const max = largeur - pad * 2
  const hLigne = f.taille * 1.3
  const mesure = (s: string) => largeurTexte(ctx.pol, f, s)

  const lignes: string[] = []
  for (const brute of texte.replace(/\r\n?/g, '\n').split('\n')) {
    const ligne = assainirTexte(brute.replace(/\t/g, '    '), notoOk, garderEcritures(ctx.pol)).texte
    if (mesure(ligne) <= max) {
      lignes.push(ligne)
      continue
    }
    let reste = ligne
    while (reste.length > 0 && mesure(reste) > max) {
      let coupe = 1
      while (coupe < reste.length && mesure(reste.slice(0, coupe + 1)) <= max) coupe++
      const blanc = reste.lastIndexOf(' ', coupe)
      if (blanc > coupe * 0.5) coupe = blanc + 1
      lignes.push(reste.slice(0, coupe).trimEnd())
      reste = reste.slice(coupe)
    }
    if (reste.length > 0) lignes.push(reste)
  }
  while (lignes.length > 0 && lignes.at(-1) === '') lignes.pop()

  let i = 0
  ctx.y -= pad
  while (i < lignes.length) {
    if (ctx.y - hLigne < ctx.cadre.margeB) {
      nouvellePage(ctx)
      ctx.y -= pad
    }
    let n = 0
    while (i + n < lignes.length && ctx.y - (n + 1) * hLigne - pad >= ctx.cadre.margeB) n++
    if (n === 0) n = 1
    if (fond) {
      ctx.page.drawRectangle({
        x,
        y: ctx.y - n * hLigne - pad,
        width: largeur,
        height: n * hLigne + pad * 2,
        color: ctx.rgb(fond.r, fond.g, fond.b),
      })
    }
    for (let k = 0; k < n; k++) {
      ctx.y -= hLigne
      const t = lignes[i + k]
      if (t) dessinerTexte(ctx.page, ctx.pol, ctx.rgb, f, t, x + pad, ctx.y + f.taille * 0.28)
    }
    i += n
    ctx.y -= pad
    if (i < lignes.length) {
      nouvellePage(ctx)
      ctx.y -= pad
    }
  }
}

/* ------------------------------------------------------------------ */
/* Contenu en ligne                                                     */
/* ------------------------------------------------------------------ */

const COULEUR_CODE: Couleur = { r: 0.45, g: 0.12, b: 0.2 }

interface Imbrication {
  retrait: number
  citation: boolean
}

function fragmentBase(etat: EtatHtml): Fragment {
  return { ...fragmentDefaut(etat.corps), famille: etat.args.miseEnPage.police }
}

async function enLigne(etat: EtatHtml, noeuds: NoeudXml[], f: Fragment, sortie: Morceau[]): Promise<void> {
  for (const noeud of noeuds) {
    if (noeud.nom === '#text') {
      const texte = noeud.texte.replace(/[ \t\n\r]+/g, ' ')
      if (texte) sortie.push(morceauTexte(etat.args.pol, f, texte))
      continue
    }
    const { f: ajustFrag } = styleEnLigne(noeud.attrs)
    let fEnfant: Fragment = ajustFrag ? { ...f, ...ajustFrag } : f

    switch (noeud.nom) {
      case 'br':
        sortie.push({ k: 'br' })
        continue
      case 'strong':
      case 'b':
        fEnfant = { ...fEnfant, gras: true }
        break
      case 'em':
      case 'i':
        fEnfant = { ...fEnfant, italique: true }
        break
      case 'u':
        fEnfant = { ...fEnfant, souligne: true }
        break
      case 's':
      case 'del':
      case 'strike':
        fEnfant = { ...fEnfant, barre: true }
        break
      case 'code':
        fEnfant = { ...fEnfant, famille: 'mono', taille: fEnfant.taille * 0.92, couleur: fEnfant.lien ? fEnfant.couleur : COULEUR_CODE }
        break
      case 'a': {
        const href = noeud.attrs.href
        const cliquable = !!href && /^(https?:|mailto:)/i.test(href)
        fEnfant = { ...fEnfant, couleur: BLEU_LIEN, souligne: true, ...(cliquable ? { lien: href } : {}) }
        break
      }
      case 'img': {
        const src = noeud.attrs.src
        if (!src) continue
        const res = await chargerImage(etat, src)
        if (res && res !== 'distante') {
          sortie.push({ k: 'img', image: res, largeur: res.width * 0.75, hauteur: res.height * 0.75 })
        } else {
          if (res === 'distante') etat.args.avert.add('md.images-distantes')
          const alt = (noeud.attrs.alt ?? '').trim()
          sortie.push(morceauTexte(etat.args.pol, { ...fEnfant, italique: true }, alt ? `[${alt}]` : '[image]'))
        }
        continue
      }
      case 'script':
      case 'style':
        continue
      default:
        break
    }
    await enLigne(etat, noeud.enfants, fEnfant, sortie)
  }
}

/* ------------------------------------------------------------------ */
/* Blocs                                                                */
/* ------------------------------------------------------------------ */

const ECHELLE_TITRES = [2, 1.55, 1.27, 1.1, 1, 0.95]

function filet(ctx: Contexte, epaisseur = 0.6, couleur: Couleur = GRIS_GRILLE): void {
  ctx.page.drawLine({
    start: { x: ctx.cadre.margeG, y: ctx.y },
    end: { x: ctx.cadre.largeur - ctx.cadre.margeD, y: ctx.y },
    thickness: epaisseur,
    color: ctx.rgb(couleur.r, couleur.g, couleur.b),
  })
}

async function paragrapheDe(etat: EtatHtml, noeud: NoeudXml, imb: Imbrication, reglage?: (p: Paragraphe) => void): Promise<Paragraphe> {
  const p = paragrapheVide()
  const f = fragmentBase(etat)
  if (imb.citation) f.couleur = { r: 0.35, g: 0.35, b: 0.37 }
  await enLigne(etat, noeud.enfants, f, p.morceaux)
  p.retrait = imb.retrait
  p.interligne = 1.35
  p.espaceApres = etat.corps * 0.7
  if (imb.citation) p.filet = { r: 0.8, g: 0.8, b: 0.8 }
  const { alignement } = styleEnLigne(noeud.attrs)
  if (alignement) p.alignement = alignement
  const sens = sensDe(noeud.attrs) ?? etat.dir
  if (sens) p.direction = sens
  reglage?.(p)
  if (p.morceaux.length === 0) p.morceaux.push({ k: 'txt', f, texte: '' })
  return p
}

/** Extrait tous les `<tr>` d'un tableau, en notant ceux issus d'un `<thead>`. */
function ramasserLignes(noeud: NoeudXml, dansThead: boolean, acc: { tr: NoeudXml; entete: boolean }[]): void {
  for (const e of noeud.enfants) {
    if (e.nom === 'tr') acc.push({ tr: e, entete: dansThead })
    else if (e.nom === 'thead') ramasserLignes(e, true, acc)
    else if (e.nom === 'tbody' || e.nom === 'tfoot') ramasserLignes(e, dansThead, acc)
  }
}

async function tableauDe(etat: EtatHtml, table: NoeudXml): Promise<void> {
  // `dir="rtl"` sur le tableau ou hérité : colonnes de droite à gauche.
  const sensTableau = sensDe(table.attrs) ?? etat.dir
  const lignesBrutes: { tr: NoeudXml; entete: boolean }[] = []
  ramasserLignes(table, false, lignesBrutes)
  if (lignesBrutes.length === 0) return

  const lignes: CelluleDocx[][] = []
  let nbColonnes = 1
  for (const { tr, entete } of lignesBrutes) {
    const cellules: CelluleDocx[] = []
    let compte = 0
    for (const cel of tr.enfants) {
      if (cel.nom !== 'td' && cel.nom !== 'th') continue
      const enTete = entete || cel.nom === 'th'
      const p = paragrapheVide()
      const f = { ...fragmentBase(etat), taille: etat.corps * 0.92, gras: enTete }
      await enLigne(etat, cel.enfants, f, p.morceaux)
      p.interligne = 1.25
      p.espaceApres = 0
      const { alignement } = styleEnLigne(cel.attrs)
      p.alignement = alignement ?? 'gauche'
      const sens = sensDe(cel.attrs) ?? sensDe(tr.attrs) ?? sensTableau
      if (sens) p.direction = sens
      if (p.morceaux.length === 0) p.morceaux.push({ k: 'txt', f, texte: '' })
      const span = Math.max(1, Number.parseInt(cel.attrs.colspan ?? '1', 10) || 1)
      cellules.push({ paragraphes: [p], span, ...(enTete ? { fond: { r: 0.94, g: 0.94, b: 0.93 } } : {}) })
      compte += span
    }
    if (cellules.length > 0) {
      lignes.push(cellules)
      nbColonnes = Math.max(nbColonnes, compte)
    }
  }
  // Largeur des colonnes : pas d'indice fiable en HTML (contrairement au
  // texte des cellules en Markdown) une fois le colspan pris en compte —
  // colonnes de poids égal, mise à l'échelle par `rendreTableau`.
  const colonnes = Array.from({ length: nbColonnes }, () => 1)
  rendreTableau(etat.ctx, { colonnes, lignes, partPage: 1, ...(sensTableau === 'rtl' ? { rtl: true } : {}) })
  etat.ctx.y -= etat.corps * 0.4
}

async function listeDe(etat: EtatHtml, liste: NoeudXml, imb: Imbrication): Promise<void> {
  const ordonnee = liste.nom === 'ol'
  const debut = Number.parseInt(liste.attrs.start ?? '1', 10) || 1
  const niveau = Math.round(imb.retrait / 18)
  const retrait = imb.retrait + (ordonnee ? 22 : 16)
  let compteur = debut
  for (const item of enf(liste, 'li')) {
    const f = fragmentBase(etat)
    if (imb.citation) f.couleur = { r: 0.35, g: 0.35, b: 0.37 }
    const marqueur = ordonnee ? { texte: `${compteur}.`, f } : { texte: niveau % 2 === 0 ? '•' : '–', f }
    compteur++
    // Contenu direct de l'item (texte + inline), les sous-listes viennent après.
    const enfantsDirects = item.enfants.filter((n) => n.nom !== 'ul' && n.nom !== 'ol')
    const sousListes = item.enfants.filter((n) => n.nom === 'ul' || n.nom === 'ol')
    const p = paragrapheVide()
    await enLigne(etat, enfantsDirects, f, p.morceaux)
    p.retrait = retrait
    p.interligne = 1.35
    p.espaceApres = etat.corps * 0.3
    p.marqueur = marqueur
    if (p.morceaux.length === 0) p.morceaux.push({ k: 'txt', f, texte: '' })
    rendreParagraphe(etat.ctx, p)
    for (const sl of sousListes) await listeDe(etat, sl, { retrait, citation: imb.citation })
  }
  if (imb.retrait === 0) etat.ctx.y -= etat.corps * 0.3
}

async function blocs(etat: EtatHtml, noeuds: NoeudXml[], imb: Imbrication): Promise<void> {
  const { ctx } = etat
  for (const noeud of noeuds) {
    if (noeud.nom === '#text') {
      const texte = noeud.texte.trim()
      if (!texte) continue
      const p = paragrapheVide()
      const f = fragmentBase(etat)
      if (imb.citation) f.couleur = { r: 0.35, g: 0.35, b: 0.37 }
      p.morceaux.push(morceauTexte(etat.args.pol, f, texte))
      p.retrait = imb.retrait
      p.espaceApres = etat.corps * 0.7
      if (imb.citation) p.filet = { r: 0.8, g: 0.8, b: 0.8 }
      rendreParagraphe(ctx, p)
      continue
    }
    // `dir` d'un conteneur : hérité par ses paragraphes et tableaux, rendu au parent ensuite.
    const sensParent = etat.dir
    const sens = sensDe(noeud.attrs)
    if (sens) etat.dir = sens
    try {
    switch (noeud.nom) {
      case 'head':
      case 'script':
      case 'style':
        continue
      case 'h1':
      case 'h2':
      case 'h3':
      case 'h4':
      case 'h5':
      case 'h6': {
        const n = Number.parseInt(noeud.nom.slice(1), 10)
        const p = await paragrapheDe(etat, noeud, imb, (para) => {
          para.titre = n
          para.espaceAvant = pageVide(ctx) ? 0 : etat.corps * (n <= 2 ? 1.4 : 1)
          para.espaceApres = n <= 2 ? 4 : etat.corps * 0.4
          para.interligne = 1.2
        })
        for (const m of p.morceaux) {
          if (m.k === 'txt') m.f = { ...m.f, taille: etat.corps * ECHELLE_TITRES[n - 1], gras: m.f.famille === 'mono' ? m.f.gras : true }
        }
        rendreParagraphe(ctx, p)
        if (n <= 2 && imb.retrait === 0) {
          ctx.y -= 2
          filet(ctx, n === 1 ? 0.9 : 0.5)
          ctx.y -= etat.corps * 0.6
        }
        break
      }
      case 'p':
        rendreParagraphe(ctx, await paragrapheDe(etat, noeud, imb))
        break
      case 'pre': {
        const codeNoeud = prem(noeud, 'code') ?? noeud
        const f: Fragment = { ...fragmentDefaut(etat.corps * 0.86), famille: 'mono' }
        ctx.y -= 2
        rendrePreformate(ctx, texteBrut(codeNoeud), f, FOND_CODE)
        ctx.y -= etat.corps * 0.8
        break
      }
      case 'blockquote':
        await blocs(etat, noeud.enfants, { retrait: imb.retrait + 16, citation: true })
        break
      case 'hr':
        ctx.y -= etat.corps * 0.5
        if (ctx.y < ctx.cadre.margeB) nouvellePage(ctx)
        else filet(ctx, 0.8)
        ctx.y -= etat.corps * 0.9
        break
      case 'ul':
      case 'ol':
        await listeDe(etat, noeud, imb)
        break
      case 'table':
        await tableauDe(etat, noeud)
        break
      case 'img': {
        // Image en position de bloc (hors paragraphe) : un paragraphe dédié.
        const p = paragrapheVide()
        await enLigne(etat, [noeud], fragmentBase(etat), p.morceaux)
        p.retrait = imb.retrait
        p.espaceApres = etat.corps * 0.5
        if (p.morceaux.length === 0) continue
        rendreParagraphe(ctx, p)
        break
      }
      case 'br':
        continue
      default:
        // Conteneur générique non reconnu (div, section, article, span en
        // position de bloc, en-tête/pied de page de mise en page…) : ses
        // enfants continuent le même flux, plutôt que de disparaître.
        await blocs(etat, noeud.enfants, imb)
    }
    } finally {
      etat.dir = sensParent
    }
  }
}

/** Texte visible d'un nœud, balises ignorées (pour `<pre>`). */
function texteBrut(n: NoeudXml): string {
  let out = ''
  for (const e of n.enfants) {
    if (e.nom === '#text') out += e.texte
    else if (e.nom === 'br') out += '\n'
    else out += texteBrut(e)
  }
  return out || n.texte
}

/* ------------------------------------------------------------------ */
/* Point d'entrée                                                       */
/* ------------------------------------------------------------------ */

export async function convertirHtml(source: string, args: ArgsTexte, options?: OptionsHtml): Promise<void> {
  const cadre = cadreDe(args.miseEnPage)
  const ctx: Contexte = {
    doc: args.doc,
    pol: args.pol,
    cadre,
    page: args.doc.addPage([cadre.largeur, cadre.hauteur]),
    y: cadre.hauteur - cadre.margeH,
    rgb: args.rgb,
    titres: args.collecte.titres,
    liens: args.collecte.liens,
  }
  const etat: EtatHtml = { ctx, args, corps: args.miseEnPage.taille, cacheImg: new Map(), absentes: new Set() }
  args.onProgress?.(0.3, 'rendu')

  const racine = analyserHtml(source)
  const head = prem(racine, 'html', 'head') ?? prem(racine, 'head')
  const body = prem(racine, 'html', 'body') ?? prem(racine, 'body') ?? racine

  if (options?.definirTitre !== false) {
    const titre = (prem(head ?? racine, 'title')?.texte ?? '').trim()
    if (titre) args.doc.setTitle(titre)
  }
  const feuillesLiees = tous(racine, 'link').some((l) => (att(l, 'rel') ?? '').toLowerCase() === 'stylesheet')
  if (tous(racine, 'style').length > 0 || feuillesLiees) args.avert.add('html.css-ignoree')

  // `dir="rtl"` sur <html> ou <body> : hérité par tout le document.
  etat.dir = sensDe(body.attrs) ?? sensDe(prem(racine, 'html')?.attrs ?? {})
  await blocs(etat, body.enfants, { retrait: 0, citation: false })

  if (etat.absentes.size > 0) args.avert.add(`md.images-absentes:${[...etat.absentes].slice(0, 6).join(', ')}`)
}
