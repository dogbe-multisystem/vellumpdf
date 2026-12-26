/**
 * OpenDocument → PDF : texte (.odt), classeur (.ods), présentation (.odp).
 *
 * Format natif de LibreOffice, OpenOffice et Collabora, que Word, Google Docs
 * et de nombreuses administrations savent aussi écrire. Même principe que pour
 * Word (lib/officeToPdf.ts) : l'archive ZIP est ouverte, sa structure XML
 * relue — paragraphes, styles, listes, tableaux, cadres — et recomposée avec
 * pdf-lib. Le PDF contient du vrai texte, sélectionnable et cherchable ; ce
 * n'est jamais une image des pages. Le moteur de mise en page (paragraphes,
 * tableaux, pagination, feuilles de calcul) est partagé avec Word, Excel et
 * PowerPoint.
 *
 * Ce que Word ne permet pas encore et qu'OpenDocument rend simple : les
 * en-têtes et pieds de page (numéro de page compris) sont repris, et les
 * notes de bas de page sont regroupées à la fin du document au lieu d'être
 * perdues.
 */
import type { default as JSZipType } from 'jszip'
import type { PDFDocument, PDFImage, PDFPage } from 'pdf-lib'
import {
  A4_H,
  A4_L,
  BLEU_LIEN,
  TAILLES_TITRE,
  analyserXml,
  assainirTexte,
  att,
  cadreA4,
  couleurHex,
  embarquerImage,
  enf,
  erreur,
  existe,
  familleDePolice,
  formaterCompteur,
  fragmentDefaut,
  garderEcritures,
  largeurUtile,
  lireTexte,
  marqueurTexte,
  mesurerParagraphes,
  morceauTexte,
  nombre,
  notoDisponiblePour,
  paragrapheVide,
  prem,
  rendreFeuille,
  rendreParagraphe,
  rendreTableau,
  tous,
} from './officeToPdf'
import type {
  Alignement,
  Cadre,
  CelluleDocx,
  CelluleXlsx,
  Collecte,
  Contexte,
  Couleur,
  Famille,
  Fragment,
  Morceau,
  NoeudXml,
  Paragraphe,
  Polices,
  RgbFn,
  TableauDocx,
} from './officeToPdf'

export interface ArgsOdf {
  doc: PDFDocument
  pol: Polices
  rgb: RgbFn
  avert: Set<string>
  collecte: Collecte
  onProgress?: (fraction: number, label?: string) => void
}

/* ------------------------------------------------------------------ */
/* Unités et attributs                                                  */
/* ------------------------------------------------------------------ */

const PAR_UNITE: Record<string, number> = {
  pt: 1,
  cm: 72 / 2.54,
  mm: 72 / 25.4,
  in: 72,
  inch: 72,
  pc: 12,
  px: 0.75,
}

/** « 2.5cm », « 12pt », « 0.5in » → points ; `undefined` si illisible. */
function longueur(v: string | undefined): number | undefined {
  if (!v) return undefined
  const m = /^\s*(-?\d*\.?\d+(?:e[-+]?\d+)?)\s*([a-z]*)\s*$/i.exec(v)
  if (!m) return undefined
  const n = Number.parseFloat(m[1])
  const facteur = PAR_UNITE[(m[2] || 'pt').toLowerCase()]
  return Number.isFinite(n) && facteur !== undefined ? n * facteur : undefined
}

/**
 * Attribut par son nom QUALIFIÉ (« presentation:style-name »). L'analyseur
 * aplatit les préfixes : sur un même élément, `draw:style-name` et
 * `presentation:style-name` se disputeraient le nom court. En mode texte
 * mixte, il garde aussi le nom complet ; on s'y réfère d'abord.
 */
function aq(n: NoeudXml | null | undefined, qualifie: string): string | undefined {
  if (!n) return undefined
  return n.attrs[qualifie] ?? n.attrs[qualifie.slice(qualifie.indexOf(':') + 1)]
}

/* ------------------------------------------------------------------ */
/* Styles                                                               */
/* ------------------------------------------------------------------ */

interface StyleOdf {
  parent?: string
  // Texte
  taille?: number
  /** Corps relatif au parent (« 130% »), quand aucun corps absolu n'est connu. */
  tailleRel?: number
  /** Vrai si un style propre (pas le style par défaut) fixe le corps. */
  tailleVue?: boolean
  gras?: boolean
  italique?: boolean
  souligne?: boolean
  barre?: boolean
  couleur?: Couleur
  police?: Famille
  /** Exposant ou indice : le texte est rendu plus petit. */
  decale?: boolean
  // Paragraphe
  alignement?: Alignement
  margeG?: number
  avant?: number
  apres?: number
  retraitPremiere?: number
  sautPage?: boolean
  interligne?: number
  listStyle?: string
  niveauTitre?: number
  pageMaitre?: string
  // Tableaux
  largeurColonne?: number
  largeurTableau?: number
  largeurRelTableau?: number
  fond?: Couleur
  masque?: boolean
  /**
   * Sens d'écriture (style:writing-mode) : rl-tb = de droite à gauche. Sur
   * un style de tableau, colonnes inversées ; sur un style de paragraphe,
   * sens imposé au paragraphe (chiffres seuls alignés à droite).
   */
  rtl?: boolean
}

function lireProprietesTexte(tp: NoeudXml, s: StyleOdf, polices: Map<string, Famille>): void {
  const graisse = att(tp, 'font-weight')
  if (graisse) s.gras = graisse === 'bold' || Number.parseInt(graisse, 10) >= 600
  const style = att(tp, 'font-style')
  if (style) s.italique = style === 'italic' || style === 'oblique'
  const soul = att(tp, 'text-underline-style')
  if (soul) s.souligne = soul !== 'none'
  const barre = att(tp, 'text-line-through-style')
  if (barre) s.barre = barre !== 'none'
  const corps = att(tp, 'font-size')
  if (corps) {
    if (corps.trim().endsWith('%')) s.tailleRel = Number.parseFloat(corps) / 100
    else s.taille = longueur(corps)
  }
  const couleur = couleurHex(att(tp, 'color'))
  if (couleur) s.couleur = couleur
  const nomPolice = att(tp, 'font-name') ?? att(tp, 'font-family')
  if (nomPolice) s.police = polices.get(nomPolice) ?? familleDePolice(nomPolice.replace(/['"]/g, ''))
  const position = att(tp, 'text-position')
  if (position) {
    const premier = position.trim().split(/\s+/)[0]
    s.decale = premier === 'super' || premier === 'sub' || (premier.endsWith('%') && Number.parseFloat(premier) !== 0)
  }
}

function lireProprietesParagraphe(pp: NoeudXml, s: StyleOdf): void {
  const sens = att(pp, 'writing-mode')
  if (sens === 'rl-tb' || sens === 'rl') s.rtl = true
  else if (sens === 'lr-tb' || sens === 'lr') s.rtl = false
  const align = att(pp, 'text-align')
  if (align) {
    s.alignement =
      align === 'center'
        ? 'centre'
        : align === 'end' || align === 'right'
          ? 'droite'
          : align === 'justify'
            ? 'justifie'
            : 'gauche'
  }
  const g = longueur(att(pp, 'margin-left'))
  if (g !== undefined) s.margeG = g
  const avant = longueur(att(pp, 'margin-top'))
  if (avant !== undefined) s.avant = avant
  const apres = longueur(att(pp, 'margin-bottom'))
  if (apres !== undefined) s.apres = apres
  const retrait = longueur(att(pp, 'text-indent'))
  if (retrait !== undefined) s.retraitPremiere = retrait
  if (att(pp, 'break-before') === 'page') s.sautPage = true
  const interligne = att(pp, 'line-height')
  if (interligne?.trim().endsWith('%')) {
    s.interligne = Math.max(0.9, Math.min(3, (Number.parseFloat(interligne) / 100) * 1.15))
  }
}

function lireStyle(e: NoeudXml, polices: Map<string, Famille>): StyleOdf {
  const s: StyleOdf = { parent: att(e, 'parent-style-name') }
  const liste = att(e, 'list-style-name')
  if (liste) s.listStyle = liste
  const niveau = att(e, 'default-outline-level')
  if (niveau) s.niveauTitre = nombre(niveau, 1)
  const maitre = att(e, 'master-page-name')
  if (maitre) s.pageMaitre = maitre
  for (const enfant of e.enfants) {
    if (enfant.nom === 'text-properties') lireProprietesTexte(enfant, s, polices)
    else if (enfant.nom === 'paragraph-properties') lireProprietesParagraphe(enfant, s)
    else if (enfant.nom === 'table-column-properties') {
      s.largeurColonne = longueur(att(enfant, 'column-width'))
    } else if (enfant.nom === 'table-properties') {
      s.largeurTableau = longueur(att(enfant, 'width'))
      const rel = att(enfant, 'rel-width')
      if (rel) s.largeurRelTableau = Number.parseFloat(rel) / 100
      if (att(enfant, 'display') === 'false') s.masque = true
      const sens = att(enfant, 'writing-mode')
      if (sens === 'rl-tb' || sens === 'rl') s.rtl = true
      else if (sens === 'lr-tb' || sens === 'lr') s.rtl = false
    } else if (enfant.nom === 'table-cell-properties') {
      const fond = att(enfant, 'background-color')
      if (fond && fond !== 'transparent') s.fond = couleurHex(fond)
    } else if (enfant.nom === 'graphic-properties') {
      // Cadres de présentation : rien d'autre à retenir que le texte.
    }
  }
  return s
}

/** Fusionne `s` sur `res` (s l'emporte), corps relatif compris. */
function fusionner(res: StyleOdf, s: StyleOdf, compteCommeVu: boolean): void {
  if (s.taille !== undefined) {
    res.taille = s.taille
    res.tailleRel = undefined
    if (compteCommeVu) res.tailleVue = true
  } else if (s.tailleRel !== undefined) {
    if (res.taille !== undefined) res.taille *= s.tailleRel
    else res.tailleRel = (res.tailleRel ?? 1) * s.tailleRel
    if (compteCommeVu) res.tailleVue = true
  }
  const cles: (keyof StyleOdf)[] = [
    'gras',
    'italique',
    'souligne',
    'barre',
    'couleur',
    'police',
    'decale',
    'alignement',
    'margeG',
    'avant',
    'apres',
    'retraitPremiere',
    'sautPage',
    'interligne',
    'listStyle',
    'niveauTitre',
    'pageMaitre',
    'largeurColonne',
    'largeurTableau',
    'largeurRelTableau',
    'fond',
    'masque',
    'rtl',
  ]
  for (const cle of cles) {
    if (s[cle] !== undefined) (res as Record<string, unknown>)[cle] = s[cle]
  }
}

interface NiveauListe {
  type: 'num' | 'puce' | 'aucun'
  format: string
  prefixe: string
  suffixe: string
  depart: number
  niveauxAffiches: number
  puce: string
  retrait?: number
}

/** Formats de numérotation OpenDocument → noms utilisés par le moteur Word. */
const FORMATS_NUM: Record<string, string> = {
  '1': 'decimal',
  a: 'lowerLetter',
  A: 'upperLetter',
  i: 'lowerRoman',
  I: 'upperRoman',
}

/**
 * Puce imprimable avec les polices standard. LibreOffice pioche volontiers
 * dans OpenSymbol (◦, ▪, ➢, zone privée) : on se replie sur la puce ronde
 * ou le tiret, en alternant selon le niveau.
 */
function puceSure(c: string, niveau: number): string {
  if (/^[!-~¡-ÿ•–—·]$/.test(c)) return c === '·' ? '•' : c
  return niveau % 2 === 0 ? '–' : '•'
}

class StylesOdf {
  private readonly bruts = new Map<string, StyleOdf>()
  private readonly defauts = new Map<string, StyleOdf>()
  private readonly resolus = new Map<string, StyleOdf>()
  readonly listes = new Map<string, NiveauListe[]>()
  readonly polices = new Map<string, Famille>()
  readonly miseEnPage = new Map<string, NoeudXml>()
  readonly pagesMaitres = new Map<string, NoeudXml>()

  lirePolices(decl: NoeudXml | undefined): void {
    for (const ff of enf(decl, 'font-face')) {
      const nom = att(ff, 'name')
      if (!nom) continue
      const generique = att(ff, 'font-family-generic')
      const famille =
        att(ff, 'font-pitch') === 'fixed' || generique === 'modern'
          ? 'mono'
          : generique === 'roman'
            ? 'serif'
            : generique === 'swiss'
              ? 'sans'
              : familleDePolice((att(ff, 'font-family') ?? nom).replace(/['"]/g, ''))
      if (famille) this.polices.set(nom, famille)
    }
  }

  lireConteneur(c: NoeudXml | undefined): void {
    for (const e of c?.enfants ?? []) {
      if (e.nom === 'style') {
        const nom = att(e, 'name')
        const famille = att(e, 'family')
        if (nom && famille) this.bruts.set(`${famille}:${nom}`, lireStyle(e, this.polices))
      } else if (e.nom === 'default-style') {
        const famille = att(e, 'family')
        if (famille) this.defauts.set(famille, lireStyle(e, this.polices))
      } else if (e.nom === 'list-style') {
        this.lireListe(e)
      } else if (e.nom === 'page-layout') {
        const nom = att(e, 'name')
        if (nom) this.miseEnPage.set(nom, e)
      }
    }
  }

  lirePagesMaitres(c: NoeudXml | undefined): void {
    for (const mp of enf(c, 'master-page')) {
      const nom = att(mp, 'name')
      if (nom) this.pagesMaitres.set(nom, mp)
    }
  }

  private lireListe(ls: NoeudXml): void {
    const nom = att(ls, 'name')
    if (!nom) return
    const niveaux: NiveauListe[] = []
    for (const e of ls.enfants) {
      if (!e.nom.startsWith('list-level-style-')) continue
      const niveau = nombre(att(e, 'level'), 1)
      const llp = prem(e, 'list-level-properties')
      const alignement = prem(llp, 'list-level-label-alignment')
      let retrait: number | undefined
      if (alignement) retrait = longueur(att(alignement, 'margin-left'))
      else if (llp) {
        const r = (longueur(att(llp, 'space-before')) ?? 0) + (longueur(att(llp, 'min-label-width')) ?? 0)
        if (r > 0) retrait = r
      }
      const format = att(e, 'num-format') ?? '1'
      niveaux[niveau] = {
        type: e.nom === 'list-level-style-number' ? (format === '' ? 'aucun' : 'num') : 'puce',
        format,
        prefixe: att(e, 'num-prefix') ?? '',
        suffixe: att(e, 'num-suffix') ?? '',
        depart: nombre(att(e, 'start-value'), 1),
        niveauxAffiches: nombre(att(e, 'display-levels'), 1),
        puce: puceSure(att(e, 'bullet-char') ?? '•', niveau),
        retrait,
      }
    }
    this.listes.set(nom, niveaux)
  }

  existe(famille: string, nom: string): boolean {
    return this.bruts.has(`${famille}:${nom}`)
  }

  /**
   * Style résolu : style par défaut de la famille (sauf `sansDefaut`), puis
   * la chaîne des parents, du plus lointain au plus proche.
   */
  resoudre(famille: string, nom: string | undefined, sansDefaut = false): StyleOdf {
    const cle = `${sansDefaut ? '!' : ''}${famille}:${nom ?? ''}`
    const deja = this.resolus.get(cle)
    if (deja) return deja
    const chaine: StyleOdf[] = []
    const vus = new Set<string>()
    let courant = nom
    while (courant && !vus.has(courant)) {
      vus.add(courant)
      const s = this.bruts.get(`${famille}:${courant}`)
      if (!s) break
      chaine.unshift(s)
      courant = s.parent
    }
    const res: StyleOdf = {}
    const defaut = sansDefaut ? undefined : this.defauts.get(famille)
    if (defaut) fusionner(res, defaut, false)
    for (const s of chaine) fusionner(res, s, true)
    this.resolus.set(cle, res)
    return res
  }
}

/** Applique un style de caractères (ou de paragraphe) à un fragment. */
function appliquer(f: Fragment, s: StyleOdf): Fragment {
  const r: Fragment = { ...f }
  if (s.taille !== undefined) r.taille = s.taille
  else if (s.tailleRel !== undefined) r.taille = f.taille * s.tailleRel
  if (s.gras !== undefined) r.gras = s.gras
  if (s.italique !== undefined) r.italique = s.italique
  if (s.souligne !== undefined) r.souligne = s.souligne
  if (s.barre !== undefined) r.barre = s.barre
  if (s.couleur !== undefined) r.couleur = s.couleur
  if (s.police !== undefined) r.famille = s.police
  if (s.decale) r.taille *= 0.75
  return r
}

/* ------------------------------------------------------------------ */
/* Lecture de l'archive                                                 */
/* ------------------------------------------------------------------ */

async function lireXmlMixte(zip: JSZipType, chemin: string): Promise<NoeudXml | null> {
  const t = await lireTexte(zip, chemin)
  return t === null ? null : analyserXml(t, { texteMixte: true })
}

/** Texte brut d'un nœud mixte (cellule de classeur, titre de diapositive). */
function texteBrut(n: NoeudXml): string {
  let out = ''
  for (const e of n.enfants) {
    if (e.nom === '#text') out += e.texte
    else if (e.nom === 's') out += ' '.repeat(Math.max(1, nombre(att(e, 'c'), 1)))
    else if (e.nom === 'tab' || e.nom === 'line-break') out += ' '
    else if (e.nom === 'annotation' || e.nom === 'note-body' || e.nom === 'tracked-changes') continue
    else if (e.nom === 'p' || e.nom === 'h') out += (out ? ' ' : '') + texteBrut(e)
    else out += texteBrut(e)
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Texte : paragraphes, listes, tableaux                                */
/* ------------------------------------------------------------------ */

type Bloc = { k: 'p'; p: Paragraphe } | { k: 't'; t: TableauDocx }

interface Note {
  citation: string
  corps: NoeudXml
}

interface ContexteOdf {
  zip: JSZipType
  doc: PDFDocument
  pol: Polices
  styles: StylesOdf
  avert: Set<string>
  cacheImages: Map<string, PDFImage | null>
  tailleBase: number
  familleBase: Famille
  /** Style de cadre (présentation) sous le style de paragraphe, s'il y en a un. */
  heritage?: StyleOdf
  notes: Note[]
  /** Numéro de page et total, pour les champs d'en-tête et de pied. */
  numeroPage?: number
  totalPages?: number
  /** Compteurs de numérotation par style de liste, pour « continuer la liste ». */
  derniersCompteurs: Map<string, number[]>
  /** Dans une table des matières : on retire les numéros de page de LibreOffice. */
  dansSommaire?: boolean
}

interface InfoListe {
  niveau: number
  style?: string
  compteurs: number[]
}

function niveauListe(ctx: ContexteOdf, info: InfoListe): NiveauListe | undefined {
  return info.style ? ctx.styles.listes.get(info.style)?.[info.niveau] : undefined
}

function marqueurListe(ctx: ContexteOdf, info: InfoListe): string {
  const def = niveauListe(ctx, info)
  if (!def) return puceSure('•', info.niveau)
  if (def.type === 'aucun') return ''
  if (def.type === 'puce') return def.puce
  const parties: string[] = []
  const premier = Math.max(1, info.niveau - def.niveauxAffiches + 1)
  for (let n = premier; n <= info.niveau; n++) {
    const defN = info.style ? ctx.styles.listes.get(info.style)?.[n] : undefined
    parties.push(formaterCompteur(info.compteurs[n] ?? defN?.depart ?? 1, FORMATS_NUM[defN?.format ?? '1'] ?? 'decimal'))
  }
  return `${def.prefixe}${parties.join('.')}${def.suffixe}`
}

/** Fragment de base d'un paragraphe, d'après son style et l'héritage du cadre. */
function fragmentDeParagraphe(ctx: ContexteOdf, style: StyleOdf): Fragment {
  let f = fragmentDefaut(ctx.tailleBase)
  f.famille = ctx.familleBase
  if (ctx.heritage) f = appliquer(f, ctx.heritage)
  return appliquer(f, style)
}

async function contenuEnLigne(
  ctx: ContexteOdf,
  n: NoeudXml,
  f: Fragment,
  sortie: Morceau[],
  flottants: NoeudXml[],
  dansListe: boolean,
): Promise<void> {
  for (const e of n.enfants) {
    switch (e.nom) {
      case '#text':
        if (e.texte) sortie.push(morceauTexte(ctx.pol, f, e.texte))
        break
      case 's':
        sortie.push({ k: 'txt', f, texte: ' '.repeat(Math.max(1, Math.min(40, nombre(att(e, 'c'), 1)))) })
        break
      case 'tab':
        sortie.push({ k: 'tab' })
        break
      case 'line-break':
        sortie.push({ k: 'br' })
        break
      case 'span':
        await contenuEnLigne(ctx, e, appliquer(f, ctx.styles.resoudre('text', aq(e, 'text:style-name'), true)), sortie, flottants, dansListe)
        break
      case 'a': {
        const href = aq(e, 'xlink:href')
        const nomStyle = aq(e, 'text:style-name')
        const externe = href !== undefined && /^(https?:|mailto:)/i.test(href)
        // Renvoi interne (entrée de sommaire, signet) : ni couleur ni
        // soulignement, il ne mène nulle part dans le PDF.
        let g = nomStyle ? appliquer(f, ctx.styles.resoudre('text', nomStyle, true)) : externe ? { ...f, couleur: BLEU_LIEN, souligne: true } : f
        if (externe) g = { ...g, lien: href }
        await contenuEnLigne(ctx, e, g, sortie, flottants, dansListe)
        break
      }
      case 'page-number':
        sortie.push(
          ctx.numeroPage !== undefined ? { k: 'txt', f, texte: String(ctx.numeroPage) } : morceauTexte(ctx.pol, f, texteBrut(e)),
        )
        break
      case 'page-count':
        sortie.push(
          ctx.totalPages !== undefined ? { k: 'txt', f, texte: String(ctx.totalPages) } : morceauTexte(ctx.pol, f, texteBrut(e)),
        )
        break
      case 'number':
        // Numéro de titre calculé par LibreOffice (« 2.1 ») ; dans une liste,
        // le marqueur calculé ici le remplace.
        if (!dansListe && e.texte.trim()) {
          const { texte, noto } = assainirTexte(e.texte.trim(), notoDisponiblePour(ctx.pol, f.famille ?? 'sans', f.gras, f.italique), garderEcritures(ctx.pol))
          sortie.push({ k: 'txt', f: noto ? { ...f, secoursNoto: true } : f, texte: `${texte} ` })
        }
        break
      case 'note': {
        const citation = prem(e, 'note-citation')
        const fNote: Fragment = { ...f, taille: f.taille * 0.7, lien: undefined }
        const brutCitation = (citation ? texteBrut(citation) : '').trim() || String(ctx.notes.length + 1)
        const { texte, noto } = assainirTexte(brutCitation, notoDisponiblePour(ctx.pol, fNote.famille ?? 'sans', fNote.gras, fNote.italique), garderEcritures(ctx.pol))
        sortie.push({ k: 'txt', f: noto ? { ...fNote, secoursNoto: true } : fNote, texte })
        const corps = prem(e, 'note-body')
        if (corps) ctx.notes.push({ citation: texte, corps })
        break
      }
      case 'frame':
        await cadre(ctx, e, sortie, flottants)
        break
      case 'custom-shape':
      case 'rect':
      case 'ellipse':
      case 'polygon':
      case 'polyline':
      case 'path':
      case 'line':
      case 'connector':
      case 'g':
        ctx.avert.add('odt.cadres')
        // Texte écrit dans une forme : repris à la suite, la forme non.
        if (existe(e, 'p')) flottants.push(e)
        break
      case 'ruby':
        await contenuEnLigne(ctx, prem(e, 'ruby-base') ?? e, f, sortie, flottants, dansListe)
        break
      case 'annotation':
      case 'annotation-end':
      case 'bookmark':
      case 'bookmark-start':
      case 'bookmark-end':
      case 'reference-mark':
      case 'reference-mark-start':
      case 'reference-mark-end':
      case 'change':
      case 'change-start':
      case 'change-end':
      case 'soft-page-break':
      case 'toc-mark':
      case 'toc-mark-start':
      case 'toc-mark-end':
      case 'alphabetical-index-mark':
      case 'alphabetical-index-mark-start':
      case 'alphabetical-index-mark-end':
      case 'user-index-mark':
      case 'user-index-mark-start':
      case 'user-index-mark-end':
      case 'bibliography-mark':
        break
      default:
        // Champs (date, titre, auteur, renvois, numéros de figure…) : leur
        // dernière valeur calculée est écrite dans le fichier, on la reprend.
        await contenuEnLigne(ctx, e, f, sortie, flottants, dansListe)
    }
  }
}

/** Cadre : image posée dans le texte, ou zone de texte reprise à la suite. */
async function cadre(ctx: ContexteOdf, e: NoeudXml, sortie: Morceau[], flottants: NoeudXml[]): Promise<void> {
  if (prem(e, 'object') || prem(e, 'object-ole')) {
    // Graphique, formule, diagramme : l'image de remplacement est un
    // métafichier (SVM) que le PDF n'embarque pas.
    ctx.avert.add('odt.objets')
    return
  }
  const zone = prem(e, 'text-box')
  if (zone) {
    flottants.push(zone)
    return
  }
  const image = prem(e, 'image')
  const href = aq(image, 'xlink:href')
  if (!image || !href || /^[a-z]+:/i.test(href)) return
  const chemin = href.replace(/^\.\//, '')
  const img = await embarquerImage(ctx.doc, ctx.zip, chemin, ctx.cacheImages, ctx.avert)
  if (!img) return
  const largeur = longueur(aq(e, 'svg:width')) ?? img.width * 0.75
  const hauteur = longueur(aq(e, 'svg:height')) ?? img.height * 0.75
  if (largeur > 0 && hauteur > 0) sortie.push({ k: 'img', image: img, largeur, hauteur })
}

async function convertirParagraphe(
  ctx: ContexteOdf,
  p: NoeudXml,
  flottants: NoeudXml[],
  liste?: { info: InfoListe; premier: boolean },
): Promise<Paragraphe> {
  const style = ctx.styles.resoudre('paragraph', aq(p, 'text:style-name'), ctx.heritage !== undefined)
  const para = paragrapheVide()
  const f = fragmentDeParagraphe(ctx, style)

  if (p.nom === 'h') {
    const n = Math.max(1, Math.min(6, nombre(aq(p, 'text:outline-level'), style.niveauTitre ?? 1)))
    para.titre = n
    if (!style.tailleVue) f.taille = TAILLES_TITRE[n]
    if (style.gras === undefined) f.gras = true
    para.espaceAvant = style.avant ?? 10
    para.espaceApres = style.apres ?? 5
  } else {
    para.espaceAvant = style.avant ?? 0
    para.espaceApres = style.apres ?? 0
  }
  para.alignement = style.alignement ?? 'gauche'
  if (style.rtl !== undefined) para.direction = style.rtl ? 'rtl' : 'ltr'
  para.retrait = Math.max(0, style.margeG ?? 0)
  para.retraitPremiere = style.retraitPremiere ?? 0
  para.interligne = style.interligne ?? 1.15
  para.sautPageAvant = style.sautPage === true

  if (liste) {
    const def = niveauListe(ctx, liste.info)
    // Diapositive : les sous-niveaux sont un peu plus petits, et le retrait
    // suit le corps (18 pt ne suffisent pas à une puce de 32 pt).
    if (ctx.heritage && liste.info.niveau > 1 && style.taille === undefined) f.taille *= 0.88 ** (liste.info.niveau - 1)
    const retrait = def?.retrait ?? Math.max(18, f.taille * 0.9) * liste.info.niveau
    para.retrait = Math.max(para.retrait, retrait)
    para.retraitPremiere = 0
    if (liste.premier) {
      const texte = marqueurListe(ctx, liste.info)
      if (texte) para.marqueur = marqueurTexte(ctx.pol, { ...f, gras: false, souligne: false, lien: undefined }, texte)
    }
  }

  await contenuEnLigne(ctx, p, f, para.morceaux, flottants, liste !== undefined)

  if (ctx.dansSommaire) {
    // Entrée de sommaire : « Titre <tab> 12 ». Le numéro vient de la mise en
    // page de LibreOffice, pas de celle-ci : on le retire plutôt que mentir.
    let i = para.morceaux.length - 1
    while (i >= 0 && para.morceaux[i].k === 'txt' && !(para.morceaux[i] as { texte: string }).texte.trim()) i--
    const dernier = para.morceaux[i]
    const avant = para.morceaux[i - 1]
    if (dernier?.k === 'txt' && /^\s*[\divxlcIVXLC]+\s*$/.test(dernier.texte) && avant?.k === 'tab') {
      para.morceaux.splice(i - 1)
    }
  }

  // Paragraphe vide : une ligne blanche, comme dans le traitement de texte.
  if (para.morceaux.length === 0) para.morceaux.push({ k: 'txt', f, texte: '' })
  return para
}

async function blocsDe(ctx: ContexteOdf, conteneur: NoeudXml, liste?: InfoListe): Promise<Bloc[]> {
  const blocs: Bloc[] = []
  const flottants: NoeudXml[] = []
  const vider = async () => {
    while (flottants.length > 0) {
      const f = flottants.shift()
      if (f) blocs.push(...(await blocsDe(ctx, f)))
    }
  }
  for (const e of conteneur.enfants) {
    switch (e.nom) {
      case 'p':
      case 'h':
        blocs.push({ k: 'p', p: await convertirParagraphe(ctx, e, flottants) })
        await vider()
        break
      case 'list':
        blocs.push(...(await blocsDeListe(ctx, e, liste)))
        break
      case 'table': {
        const t = await convertirTableau(ctx, e)
        if (t) blocs.push({ k: 't', t })
        break
      }
      case 'table-of-content':
      case 'illustration-index':
      case 'table-index':
      case 'object-index':
      case 'user-index':
      case 'alphabetical-index':
      case 'bibliography': {
        const corps = prem(e, 'index-body')
        if (corps) {
          const avant = ctx.dansSommaire
          ctx.dansSommaire = true
          blocs.push(...(await blocsDe(ctx, corps)))
          ctx.dansSommaire = avant
        }
        break
      }
      case 'section':
      case 'index-body':
      case 'index-title':
      case 'text-box':
        blocs.push(...(await blocsDe(ctx, e, liste)))
        break
      case 'frame':
      case 'custom-shape':
      case 'rect':
      case 'g': {
        // Cadre ancré à la page, entre deux paragraphes.
        const morceaux: Morceau[] = []
        await contenuEnLigne(ctx, { nom: '#x', attrs: {}, enfants: [e], texte: '' }, fragmentDefaut(ctx.tailleBase), morceaux, flottants, false)
        if (morceaux.length > 0) {
          const p = paragrapheVide()
          p.morceaux = morceaux
          blocs.push({ k: 'p', p })
        }
        await vider()
        break
      }
      default:
        break
    }
  }
  await vider()
  return blocs
}

async function blocsDeListe(ctx: ContexteOdf, liste: NoeudXml, parent?: InfoListe): Promise<Bloc[]> {
  const style = aq(liste, 'text:style-name') ?? parent?.style
  const niveau = (parent?.niveau ?? 0) + 1
  let compteurs: number[]
  if (parent) compteurs = parent.compteurs
  else {
    const continuer = aq(liste, 'text:continue-numbering') === 'true' || aq(liste, 'text:continue-list') !== undefined
    compteurs = continuer && style ? (ctx.derniersCompteurs.get(style) ?? []) : []
    if (style) ctx.derniersCompteurs.set(style, compteurs)
  }
  const info: InfoListe = { niveau, style, compteurs }
  const blocs: Bloc[] = []
  for (const item of liste.enfants) {
    if (item.nom !== 'list-item' && item.nom !== 'list-header') continue
    const entete = item.nom === 'list-header'
    if (!entete) {
      const def = niveauListe(ctx, info)
      const depart = aq(item, 'text:start-value')
      compteurs[niveau] = depart !== undefined ? nombre(depart, 1) : (compteurs[niveau] ?? (def?.depart ?? 1) - 1) + 1
      compteurs.length = niveau + 1
    }
    let premier = !entete
    const flottants: NoeudXml[] = []
    for (const e of item.enfants) {
      if (e.nom === 'p' || e.nom === 'h') {
        blocs.push({ k: 'p', p: await convertirParagraphe(ctx, e, flottants, { info, premier }) })
        premier = false
        for (const f of flottants.splice(0)) blocs.push(...(await blocsDe(ctx, f)))
      } else if (e.nom === 'list') {
        blocs.push(...(await blocsDeListe(ctx, e, info)))
        premier = false
      } else if (e.nom === 'table') {
        const t = await convertirTableau(ctx, e)
        if (t) blocs.push({ k: 't', t })
      }
    }
  }
  return blocs
}

async function convertirTableau(ctx: ContexteOdf, t: NoeudXml): Promise<TableauDocx | null> {
  const styleTableau = ctx.styles.resoudre('table', aq(t, 'table:style-name'))
  const colonnes: number[] = []
  const collecterColonnes = (n: NoeudXml) => {
    for (const e of n.enfants) {
      if (e.nom === 'table-column') {
        const rep = Math.min(64, Math.max(1, nombre(aq(e, 'table:number-columns-repeated'), 1)))
        const l = ctx.styles.resoudre('table-column', aq(e, 'table:style-name')).largeurColonne ?? 0
        for (let i = 0; i < rep && colonnes.length < 64; i++) colonnes.push(l)
      } else if (e.nom === 'table-columns' || e.nom === 'table-header-columns' || e.nom === 'table-column-group') {
        collecterColonnes(e)
      }
    }
  }
  collecterColonnes(t)

  const lignes: CelluleDocx[][] = []
  const collecterLignes = async (n: NoeudXml, entete: boolean) => {
    for (const e of n.enfants) {
      if (e.nom === 'table-row') {
        const cellules: CelluleDocx[] = []
        let couvertes = 0
        for (const c of e.enfants) {
          if (c.nom === 'table-cell') {
            const blocs = await blocsDe(ctx, c)
            const paragraphes: Paragraphe[] = []
            for (const b of blocs) {
              if (b.k === 'p') paragraphes.push(b.p)
              else ctx.avert.add('docx.tableaux-imbriques')
            }
            if (entete) for (const p of paragraphes) for (const m of p.morceaux) if (m.k === 'txt') m.f = { ...m.f, gras: true }
            const span = Math.max(1, nombre(aq(c, 'table:number-columns-spanned'), 1))
            const rep = Math.min(64, Math.max(1, nombre(aq(c, 'table:number-columns-repeated'), 1)))
            const fond = ctx.styles.resoudre('table-cell', aq(c, 'table:style-name')).fond
            for (let i = 0; i < rep; i++) cellules.push({ paragraphes, span, ...(fond ? { fond } : {}) })
            couvertes = span - 1
          } else if (c.nom === 'covered-table-cell') {
            // Couverte par la fusion horizontale précédente : rien à poser.
            // Sinon, c'est une fusion verticale : une cellule vide garde la grille.
            if (couvertes > 0) couvertes--
            else cellules.push({ paragraphes: [], span: 1 })
          }
        }
        if (cellules.length > 0) lignes.push(cellules)
      } else if (e.nom === 'table-header-rows') {
        await collecterLignes(e, true)
      } else if (e.nom === 'table-rows' || e.nom === 'table-row-group') {
        await collecterLignes(e, entete)
      }
    }
  }
  await collecterLignes(t, false)
  if (lignes.length === 0) return null

  const largeurMax = lignes.reduce((m, l) => Math.max(m, l.reduce((s, c) => s + c.span, 0)), 1)
  while (colonnes.length < largeurMax) colonnes.push(0)
  const connues = colonnes.filter((c) => c > 0)
  const moyenne = connues.length > 0 ? connues.reduce((s, c) => s + c, 0) / connues.length : 100
  for (let i = 0; i < colonnes.length; i++) if (colonnes[i] <= 0) colonnes[i] = moyenne
  const partPage =
    connues.length === 0 ? 1 : styleTableau.largeurRelTableau !== undefined ? Math.min(1, styleTableau.largeurRelTableau) : null
  return { colonnes, lignes, partPage, ...(styleTableau.rtl ? { rtl: true } : {}) }
}

/* ------------------------------------------------------------------ */
/* Texte (.odt)                                                         */
/* ------------------------------------------------------------------ */

function cadreDepuisMiseEnPage(pl: NoeudXml | undefined): Cadre {
  const pp = prem(pl, 'page-layout-properties')
  let largeur = longueur(att(pp, 'page-width')) ?? A4_L
  let hauteur = longueur(att(pp, 'page-height')) ?? A4_H
  if (att(pp, 'print-orientation') === 'landscape' && largeur < hauteur) [largeur, hauteur] = [hauteur, largeur]
  const marge = (cote: string) => Math.max(14, longueur(att(pp, `margin-${cote}`)) ?? 56.7)
  return {
    largeur: Math.max(150, largeur),
    hauteur: Math.max(150, hauteur),
    margeG: marge('left'),
    margeD: marge('right'),
    margeH: marge('top'),
    margeB: marge('bottom'),
  }
}

interface ZoneTete {
  noeud: NoeudXml
  /** Pages paires (« header-left »), si le document les distingue. */
  paire?: NoeudXml
  hauteur: number
  espace: number
}

function zone(maitre: NoeudXml | undefined, pl: NoeudXml | undefined, quoi: 'header' | 'footer'): ZoneTete | null {
  const noeud = prem(maitre, quoi)
  if (!noeud || att(noeud, 'display') === 'false' || !existe(noeud, 'p')) return null
  const paire = prem(maitre, `${quoi}-left`)
  const props = prem(pl, `${quoi}-style`, 'header-footer-properties')
  const espace = longueur(att(props, quoi === 'header' ? 'margin-bottom' : 'margin-top')) ?? 14
  const minimum = longueur(att(props, 'min-height')) ?? 0
  return {
    noeud,
    paire: paire && att(paire, 'display') !== 'false' && existe(paire, 'p') ? paire : undefined,
    hauteur: minimum,
    espace,
  }
}

async function paragraphesDe(ctx: ContexteOdf, conteneur: NoeudXml): Promise<Paragraphe[]> {
  return (await blocsDe(ctx, conteneur)).flatMap((b) => (b.k === 'p' ? [b.p] : []))
}

async function convertirOdt(args: ArgsOdf, zip: JSZipType, corps: NoeudXml, styles: StylesOdf): Promise<void> {
  const { doc, pol, rgb, avert, collecte, onProgress } = args
  const defautPara = styles.resoudre('paragraph', undefined)
  const ctx: ContexteOdf = {
    zip,
    doc,
    pol,
    styles,
    avert,
    cacheImages: new Map(),
    tailleBase: defautPara.taille ?? 12,
    familleBase: defautPara.police ?? 'serif',
    notes: [],
    derniersCompteurs: new Map(),
  }
  // Sans police déclarée, LibreOffice écrit en Liberation Serif : Times en
  // est le plus proche.

  // Page maîtresse : celle du premier paragraphe qui en nomme une, sinon
  // « Standard » (« Default » dans les fichiers anciens), sinon la première.
  let nomMaitre: string | undefined
  for (const p of tous(corps, 'p').slice(0, 40)) {
    const s = styles.resoudre('paragraph', aq(p, 'text:style-name'))
    if (s.pageMaitre) {
      nomMaitre = s.pageMaitre
      break
    }
  }
  const maitre =
    (nomMaitre ? styles.pagesMaitres.get(nomMaitre) : undefined) ??
    styles.pagesMaitres.get('Standard') ??
    styles.pagesMaitres.get('Default') ??
    [...styles.pagesMaitres.values()][0]
  const pl = styles.miseEnPage.get(att(maitre, 'page-layout-name') ?? '')
  const cadrePage = cadreDepuisMiseEnPage(pl)
  const largeurTexte = cadrePage.largeur - cadrePage.margeG - cadrePage.margeD

  const tete = zone(maitre, pl, 'header')
  const pied = zone(maitre, pl, 'footer')
  // Hauteur réelle de l'en-tête et du pied : mesurée sur leur contenu.
  for (const z of [tete, pied]) {
    if (!z) continue
    ctx.numeroPage = 88
    ctx.totalPages = 88
    const h = mesurerParagraphes(pol, await paragraphesDe(ctx, z.noeud), largeurTexte)
    z.hauteur = Math.max(z.hauteur, h)
  }
  ctx.numeroPage = undefined
  ctx.totalPages = undefined

  const cadreCorps: Cadre = {
    ...cadrePage,
    margeH: cadrePage.margeH + (tete ? tete.hauteur + tete.espace : 0),
    margeB: cadrePage.margeB + (pied ? pied.hauteur + pied.espace : 0),
  }
  const rendu: Contexte = {
    doc,
    pol,
    cadre: cadreCorps,
    page: doc.addPage([cadreCorps.largeur, cadreCorps.hauteur]),
    y: cadreCorps.hauteur - cadreCorps.margeH,
    rgb,
    titres: collecte.titres,
    liens: collecte.liens,
  }

  const blocs = await blocsDe(ctx, corps)
  for (let i = 0; i < blocs.length; i++) {
    const b = blocs[i]
    if (b.k === 'p') rendreParagraphe(rendu, b.p)
    else rendreTableau(rendu, b.t)
    if (i % 25 === 0) onProgress?.(0.15 + (0.6 * i) / Math.max(1, blocs.length), 'rendu')
  }

  // Notes de bas de page, regroupées à la fin sous un filet.
  if (ctx.notes.length > 0) {
    avert.add('notes-en-fin')
    rendu.y -= 10
    if (rendu.y - 30 < rendu.cadre.margeB) {
      rendu.page = doc.addPage([cadreCorps.largeur, cadreCorps.hauteur])
      rendu.y = cadreCorps.hauteur - cadreCorps.margeH
    }
    rendu.page.drawLine({
      start: { x: cadreCorps.margeG, y: rendu.y },
      end: { x: cadreCorps.margeG + largeurUtile(cadreCorps) * 0.3, y: rendu.y },
      thickness: 0.6,
      color: rgb(0.5, 0.5, 0.5),
    })
    rendu.y -= 8
    const tailleAvant = ctx.tailleBase
    ctx.tailleBase = Math.max(7, tailleAvant * 0.8)
    for (const note of ctx.notes) {
      const paras = await paragraphesDe(ctx, note.corps)
      paras.forEach((p, i) => {
        p.retrait = Math.max(p.retrait, 16)
        p.retraitPremiere = 0
        p.espaceApres = Math.max(p.espaceApres, 2)
        for (const m of p.morceaux) if (m.k === 'txt') m.f = { ...m.f, taille: Math.min(m.f.taille, ctx.tailleBase) }
        if (i === 0) p.marqueur = { texte: note.citation, f: { ...fragmentDefaut(ctx.tailleBase), famille: ctx.familleBase } }
        rendreParagraphe(rendu, p)
      })
    }
    ctx.tailleBase = tailleAvant
  }

  // En-têtes et pieds de page, une fois le nombre de pages connu.
  if (tete || pied) {
    const pages = doc.getPages()
    ctx.totalPages = pages.length
    for (let i = 0; i < pages.length; i++) {
      ctx.numeroPage = i + 1
      for (const z of [tete, pied]) {
        if (!z) continue
        const source = (i + 1) % 2 === 0 && z.paire ? z.paire : z.noeud
        const paras = await paragraphesDe(ctx, source)
        const enTete = z === tete
        const haut = enTete ? cadrePage.hauteur - cadrePage.margeH : cadrePage.margeB + z.hauteur
        const zoneCtx: Contexte = {
          doc,
          pol,
          cadre: { ...cadrePage, margeB: Math.max(0, haut - z.hauteur - 2) },
          page: pages[i],
          y: haut,
          rgb,
          liens: collecte.liens,
          coupe: true,
        }
        for (const p of paras) rendreParagraphe(zoneCtx, p)
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Classeur (.ods)                                                      */
/* ------------------------------------------------------------------ */

const TYPES_NOMBRE = new Set(['float', 'percentage', 'currency', 'date', 'time'])
const LIGNES_MAX = 5000
const COLONNES_MAX = 200

async function convertirOds(args: ArgsOdf, classeur: NoeudXml, styles: StylesOdf): Promise<void> {
  const { doc, pol, rgb, avert, collecte, onProgress } = args
  const tables = enf(classeur, 'table')
  if (tables.length === 0) throw erreur('fichier-illisible', 'classeur sans feuille')
  // Toutes les cellules et le titre s'affichent dans la même police (voir
  // `rendreFeuille`, dans officeToPdf.ts) : une seule vérification suffit.
  const notoOk = notoDisponiblePour(pol, 'sans', false, false)
  const cadre = cadreA4(36)
  const ctx: Contexte = {
    doc,
    pol,
    cadre,
    page: doc.addPage([cadre.largeur, cadre.hauteur]),
    y: cadre.hauteur - cadre.margeH,
    rgb,
    titres: collecte.titres,
  }
  let premiere = true
  for (let index = 0; index < tables.length; index++) {
    const table = tables[index]
    onProgress?.(0.1 + (0.8 * index) / tables.length, 'rendu')
    if (styles.resoudre('table', aq(table, 'table:style-name')).masque) continue

    const largeursCol = new Map<number, number>()
    let col = 0
    const colonnes = (n: NoeudXml) => {
      for (const e of n.enfants) {
        if (e.nom === 'table-column') {
          const rep = Math.max(1, nombre(aq(e, 'table:number-columns-repeated'), 1))
          const l = styles.resoudre('table-column', aq(e, 'table:style-name')).largeurColonne
          for (let i = 0; i < rep && col < COLONNES_MAX; i++, col++) if (l) largeursCol.set(col, l)
          if (col >= COLONNES_MAX) return
        } else if (e.nom === 'table-columns' || e.nom === 'table-header-columns' || e.nom === 'table-column-group') {
          colonnes(e)
        }
      }
    }
    colonnes(table)

    const grille = new Map<number, Map<number, CelluleXlsx>>()
    let ligneMax = -1
    let colonneMax = -1
    let r = 0
    let tronque = false
    const lignes = (n: NoeudXml) => {
      for (const e of n.enfants) {
        if (r >= LIGNES_MAX) {
          if (e.nom === 'table-row' && existe(e, 'p')) tronque = true
          continue
        }
        if (e.nom === 'table-row') {
          const rep = Math.max(1, nombre(aq(e, 'table:number-rows-repeated'), 1))
          const cellules = new Map<number, CelluleXlsx>()
          let c = 0
          for (const cell of e.enfants) {
            if (cell.nom !== 'table-cell' && cell.nom !== 'covered-table-cell') continue
            const crep = Math.max(1, nombre(aq(cell, 'table:number-columns-repeated'), 1))
            if (cell.nom === 'table-cell') {
              if (aq(cell, 'table:formula')) avert.add('ods.formules')
              if (nombre(aq(cell, 'table:number-columns-spanned'), 1) > 1) avert.add('xlsx.fusions')
              if (existe(cell, 'frame')) avert.add('xlsx.graphiques')
              const { texte, noto } = assainirTexte(
                enf(cell, 'p')
                  .map((p) => texteBrut(p))
                  .join(' ')
                  .trim(),
                notoOk,
                garderEcritures(pol),
              )
              if (texte) {
                const typeValeur = aq(cell, 'office:value-type') ?? ''
                for (let k = 0; k < crep && c + k < COLONNES_MAX; k++) {
                  cellules.set(c + k, { texte, nombre: TYPES_NOMBRE.has(typeValeur), noto })
                }
              }
            }
            c += crep
            if (c >= COLONNES_MAX) break
          }
          if (cellules.size > 0) {
            for (let k = 0; k < rep && r + k < LIGNES_MAX; k++) {
              grille.set(r + k, new Map(cellules))
              ligneMax = Math.max(ligneMax, r + k)
            }
            for (const cle of cellules.keys()) colonneMax = Math.max(colonneMax, cle)
            if (r + rep > LIGNES_MAX) tronque = true
          }
          r += rep
        } else if (e.nom === 'table-header-rows' || e.nom === 'table-rows' || e.nom === 'table-row-group') {
          lignes(e)
        } else if (e.nom === 'shapes') {
          avert.add('xlsx.graphiques')
        }
      }
    }
    lignes(table)
    if (tronque) avert.add('xlsx.tronque')
    // Feuille vide : pas de page, comme à l'impression — sauf si le classeur
    // entier est vide, pour ne pas rendre un PDF sans rien.
    if (colonneMax < 0 && (!premiere || index < tables.length - 1)) continue

    const { texte: nomFeuille, noto: nomNoto } = assainirTexte(aq(table, 'table:name') ?? `Feuille ${index + 1}`, notoOk, garderEcritures(pol))
    rendreFeuille(
      ctx,
      { nom: nomFeuille, nomNoto, grille, ligneMax, colonneMax, largeursCol },
      premiere,
      avert,
    )
    premiere = false
  }
}

/* ------------------------------------------------------------------ */
/* Présentation (.odp)                                                  */
/* ------------------------------------------------------------------ */

/** Corps par défaut selon le rôle du cadre, quand aucun style ne le dit. */
const CORPS_ROLE: Record<string, number> = { title: 40, subtitle: 26, outline: 24 }

async function convertirOdp(
  args: ArgsOdf,
  zip: JSZipType,
  presentation: NoeudXml,
  styles: StylesOdf,
): Promise<void> {
  const { doc, pol, avert, onProgress } = args
  const pages = enf(presentation, 'page')
  if (pages.length === 0) throw erreur('fichier-illisible', 'présentation sans diapositive')
  const ctx: ContexteOdf = {
    zip,
    doc,
    pol,
    styles,
    avert,
    cacheImages: new Map(),
    tailleBase: 18,
    familleBase: 'sans',
    notes: [],
    derniersCompteurs: new Map(),
  }

  for (let i = 0; i < pages.length; i++) {
    onProgress?.(0.1 + (0.8 * i) / pages.length, 'rendu')
    const diapo = pages[i]
    const nomMaitre = aq(diapo, 'draw:master-page-name') ?? ''
    const maitre = styles.pagesMaitres.get(nomMaitre) ?? [...styles.pagesMaitres.values()][0]
    const pl = styles.miseEnPage.get(att(maitre, 'page-layout-name') ?? '')
    const pp = prem(pl, 'page-layout-properties')
    const largeur = longueur(att(pp, 'page-width')) ?? 793.7
    const hauteur = longueur(att(pp, 'page-height')) ?? 446.5
    const page = doc.addPage([largeur, hauteur])
    if (existe(maitre, 'custom-shape') || existe(maitre, 'rect') || existe(diapo, 'custom-shape')) avert.add('pptx.arriere-plan')

    const elements: NoeudXml[] = []
    const collecter = (n: NoeudXml) => {
      for (const e of n.enfants) {
        if (e.nom === 'g') collecter(e)
        else if (e.nom === 'frame' || e.nom === 'custom-shape' || e.nom === 'rect' || e.nom === 'ellipse') elements.push(e)
        else if (e.nom === 'notes' && existe(e, 'p')) avert.add('pptx.notes')
      }
    }
    collecter(diapo)

    for (const el of elements) {
      if (aq(el, 'presentation:placeholder') === 'true') continue
      const x = longueur(aq(el, 'svg:x')) ?? 0
      const y = longueur(aq(el, 'svg:y')) ?? 0
      const l = longueur(aq(el, 'svg:width')) ?? 0
      const h = longueur(aq(el, 'svg:height')) ?? 0
      const role = aq(el, 'presentation:class') ?? ''

      if (el.nom === 'frame') {
        if (prem(el, 'object') || prem(el, 'object-ole') || prem(el, 'table')) {
          avert.add('odp.objets')
          continue
        }
        const image = prem(el, 'image')
        const zoneTexte = prem(el, 'text-box')
        if (image && !zoneTexte) {
          const href = aq(image, 'xlink:href')
          if (!href || /^[a-z]+:/i.test(href) || l <= 0 || h <= 0) continue
          const img = await embarquerImage(doc, zip, href.replace(/^\.\//, ''), ctx.cacheImages, avert)
          if (img) page.drawImage(img, { x, y: hauteur - y - h, width: l, height: h })
          continue
        }
        if (!zoneTexte) continue
        await texteDansCadre(ctx, args, page, zoneTexte, { x, y, l, h, hauteurPage: hauteur, largeurPage: largeur }, role, nomMaitre, i)
      } else if (existe(el, 'p')) {
        // Forme dessinée qui porte du texte : le texte est repris, pas la forme.
        avert.add('pptx.arriere-plan')
        await texteDansCadre(ctx, args, page, el, { x, y, l, h, hauteurPage: hauteur, largeurPage: largeur }, role, nomMaitre, i, true)
      }
    }
  }
}

async function texteDansCadre(
  ctx: ContexteOdf,
  args: ArgsOdf,
  page: PDFPage,
  conteneur: NoeudXml,
  boite: { x: number; y: number; l: number; h: number; hauteurPage: number; largeurPage: number },
  role: string,
  nomMaitre: string,
  indexDiapo: number,
  centrer = false,
): Promise<void> {
  const { doc, pol, rgb, collecte } = args
  const styles = ctx.styles
  const nomStyle = aq(conteneur, 'presentation:style-name') ?? undefined
  // Style du cadre : son style automatique, sinon le style du rôle sur la page
  // maîtresse (« Default-title », « Default-outline1 »).
  let heritage = styles.resoudre('presentation', nomStyle)
  if (!nomStyle && role) {
    const nomRole = role === 'outline' ? `${nomMaitre}-outline1` : `${nomMaitre}-${role}`
    if (styles.existe('presentation', nomRole)) heritage = styles.resoudre('presentation', nomRole)
  }
  ctx.heritage = { ...heritage }
  ctx.tailleBase = CORPS_ROLE[role] ?? 18
  const paras = await paragraphesDe(ctx, conteneur)
  ctx.heritage = undefined
  if (paras.length === 0) return
  for (const p of paras) p.titre = undefined

  if (role === 'title' && collecte.titres) {
    // Signet du PDF : affiché par la fenêtre de signets du lecteur, dans sa
    // propre police — jamais la nôtre. Les caractères Noto y ont donc
    // toujours leur place, même si le document n'embarque pas ces polices.
    const texte = assainirTexte(texteBrut(conteneur), true).texte.replace(/\s+/g, ' ').trim()
    if (texte) collecte.titres.push({ texte, niveau: 1, page: indexDiapo })
  }

  const pad = 4
  const cadre: Cadre = {
    largeur: boite.largeurPage,
    hauteur: boite.hauteurPage,
    margeG: boite.x + pad,
    margeD: Math.max(0, boite.largeurPage - boite.x - boite.l + pad),
    margeH: boite.y,
    margeB: Math.max(0, boite.hauteurPage - boite.y - boite.h),
  }
  let y = boite.hauteurPage - boite.y - pad
  if (role === 'title' || role === 'subtitle' || centrer) {
    const hTexte = mesurerParagraphes(pol, paras, boite.l - pad * 2)
    if (hTexte < boite.h) y -= (boite.h - hTexte) / 2 - pad
  }
  const rendu: Contexte = { doc, pol, cadre, page, y, rgb, liens: collecte.liens, coupe: true }
  for (const p of paras) {
    if (rendu.y <= cadre.margeB) break
    rendreParagraphe(rendu, p)
  }
}

/* ------------------------------------------------------------------ */
/* Point d'entrée                                                       */
/* ------------------------------------------------------------------ */

/**
 * Convertit un document OpenDocument déjà ouvert (archive ZIP) dans `doc`.
 * Le genre réel du document (texte, classeur, présentation) est lu dans son
 * contenu : un fichier mal nommé est tout de même rendu correctement.
 */
export async function convertirOdf(
  format: 'odt' | 'ods' | 'odp',
  zip: JSZipType,
  args: ArgsOdf,
): Promise<void> {
  const manifeste = await lireTexte(zip, 'META-INF/manifest.xml')
  if (manifeste?.includes('encryption-data')) {
    throw erreur('fichier-illisible', 'document OpenDocument protégé par mot de passe')
  }
  const contenu = await lireXmlMixte(zip, 'content.xml')
  const racine = contenu?.enfants.find((e) => e.nom === 'document-content')
  const corps = prem(racine, 'body')
  if (!corps) throw erreur('fichier-illisible', 'content.xml absent ou illisible')

  const styles = new StylesOdf()
  const stylesXml = await lireXmlMixte(zip, 'styles.xml')
  const racineStyles = stylesXml?.enfants.find((e) => e.nom === 'document-styles')
  styles.lirePolices(prem(racineStyles, 'font-face-decls'))
  styles.lirePolices(prem(racine, 'font-face-decls'))
  styles.lireConteneur(prem(racineStyles, 'styles'))
  styles.lireConteneur(prem(racineStyles, 'automatic-styles'))
  styles.lireConteneur(prem(racine, 'automatic-styles'))
  styles.lirePagesMaitres(prem(racineStyles, 'master-styles'))

  const texte = prem(corps, 'text')
  const classeur = prem(corps, 'spreadsheet')
  const presentation = prem(corps, 'presentation') ?? prem(corps, 'drawing')
  if (texte) await convertirOdt(args, zip, texte, styles)
  else if (classeur) await convertirOds(args, classeur, styles)
  else if (presentation) await convertirOdp(args, zip, presentation, styles)
  else throw erreur('fichier-illisible', `contenu ${format} non reconnu`)
}

