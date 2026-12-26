import {
  PDFArray,
  PDFDict,
  PDFHexString,
  PDFName,
  PDFRawStream,
  PDFRef,
  PDFString,
  decodePDFRawStream,
} from 'pdf-lib'
import type { PDFDocument, PDFPage } from 'pdf-lib'
import { loadPdf, savePdf } from './pdf.ts'

/**
 * Détection et retrait des filigranes posés EN SURCOUCHE d'un PDF.
 *
 * Un filigrane n'est pas un objet normalisé : c'est du dessin ordinaire, glissé
 * dans le flux de contenu au milieu du reste de la page. Il n'existe donc aucun
 * « champ filigrane » à effacer, seulement des indices. Cette bibliothèque en
 * exploite cinq, du plus fiable au plus heuristique :
 *
 *  1. les annotations /Watermark et /Stamp, seul cas où le format dit lui-même
 *     qu'il s'agit d'un filigrane ;
 *  2. les artefacts marqués `/Artifact <</Subtype /Watermark>> BDC … EMC`, que
 *     posent les générateurs soigneux (Word, InDesign, LaTeX récents) ;
 *  3. le contenu optionnel : un calque nommé « Watermark », « Brouillon »,
 *     « Wasserzeichen »… dont les blocs `/OC /Pn BDC … EMC` sont repérables ;
 *  4. les blocs `q … Q` dont la forme est IDENTIQUE sur presque toutes les
 *     pages et qui dessinent du texte ou un XObject — la mention diagonale
 *     répétée, y compris celle que pose l'outil Filigrane de VellumPDF ;
 *  5. les XObjects omniprésents, même référence appelée sur presque chaque page.
 *
 * Le retrait est une excision chirurgicale : les octets identifiés sortent du
 * flux, tout le reste est recopié à l'identique. Aucune suppression aveugle par
 * transparence (retirer un `gs` global effacerait aussi du contenu légitime), et
 * rien n'est rastérisé.
 *
 * Limite assumée, à dire à l'utilisateur plutôt qu'à masquer : un filigrane
 * FUSIONNÉ dans l'image de la page — cas de tous les documents scannés — n'est
 * pas du dessin séparable, et aucune des cinq passes ne le verra. L'analyse
 * renvoie alors une liste vide, ce qui est la réponse honnête.
 */

/* ------------------------------------------------------------------ */
/* Modèle exposé                                                       */
/* ------------------------------------------------------------------ */

export type WatermarkKind =
  | 'annotation'
  | 'artifact'
  | 'optional-content'
  | 'repeated-block'
  | 'xobject'

/** Intervalle d'octets à exciser dans le contenu concaténé d'une page. */
export interface WatermarkSpan {
  pageIndex: number
  start: number
  end: number
}

/** Annotation à retirer du tableau /Annots d'une page. */
export interface WatermarkAnnotation {
  pageIndex: number
  annotIndex: number
}

export interface WatermarkCandidate {
  /** Identifiant stable pour les cases à cocher de l'interface. */
  id: string
  kind: WatermarkKind
  /**
   * Libellé extrait du document (texte affiché, nom du calque, nom du
   * XObject). Volontairement sans traduction : chaîne vide quand rien de
   * lisible n'a pu être tiré du flux, à l'interface de choisir son repli.
   */
  label: string
  /** Pages touchées, indices 0-based, triées. */
  pages: number[]
  /** Détail interne du retrait — à transmettre tel quel à `retirerFiligranes`. */
  spans: WatermarkSpan[]
  /** Détail interne du retrait — à transmettre tel quel à `retirerFiligranes`. */
  annotations: WatermarkAnnotation[]
}

export interface WatermarkAnalysis {
  pageCount: number
  candidates: WatermarkCandidate[]
}

/** Proportion de pages au-delà de laquelle un motif est jugé « omniprésent ». */
const SEUIL_OMNIPRESENCE = 0.8

/** Au-delà, le bloc raconte une page entière : ce n'est plus un filigrane. */
const LONGUEUR_MAX_LIBELLE = 120

/** Garde-fou mémoire : un flux de contenu plus gros n'est pas analysé. */
const TAILLE_MAX_CONTENU = 16 * 1024 * 1024

/** Noms de calques qui trahissent un filigrane, dans les langues du produit. */
const MOTS_FILIGRANE =
  /watermark|filigrane|filigrana|wasserzeichen|draft|brouillon|entwurf|bozza|background|hintergrund|sfondo|arri[eè]re[- ]?plan/i

/* ------------------------------------------------------------------ */
/* Lecture bas niveau des flux de contenu                              */
/* ------------------------------------------------------------------ */

interface FluxPage {
  ref: PDFRef | null
  stream: PDFRawStream
}

/**
 * Flux de contenu d'une page, dans l'ordre.
 *
 * /Contents accepte trois formes — flux direct, référence, tableau de
 * références — et la troisième est la règle dès qu'un outil a ajouté quelque
 * chose à une page existante : pdf-lib, par exemple, encadre l'ancien contenu
 * d'un `q` et d'un `Q` placés dans DEUX flux distincts. Analyser les flux
 * séparément couperait donc les blocs en deux ; ils sont concaténés.
 */
function fluxDeContenu(doc: PDFDocument, page: PDFPage): FluxPage[] {
  const ctx = doc.context
  const brut = page.node.get(PDFName.of('Contents'))
  const resolu = brut instanceof PDFRef ? ctx.lookup(brut) : brut
  const elements: unknown[] = resolu instanceof PDFArray ? resolu.asArray() : [brut]

  const sortie: FluxPage[] = []
  for (const el of elements) {
    const ref = el instanceof PDFRef ? el : null
    const objet = ref ? ctx.lookup(ref) : el
    if (objet instanceof PDFRawStream) sortie.push({ ref, stream: objet })
  }
  return sortie
}

/** Concatène les flux décodés, séparés d'un saut de ligne (comme un lecteur PDF). */
function contenuConcatene(parts: FluxPage[]): Uint8Array | null {
  const morceaux: Uint8Array[] = []
  let total = 0
  for (const p of parts) {
    let decode: Uint8Array
    try {
      decode = decodePDFRawStream(p.stream).decode()
    } catch {
      // Filtre exotique ou flux abîmé : la page entière est laissée de côté.
      return null
    }
    morceaux.push(decode)
    total += decode.length
    if (total > TAILLE_MAX_CONTENU) return null
  }
  if (morceaux.length === 0) return null

  const buf = new Uint8Array(total + morceaux.length - 1)
  let o = 0
  morceaux.forEach((m, i) => {
    if (i > 0) buf[o++] = 0x0a
    buf.set(m, o)
    o += m.length
  })
  return buf
}

/* ------------------------------------------------------------------ */
/* Analyse lexicale d'un flux de contenu                               */
/* ------------------------------------------------------------------ */

type TokenKind = 'num' | 'name' | 'str' | 'hex' | 'op' | '[' | ']' | '<<' | '>>' | '{' | '}'

interface Token {
  k: TokenKind
  /** Décalage de début, inclus. */
  s: number
  /** Décalage de fin, exclu. */
  e: number
  /** Valeur décodée (texte d'une chaîne, nom sans barre oblique, littéral d'un nombre). */
  v: string
}

const estBlanc = (c: number): boolean =>
  c === 0x00 || c === 0x09 || c === 0x0a || c === 0x0c || c === 0x0d || c === 0x20

const estDelimiteur = (c: number): boolean =>
  c === 0x28 ||
  c === 0x29 ||
  c === 0x3c ||
  c === 0x3e ||
  c === 0x5b ||
  c === 0x5d ||
  c === 0x7b ||
  c === 0x7d ||
  c === 0x2f ||
  c === 0x25

const estRegulier = (c: number): boolean => !estBlanc(c) && !estDelimiteur(c)

/** Décode une tranche d'octets en chaîne latin-1 (un octet = un caractère). */
function latin1(buf: Uint8Array, s: number, e: number): string {
  let out = ''
  for (let i = s; i < e; i += 4096) {
    out += String.fromCharCode(...buf.subarray(i, Math.min(e, i + 4096)))
  }
  return out
}

const HEX = '0123456789abcdefABCDEF'

/**
 * Découpe un flux de contenu en lexèmes.
 *
 * Deux pièges valent l'écriture d'un vrai lexeur plutôt qu'une expression
 * régulière : une chaîne littérale peut contenir n'importe quel octet, y compris
 * ce qui ressemble à un opérateur (`( Q ) Tj`), et une image en ligne
 * (`BI … ID <binaire> EI`) glisse des octets arbitraires au milieu du flux. Les
 * ignorer produirait des blocs `q … Q` fantaisistes et des excisions à côté.
 */
function lexer(buf: Uint8Array): Token[] {
  const tokens: Token[] = []
  const n = buf.length
  let i = 0

  while (i < n) {
    const c = buf[i]

    if (estBlanc(c)) {
      i++
      continue
    }

    // Commentaire jusqu'à la fin de ligne.
    if (c === 0x25) {
      while (i < n && buf[i] !== 0x0a && buf[i] !== 0x0d) i++
      continue
    }

    const debut = i

    // Nom : /Nom, avec échappements #xx.
    if (c === 0x2f) {
      i++
      let v = ''
      while (i < n && estRegulier(buf[i])) {
        if (buf[i] === 0x23 && i + 2 < n) {
          const h = latin1(buf, i + 1, i + 3)
          if (HEX.includes(h[0]) && HEX.includes(h[1])) {
            v += String.fromCharCode(parseInt(h, 16))
            i += 3
            continue
          }
        }
        v += String.fromCharCode(buf[i])
        i++
      }
      tokens.push({ k: 'name', s: debut, e: i, v })
      continue
    }

    // Chaîne littérale ( … ), parenthèses imbriquées et échappements.
    if (c === 0x28) {
      i++
      let profondeur = 1
      let v = ''
      while (i < n && profondeur > 0) {
        const d = buf[i]
        if (d === 0x5c) {
          const suivant = buf[i + 1]
          i += 2
          switch (suivant) {
            case 0x6e:
              v += '\n'
              break
            case 0x72:
              v += '\r'
              break
            case 0x74:
              v += '\t'
              break
            case 0x62:
              v += '\b'
              break
            case 0x66:
              v += '\f'
              break
            case 0x0a:
              break
            case 0x0d:
              if (buf[i] === 0x0a) i++
              break
            default:
              if (suivant >= 0x30 && suivant <= 0x37) {
                let oct = String.fromCharCode(suivant)
                while (oct.length < 3 && buf[i] >= 0x30 && buf[i] <= 0x37) {
                  oct += String.fromCharCode(buf[i])
                  i++
                }
                v += String.fromCharCode(parseInt(oct, 8) & 0xff)
              } else if (suivant !== undefined) {
                v += String.fromCharCode(suivant)
              }
          }
          continue
        }
        if (d === 0x28) profondeur++
        else if (d === 0x29) {
          profondeur--
          if (profondeur === 0) {
            i++
            break
          }
        }
        v += String.fromCharCode(d)
        i++
      }
      tokens.push({ k: 'str', s: debut, e: i, v })
      continue
    }

    // << ouvrant, ou chaîne hexadécimale.
    if (c === 0x3c) {
      if (buf[i + 1] === 0x3c) {
        i += 2
        tokens.push({ k: '<<', s: debut, e: i, v: '<<' })
        continue
      }
      i++
      let hex = ''
      while (i < n && buf[i] !== 0x3e) {
        const ch = String.fromCharCode(buf[i])
        if (HEX.includes(ch)) hex += ch
        i++
      }
      if (i < n) i++
      if (hex.length % 2 === 1) hex += '0'
      let v = ''
      for (let k = 0; k < hex.length; k += 2) v += String.fromCharCode(parseInt(hex.slice(k, k + 2), 16))
      tokens.push({ k: 'hex', s: debut, e: i, v })
      continue
    }

    if (c === 0x3e) {
      if (buf[i + 1] === 0x3e) {
        i += 2
        tokens.push({ k: '>>', s: debut, e: i, v: '>>' })
      } else i++
      continue
    }

    if (c === 0x5b || c === 0x5d || c === 0x7b || c === 0x7d) {
      i++
      tokens.push({
        k: String.fromCharCode(c) as TokenKind,
        s: debut,
        e: i,
        v: String.fromCharCode(c),
      })
      continue
    }

    if (c === 0x29) {
      // Parenthèse fermante orpheline : flux abîmé, on avance.
      i++
      continue
    }

    // Nombre.
    if ((c >= 0x30 && c <= 0x39) || c === 0x2b || c === 0x2d || c === 0x2e) {
      i++
      while (i < n && ((buf[i] >= 0x30 && buf[i] <= 0x39) || buf[i] === 0x2e || buf[i] === 0x2d || buf[i] === 0x2b)) i++
      tokens.push({ k: 'num', s: debut, e: i, v: latin1(buf, debut, i) })
      continue
    }

    // Mot-clé ou opérateur.
    while (i < n && estRegulier(buf[i])) i++
    if (i === debut) {
      i++
      continue
    }
    const mot = latin1(buf, debut, i)
    if (mot === 'BI') {
      i = finImageEnLigne(buf, i)
      tokens.push({ k: 'op', s: debut, e: i, v: 'BI' })
      continue
    }
    tokens.push({ k: 'op', s: debut, e: i, v: mot })
  }

  return tokens
}

/**
 * Fin d'une image en ligne : après `ID` vient du binaire brut qu'aucune règle
 * lexicale ne borne, seul le marqueur `EI` isolé y met un terme.
 */
function finImageEnLigne(buf: Uint8Array, depuis: number): number {
  const n = buf.length
  let i = depuis
  while (i < n - 1) {
    if (buf[i] === 0x49 && buf[i + 1] === 0x44 && (i === 0 || !estRegulier(buf[i - 1]))) {
      i += 2
      break
    }
    i++
  }
  i++ // l'unique blanc qui suit ID fait partie du délimiteur
  while (i < n - 1) {
    if (
      buf[i] === 0x45 &&
      buf[i + 1] === 0x49 &&
      estBlanc(buf[i - 1]) &&
      (i + 2 >= n || !estRegulier(buf[i + 2]))
    ) {
      return i + 2
    }
    i++
  }
  return n
}

/* ------------------------------------------------------------------ */
/* Regroupement en opérandes puis en opérations                        */
/* ------------------------------------------------------------------ */

type GroupKind = 'num' | 'name' | 'str' | 'hex' | 'array' | 'dict' | 'other'

interface Group {
  kind: GroupKind
  s: number
  e: number
  v: string
  children?: Group[]
}

interface Operation {
  op: string
  /** Début du premier opérande, ou de l'opérateur si aucun. */
  opS: number
  /** Fin de l'opérateur, exclue. */
  opE: number
  groups: Group[]
}

/**
 * Assemble les lexèmes en opérations « opérandes + opérateur ».
 *
 * Tableaux et dictionnaires deviennent UN opérande porteur de ses enfants :
 * c'est ce qui permet de retrouver `<</Subtype /Watermark>>` derrière un `BDC`
 * et les chaînes d'un `[(A) -30 (B)] TJ` sans re-analyser du texte brut.
 */
function operations(tokens: Token[], buf: Uint8Array): Operation[] {
  const ops: Operation[] = []
  let groups: Group[] = []
  let i = 0

  const conteneur = (ouvrant: '[' | '<<'): Group => {
    const fermant: TokenKind = ouvrant === '[' ? ']' : '>>'
    const debut = tokens[i].s
    i++
    const children: Group[] = []
    while (i < tokens.length && tokens[i].k !== fermant) children.push(groupe())
    const fin = i < tokens.length ? tokens[i].e : (tokens[tokens.length - 1]?.e ?? debut)
    if (i < tokens.length) i++
    return {
      kind: ouvrant === '[' ? 'array' : 'dict',
      s: debut,
      e: fin,
      v: latin1(buf, debut, fin),
      children,
    }
  }

  const groupe = (): Group => {
    const t = tokens[i]
    if (t.k === '[' || t.k === '<<') return conteneur(t.k)
    i++
    if (t.k === 'num' || t.k === 'name' || t.k === 'str' || t.k === 'hex') {
      return { kind: t.k, s: t.s, e: t.e, v: t.v }
    }
    return { kind: 'other', s: t.s, e: t.e, v: t.v }
  }

  while (i < tokens.length) {
    const t = tokens[i]
    if (t.k === 'op') {
      ops.push({ op: t.v, opS: groups[0]?.s ?? t.s, opE: t.e, groups })
      groups = []
      i++
      continue
    }
    groups.push(groupe())
  }

  return ops
}

/* ------------------------------------------------------------------ */
/* Signature normalisée d'un bloc                                      */
/* ------------------------------------------------------------------ */

/**
 * Neutralise les suffixes aléatoires des noms de ressources.
 *
 * pdf-lib — donc l'outil Filigrane de VellumPDF — nomme la police et l'état
 * graphique de CHAQUE appel `/Helvetica-9742682568`, `/GS-2000805986`, avec un
 * suffixe tiré au hasard par page. Sans cette normalisation, trois pages
 * portant rigoureusement le même filigrane produiraient trois signatures
 * différentes et la passe « bloc répété » ne verrait jamais rien.
 */
const nomCanonique = (nom: string): string => nom.replace(/[-_]\d{4,}$/, '')

function signatureGroupe(g: Group): string {
  switch (g.kind) {
    case 'num': {
      const x = Number(g.v)
      return Number.isFinite(x) ? String(Math.round(x)) : g.v
    }
    case 'name':
      return `/${nomCanonique(g.v)}`
    case 'str':
    case 'hex':
      return `s(${g.v})`
    case 'array':
      return `[${(g.children ?? []).map(signatureGroupe).join(' ')}]`
    case 'dict':
      return `d(${g.v.replace(/\s+/g, ' ').replace(/\/([^\s/<>[\]()]+)/g, (_, nom: string) => `/${nomCanonique(nom)}`)})`
    default:
      return g.v.replace(/\s+/g, ' ')
  }
}

/** Forme normalisée d'une suite d'opérations : blancs réduits, nombres arrondis. */
function signature(ops: Operation[], de: number, a: number): string {
  const parts: string[] = []
  for (let k = de; k < a; k++) {
    for (const g of ops[k].groups) parts.push(signatureGroupe(g))
    parts.push(ops[k].op)
  }
  return parts.join(' ')
}

/* ------------------------------------------------------------------ */
/* Extraction du texte affiché                                         */
/* ------------------------------------------------------------------ */

/**
 * Les polices composites encodent chaque caractère sur deux octets ; lus un par
 * un, « CONFIDENTIEL » devient « \0C\0O\0N… ». Un octet nul sur deux signe cet
 * encodage et permet de rendre le libellé lisible plutôt que de l'abandonner.
 */
function peutEtreUtf16(s: string): string {
  if (s.length < 2 || s.length % 2 !== 0) return s
  for (let i = 0; i < s.length; i += 2) if (s.charCodeAt(i) !== 0) return s
  let out = ''
  for (let i = 1; i < s.length; i += 2) out += s[i]
  return out
}

function lisible(s: string): boolean {
  const t = s.trim()
  if (!t) return false
  let bons = 0
  for (const ch of t) {
    const c = ch.codePointAt(0) ?? 0
    if (c === 9 || c === 10 || c === 13 || (c >= 32 && c !== 127)) bons++
  }
  return bons / [...t].length >= 0.7
}

/** Texte affiché par une suite d'opérations, tronqué et nettoyé. */
function texteAffiche(ops: Operation[], de: number, a: number): string {
  let out = ''
  for (let k = de; k < a && out.length <= LONGUEUR_MAX_LIBELLE * 2; k++) {
    const o = ops[k]
    const dernier = o.groups[o.groups.length - 1]
    if (!dernier) continue
    if ((o.op === 'Tj' || o.op === "'" || o.op === '"') && (dernier.kind === 'str' || dernier.kind === 'hex')) {
      out += dernier.v
    } else if (o.op === 'TJ' && dernier.kind === 'array') {
      for (const enfant of dernier.children ?? []) {
        if (enfant.kind === 'str' || enfant.kind === 'hex') out += enfant.v
      }
    }
  }
  const propre = peutEtreUtf16(out).replace(/\s+/g, ' ').trim()
  if (!propre || !lisible(propre)) return ''
  return propre.length > LONGUEUR_MAX_LIBELLE ? '' : propre
}

/** Noms des XObjects appelés par une suite d'opérations. */
function xobjetsAppeles(ops: Operation[], de: number, a: number): string[] {
  const out: string[] = []
  for (let k = de; k < a; k++) {
    const o = ops[k]
    const dernier = o.groups[o.groups.length - 1]
    if (o.op === 'Do' && dernier?.kind === 'name') out.push(dernier.v)
  }
  return out
}

/* ------------------------------------------------------------------ */
/* Résolution des ressources                                           */
/* ------------------------------------------------------------------ */

/** /Resources d'une page, héritées du nœud parent si la page n'en porte pas. */
function ressources(doc: PDFDocument, page: PDFPage): PDFDict | null {
  const ctx = doc.context
  let noeud: PDFDict | undefined = page.node
  for (let i = 0; i < 32 && noeud; i++) {
    const res = ctx.lookup(noeud.get(PDFName.of('Resources')))
    if (res instanceof PDFDict) return res
    const parent: unknown = ctx.lookup(noeud.get(PDFName.of('Parent')))
    noeud = parent instanceof PDFDict ? parent : undefined
  }
  return null
}

function sousDictionnaire(doc: PDFDocument, dict: PDFDict | null, cle: string): PDFDict | null {
  if (!dict) return null
  const v = doc.context.lookup(dict.get(PDFName.of(cle)))
  return v instanceof PDFDict ? v : null
}

function texteDe(v: unknown): string {
  if (v instanceof PDFString || v instanceof PDFHexString) {
    try {
      return v.decodeText()
    } catch {
      return ''
    }
  }
  return ''
}

/**
 * Groupes de contenu optionnel dont le nom trahit un filigrane.
 * Clé = référence sous forme textuelle (« 12 0 R »), valeur = nom affiché.
 */
function calquesFiligrane(doc: PDFDocument): Map<string, string> {
  const ctx = doc.context
  const sortie = new Map<string, string>()
  const props = ctx.lookup(doc.catalog.get(PDFName.of('OCProperties')))
  if (!(props instanceof PDFDict)) return sortie
  const ocgs = ctx.lookup(props.get(PDFName.of('OCGs')))
  if (!(ocgs instanceof PDFArray)) return sortie

  for (const el of ocgs.asArray()) {
    if (!(el instanceof PDFRef)) continue
    const d = ctx.lookup(el)
    if (!(d instanceof PDFDict)) continue
    const nom = texteDe(ctx.lookup(d.get(PDFName.of('Name'))))
    if (nom && MOTS_FILIGRANE.test(nom)) sortie.set(el.toString(), nom)
  }
  return sortie
}

/**
 * Déplie une entrée /OC : soit un groupe (OCG) directement, soit un
 * dictionnaire d'appartenance (OCMD) qui en cite un ou plusieurs.
 */
function refsDuContenuOptionnel(doc: PDFDocument, valeur: unknown): PDFRef[] {
  const ctx = doc.context
  if (!(valeur instanceof PDFRef)) return []
  const d = ctx.lookup(valeur)
  if (!(d instanceof PDFDict)) return []
  const type = d.get(PDFName.of('Type'))
  if (type instanceof PDFName && type.asString() === '/OCMD') {
    const ocgs = d.get(PDFName.of('OCGs'))
    if (ocgs instanceof PDFRef) return [ocgs]
    const tableau = ctx.lookup(ocgs)
    if (tableau instanceof PDFArray) {
      return tableau.asArray().filter((x): x is PDFRef => x instanceof PDFRef)
    }
    return []
  }
  return [valeur]
}

/* ------------------------------------------------------------------ */
/* Analyse d'une page                                                  */
/* ------------------------------------------------------------------ */

interface TrouvaillePage {
  artefacts: { s: number; e: number; label: string }[]
  calques: { s: number; e: number; label: string }[]
  blocs: { s: number; e: number; sig: string; label: string; oblique: boolean }[]
  appels: { s: number; e: number; cle: string; nom: string; calque: string | null }[]
}

const VIDE: TrouvaillePage = { artefacts: [], calques: [], blocs: [], appels: [] }

function analyserPage(
  doc: PDFDocument,
  page: PDFPage,
  buf: Uint8Array,
  calquesConnus: Map<string, string>,
): TrouvaillePage {
  const ops = operations(lexer(buf), buf)
  const res = ressources(doc, page)
  const proprietes = sousDictionnaire(doc, res, 'Properties')
  const xobjets = sousDictionnaire(doc, res, 'XObject')

  const trouvaille: TrouvaillePage = { artefacts: [], calques: [], blocs: [], appels: [] }

  /* --- contenu marqué : /Artifact et /OC ------------------------------ */
  const pileMarquee: { debut: number; index: number; tag: string; props: Group | undefined }[] = []
  /* --- blocs q … Q ---------------------------------------------------- */
  const pileEtat: { debut: number; index: number }[] = []

  for (let k = 0; k < ops.length; k++) {
    const o = ops[k]

    if (o.op === 'BDC' || o.op === 'BMC') {
      const attendus = o.op === 'BDC' ? 2 : 1
      const premier = o.groups.length >= attendus ? o.groups[o.groups.length - attendus] : undefined
      const tag = premier?.kind === 'name' ? premier.v : ''
      pileMarquee.push({
        debut: premier?.s ?? o.opS,
        index: k,
        tag,
        props: o.op === 'BDC' ? o.groups[o.groups.length - 1] : undefined,
      })
      continue
    }

    if (o.op === 'EMC') {
      const bloc = pileMarquee.pop()
      if (!bloc) continue
      const label = texteAffiche(ops, bloc.index + 1, k)
      if (bloc.tag === 'Artifact' && estArtefactFiligrane(bloc.props)) {
        trouvaille.artefacts.push({ s: bloc.debut, e: o.opE, label })
      } else if (bloc.tag === 'OC') {
        const nom = nomCalque(doc, proprietes, bloc.props, calquesConnus)
        if (nom) trouvaille.calques.push({ s: bloc.debut, e: o.opE, label: label || nom })
      }
      continue
    }

    if (o.op === 'q') {
      pileEtat.push({ debut: o.opS, index: k })
      continue
    }

    if (o.op === 'Q') {
      const bloc = pileEtat.pop()
      if (!bloc || pileEtat.length > 0) continue
      const label = texteAffiche(ops, bloc.index + 1, k)
      const dessins = xobjetsAppeles(ops, bloc.index + 1, k)
      if (label || dessins.length > 0) {
        trouvaille.blocs.push({
          s: bloc.debut,
          e: o.opE,
          sig: signature(ops, bloc.index, k + 1) + empreintes(doc, xobjets, dessins),
          label: label || dessins[0] || '',
          oblique: !!label && estOblique(ops, bloc.index, k),
        })
      }
      continue
    }

    if (o.op === 'Do') {
      const dernier = o.groups[o.groups.length - 1]
      if (dernier?.kind !== 'name' || !xobjets) continue
      const ref = xobjets.get(PDFName.of(dernier.v))
      if (!(ref instanceof PDFRef)) continue
      const objet = doc.context.lookup(ref)
      const dictXObjet = objet instanceof PDFRawStream ? objet.dict : null
      const calque = dictXObjet
        ? refsDuContenuOptionnel(doc, dictXObjet.get(PDFName.of('OC')))
            .map((r) => calquesConnus.get(r.toString()))
            .find((nom): nom is string => !!nom) ?? null
        : null
      trouvaille.appels.push({ s: dernier.s, e: o.opE, cle: ref.toString(), nom: dernier.v, calque })
    }
  }

  return trouvaille
}

/** Vrai si le bloc incline ce qu'il dessine : ni droit, ni en quart de tour. */
function estOblique(ops: Operation[], de: number, a: number): boolean {
  for (let k = de; k < a; k++) {
    const o = ops[k]
    if ((o.op !== 'cm' && o.op !== 'Tm') || o.groups.length < 6) continue
    const [x, y] = o.groups.slice(-6).map((g) => Math.abs(Number(g.v)))
    if (Math.min(x, y) > 0.15 * Math.hypot(x, y)) return true
  }
  return false
}

/**
 * Ce que dessinent réellement les XObjects d'un bloc, pour compléter sa
 * signature. Un scanner pose chaque page par le même bloc — `q … /Im0 Do Q` —
 * avec une image différente derrière le même nom : sans cette empreinte, la
 * page scannée elle-même passait pour un filigrane et l'outil proposait de
 * l'effacer (constaté le 16.12.2026). Deux copies du même logo, même rangées
 * sous deux références, gardent la même empreinte.
 */
function empreintes(doc: PDFDocument, xobjets: PDFDict | null, noms: string[]): string {
  let sortie = ''
  for (const nom of noms) {
    const objet = doc.context.lookup(xobjets?.get(PDFName.of(nom)))
    if (!(objet instanceof PDFRawStream)) continue
    const octets = objet.contents
    // Au plus ~4000 octets lus, répartis sur tout le flux : assez pour séparer
    // deux pages, sans parcourir des mégaoctets d'image.
    const pas = Math.max(1, Math.floor(octets.length / 4000))
    let h = 0x811c9dc5
    for (let i = 0; i < octets.length; i += pas) h = Math.imul(h ^ octets[i], 0x01000193)
    sortie += `|${octets.length}:${h >>> 0}`
  }
  return sortie
}

/** Un artefact n'est un filigrane que si sa liste de propriétés le dit. */
function estArtefactFiligrane(props: Group | undefined): boolean {
  if (!props) return false
  if (props.kind === 'dict') return /\/Subtype\s*\/Watermark\b/.test(props.v)
  // Une propriété nommée pointe vers /Properties ; le nom lui-même suffit
  // rarement, mais quand il annonce le filigrane, autant le croire.
  return props.kind === 'name' && MOTS_FILIGRANE.test(props.v)
}

/** Nom du calque désigné par les propriétés d'un `/OC … BDC`, s'il est suspect. */
function nomCalque(
  doc: PDFDocument,
  proprietes: PDFDict | null,
  props: Group | undefined,
  calquesConnus: Map<string, string>,
): string | null {
  if (!props) return null
  if (props.kind === 'name') {
    const brut = proprietes?.get(PDFName.of(props.v))
    for (const ref of refsDuContenuOptionnel(doc, brut)) {
      const nom = calquesConnus.get(ref.toString())
      if (nom) return nom
    }
    return MOTS_FILIGRANE.test(props.v) ? props.v : null
  }
  if (props.kind === 'dict') {
    const m = props.v.match(/\/Name\s*\(([^)]*)\)/)
    if (m && MOTS_FILIGRANE.test(m[1])) return m[1]
  }
  return null
}

/* ------------------------------------------------------------------ */
/* Annotations                                                         */
/* ------------------------------------------------------------------ */

interface AnnotationTrouvee {
  pageIndex: number
  annotIndex: number
  subtype: 'Watermark' | 'Stamp'
  label: string
}

function annotationsFiligrane(doc: PDFDocument, page: PDFPage, pageIndex: number): AnnotationTrouvee[] {
  const ctx = doc.context
  const annots = ctx.lookup(page.node.get(PDFName.of('Annots')))
  if (!(annots instanceof PDFArray)) return []

  const sortie: AnnotationTrouvee[] = []
  annots.asArray().forEach((el, index) => {
    const d = ctx.lookup(el)
    if (!(d instanceof PDFDict)) return
    const st = d.get(PDFName.of('Subtype'))
    if (!(st instanceof PDFName)) return
    const nom = st.asString().replace(/^\//, '')
    if (nom !== 'Watermark' && nom !== 'Stamp') return
    const label =
      texteDe(ctx.lookup(d.get(PDFName.of('Contents')))) ||
      texteDe(ctx.lookup(d.get(PDFName.of('T')))) ||
      nomDuTampon(ctx.lookup(d.get(PDFName.of('Name'))))
    sortie.push({ pageIndex, annotIndex: index, subtype: nom, label: label.trim() })
  })
  return sortie
}

const nomDuTampon = (v: unknown): string =>
  v instanceof PDFName ? v.asString().replace(/^\//, '') : ''

/* ------------------------------------------------------------------ */
/* Analyse du document                                                 */
/* ------------------------------------------------------------------ */

/**
 * Repère les filigranes d'un document et renvoie des candidats cochables.
 *
 * Aucun retrait n'a lieu ici : les décalages consignés dans `spans` se
 * rapportent au contenu concaténé des mêmes octets, si bien que
 * `retirerFiligranes` doit être appelé sur EXACTEMENT le même fichier.
 */
export async function analyserFiligranes(bytes: Uint8Array): Promise<WatermarkAnalysis> {
  const doc = await loadPdf(bytes)
  const pages = doc.getPages()
  const pageCount = pages.length
  const calquesConnus = calquesFiligrane(doc)

  const parPage: TrouvaillePage[] = []
  const annotations: AnnotationTrouvee[] = []

  for (let i = 0; i < pageCount; i++) {
    annotations.push(...annotationsFiligrane(doc, pages[i], i))
    const buf = contenuConcatene(fluxDeContenu(doc, pages[i]))
    if (!buf) {
      parPage.push(VIDE)
      continue
    }
    try {
      parPage.push(analyserPage(doc, pages[i], buf, calquesConnus))
    } catch {
      // Flux trop tordu pour le lexeur : la page est ignorée, pas le document.
      parPage.push(VIDE)
    }
  }

  const candidats: WatermarkCandidate[] = []

  /* --- 1. annotations, groupées par sous-type et libellé --------------- */
  const parCle = new Map<string, AnnotationTrouvee[]>()
  for (const a of annotations) {
    const cle = `${a.subtype} ${a.label}`
    const liste = parCle.get(cle)
    if (liste) liste.push(a)
    else parCle.set(cle, [a])
  }
  let n = 0
  for (const liste of parCle.values()) {
    candidats.push({
      id: `ann-${n++}`,
      kind: 'annotation',
      label: liste[0].label,
      pages: pagesTriees(liste.map((a) => a.pageIndex)),
      spans: [],
      annotations: liste.map((a) => ({ pageIndex: a.pageIndex, annotIndex: a.annotIndex })),
    })
  }

  /* --- 2 à 5. spans, par priorité décroissante ------------------------- */
  const reserve = new Map<number, { s: number; e: number }[]>()

  const deposer = (
    kind: WatermarkKind,
    prefixe: string,
    groupes: Map<string, { label: string; spans: WatermarkSpan[] }>,
  ) => {
    let k = 0
    for (const g of groupes.values()) {
      const retenus = g.spans.filter((sp) => reserver(reserve, sp))
      if (retenus.length === 0) continue
      candidats.push({
        id: `${prefixe}-${k++}`,
        kind,
        label: g.label,
        pages: pagesTriees(retenus.map((sp) => sp.pageIndex)),
        spans: retenus,
        annotations: [],
      })
    }
  }

  // 2. artefacts marqués.
  const artefacts = new Map<string, { label: string; spans: WatermarkSpan[] }>()
  parPage.forEach((t, pageIndex) => {
    for (const a of t.artefacts) grouper(artefacts, a.label, a.label, { pageIndex, start: a.s, end: a.e })
  })
  deposer('artifact', 'art', artefacts)

  // 3. contenu optionnel : blocs marqués + XObjects portant un /OC suspect.
  const calques = new Map<string, { label: string; spans: WatermarkSpan[] }>()
  parPage.forEach((t, pageIndex) => {
    for (const c of t.calques) grouper(calques, c.label, c.label, { pageIndex, start: c.s, end: c.e })
    for (const a of t.appels) {
      if (a.calque) grouper(calques, a.calque, a.calque, { pageIndex, start: a.s, end: a.e })
    }
  })
  deposer('optional-content', 'oc', calques)

  // 4. blocs répétés. Sur un document d'une seule page, « présent sur 80 % des
  //    pages » ne distingue plus rien : on ne retient alors que le texte écrit en
  //    travers, qui n'a pas d'autre usage courant que la mention « Brouillon ».
  if (pageCount === 1) {
    const obliques = new Map<string, { label: string; spans: WatermarkSpan[] }>()
    for (const b of parPage[0].blocs) {
      if (b.oblique) grouper(obliques, b.label, b.label, { pageIndex: 0, start: b.s, end: b.e })
    }
    deposer('repeated-block', 'rep', obliques)
  }
  if (pageCount >= 2) {
    const parSignature = new Map<string, { label: string; pages: Set<number>; spans: WatermarkSpan[] }>()
    parPage.forEach((t, pageIndex) => {
      for (const b of t.blocs) {
        const entree = parSignature.get(b.sig) ?? { label: b.label, pages: new Set<number>(), spans: [] }
        entree.pages.add(pageIndex)
        entree.spans.push({ pageIndex, start: b.s, end: b.e })
        if (!entree.label && b.label) entree.label = b.label
        parSignature.set(b.sig, entree)
      }
    })
    const repetes = new Map<string, { label: string; spans: WatermarkSpan[] }>()
    let k = 0
    for (const [sig, e] of parSignature) {
      if (e.pages.size / pageCount < SEUIL_OMNIPRESENCE) continue
      repetes.set(`${k++} ${sig}`, { label: e.label, spans: e.spans })
    }
    deposer('repeated-block', 'rep', repetes)
  }

  // 5. XObjects omniprésents.
  if (pageCount >= 2) {
    const parRef = new Map<string, { label: string; pages: Set<number>; spans: WatermarkSpan[] }>()
    parPage.forEach((t, pageIndex) => {
      for (const a of t.appels) {
        if (a.calque) continue
        const entree = parRef.get(a.cle) ?? { label: a.nom, pages: new Set<number>(), spans: [] }
        entree.pages.add(pageIndex)
        entree.spans.push({ pageIndex, start: a.s, end: a.e })
        parRef.set(a.cle, entree)
      }
    })
    const omnipresents = new Map<string, { label: string; spans: WatermarkSpan[] }>()
    for (const [cle, e] of parRef) {
      if (e.pages.size / pageCount < SEUIL_OMNIPRESENCE) continue
      omnipresents.set(cle, { label: e.label, spans: e.spans })
    }
    deposer('xobject', 'xo', omnipresents)
  }

  return { pageCount, candidates: candidats }
}

function grouper(
  cible: Map<string, { label: string; spans: WatermarkSpan[] }>,
  cle: string,
  label: string,
  span: WatermarkSpan,
): void {
  const entree = cible.get(cle) ?? { label, spans: [] }
  entree.spans.push(span)
  cible.set(cle, entree)
}

const pagesTriees = (indices: number[]): number[] => [...new Set(indices)].sort((a, b) => a - b)

/**
 * Réserve un intervalle pour le premier candidat qui le revendique.
 *
 * Un même dessin est souvent vu par deux passes à la fois — l'artefact marqué
 * `/Artifact … BDC` niché dans un `q … Q` lui-même répété sur toutes les pages.
 * Sans arbitrage, l'utilisateur verrait deux cases pour un seul filigrane et
 * pourrait exciser deux fois les mêmes octets. La priorité va à la passe la
 * plus fiable, qui est aussi celle qui s'exécute en premier.
 */
function reserver(reserve: Map<number, { s: number; e: number }[]>, span: WatermarkSpan): boolean {
  const liste = reserve.get(span.pageIndex) ?? []
  if (liste.some((r) => span.start < r.e && r.s < span.end)) return false
  liste.push({ s: span.start, e: span.end })
  reserve.set(span.pageIndex, liste)
  return true
}

/* ------------------------------------------------------------------ */
/* Retrait                                                             */
/* ------------------------------------------------------------------ */

/**
 * Retire les candidats fournis et renvoie le PDF modifié.
 *
 * `bytes` DOIT être le fichier analysé : les décalages consignés dans les
 * candidats désignent des octets précis du contenu décodé.
 */
export async function retirerFiligranes(
  bytes: Uint8Array,
  candidats: WatermarkCandidate[],
): Promise<Uint8Array> {
  const doc = await loadPdf(bytes)
  const ctx = doc.context
  const pages = doc.getPages()

  /* --- annotations ----------------------------------------------------- */
  const annotsParPage = new Map<number, number[]>()
  for (const c of candidats) {
    for (const a of c.annotations) {
      const liste = annotsParPage.get(a.pageIndex) ?? []
      liste.push(a.annotIndex)
      annotsParPage.set(a.pageIndex, liste)
    }
  }
  for (const [pageIndex, indices] of annotsParPage) {
    const page = pages[pageIndex]
    if (!page) continue
    const annots = ctx.lookup(page.node.get(PDFName.of('Annots')))
    if (!(annots instanceof PDFArray)) continue
    // Décroissant : retirer l'indice 2 avant l'indice 5 décalerait le second.
    for (const i of [...new Set(indices)].sort((a, b) => b - a)) {
      if (i < annots.size()) annots.remove(i)
    }
    if (annots.size() === 0) page.node.delete(PDFName.of('Annots'))
  }

  /* --- spans ------------------------------------------------------------ */
  const spansParPage = new Map<number, { s: number; e: number }[]>()
  for (const c of candidats) {
    for (const sp of c.spans) {
      const liste = spansParPage.get(sp.pageIndex) ?? []
      liste.push({ s: sp.start, e: sp.end })
      spansParPage.set(sp.pageIndex, liste)
    }
  }

  // Un flux de contenu partagé par deux pages ne doit pas être supprimé quand
  // une seule des deux est réécrite : on compte les usages avant de toucher.
  const usages = new Map<string, number>()
  for (const page of pages) {
    for (const p of fluxDeContenu(doc, page)) {
      if (p.ref) usages.set(p.ref.toString(), (usages.get(p.ref.toString()) ?? 0) + 1)
    }
  }

  for (const [pageIndex, spans] of spansParPage) {
    const page = pages[pageIndex]
    if (!page) continue
    const parts = fluxDeContenu(doc, page)
    const buf = contenuConcatene(parts)
    if (!buf) continue

    const nouveau = exciser(buf, spans)
    let flux: PDFRawStream
    try {
      flux = ctx.flateStream(nouveau)
    } catch {
      // Un flux non compressé reste parfaitement valide : mieux vaut un PDF
      // un peu plus lourd qu'un échec.
      flux = ctx.stream(nouveau)
    }
    page.node.set(PDFName.of('Contents'), ctx.register(flux))

    for (const p of parts) {
      if (p.ref && usages.get(p.ref.toString()) === 1) ctx.delete(p.ref)
    }
  }

  return savePdf(doc)
}

/**
 * Recopie le tampon en sautant les intervalles indiqués.
 *
 * Les intervalles sont fusionnés d'abord : deux candidats cochés peuvent se
 * chevaucher partiellement, et une double excision décalerait tout le reste.
 * Hors de ces intervalles, pas un octet n'est modifié — c'est la condition pour
 * que les opérateurs voisins restent exactement ce que le producteur a écrit.
 */
function exciser(buf: Uint8Array, spans: { s: number; e: number }[]): Uint8Array {
  const bornes = spans
    .map((sp) => ({
      s: Math.max(0, Math.min(buf.length, sp.s)),
      e: Math.max(0, Math.min(buf.length, sp.e)),
    }))
    .filter((sp) => sp.e > sp.s)
    .sort((a, b) => a.s - b.s)

  const fusion: { s: number; e: number }[] = []
  for (const sp of bornes) {
    const dernier = fusion[fusion.length - 1]
    if (dernier && sp.s <= dernier.e) dernier.e = Math.max(dernier.e, sp.e)
    else fusion.push({ ...sp })
  }

  const retire = fusion.reduce((acc, f) => acc + (f.e - f.s), 0)
  const out = new Uint8Array(buf.length - retire)
  let o = 0
  let p = 0
  for (const f of fusion) {
    out.set(buf.subarray(p, f.s), o)
    o += f.s - p
    p = f.e
  }
  out.set(buf.subarray(p), o)
  return out
}
