/**
 * Markdown et texte brut → PDF.
 *
 * Le Markdown est découpé par `marked` (syntaxe GitHub : tableaux, listes de
 * tâches, texte barré, liens automatiques) puis composé avec le moteur de
 * mise en page des documents Office (lib/officeToPdf.ts) : titres devenus
 * signets, liens cliquables, blocs de code en police à chasse fixe, tableaux
 * avec ligne d'en-tête, citations avec filet. Le PDF contient du vrai texte.
 *
 * Rien n'est chargé depuis Internet : une image citée par une adresse web
 * n'est pas téléchargée (son texte de remplacement prend sa place) ; une
 * image citée par un chemin est reprise si elle a été déposée avec le fichier.
 */
import { Lexer } from 'marked'
import type { Token, Tokens } from 'marked'
import type { PDFDocument, PDFImage } from 'pdf-lib'
import {
  A4_H,
  A4_L,
  BLEU_LIEN,
  GRIS_GRILLE,
  NOIR,
  assainirTexte,
  dessinerTexte,
  garderEcritures,
  decoderEntites,
  fragmentDefaut,
  largeurTexte,
  largeurUtile,
  morceauTexte,
  necessiteNoto,
  notoDisponiblePour,
  nouvellePage,
  pageVide,
  paragrapheVide,
  rendreParagraphe,
  rendreTableau,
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
  Paragraphe,
  Polices,
  RgbFn,
} from './officeToPdf'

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

/* ------------------------------------------------------------------ */
/* Page                                                                 */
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
  // Les numéros de page occupent le bas : un peu plus de marge en dessous.
  return { largeur, hauteur, margeG: marge, margeD: marge, margeH: marge, margeB: m.numeros ? Math.max(marge, 44) : marge }
}

function contexte(args: ArgsTexte): Contexte {
  const cadre = cadreDe(args.miseEnPage)
  return {
    doc: args.doc,
    pol: args.pol,
    cadre,
    page: args.doc.addPage([cadre.largeur, cadre.hauteur]),
    y: cadre.hauteur - cadre.margeH,
    rgb: args.rgb,
    titres: args.collecte.titres,
    liens: args.collecte.liens,
  }
}

/* ------------------------------------------------------------------ */
/* Texte préformaté (bloc de code, texte brut)                          */
/* ------------------------------------------------------------------ */

const FOND_CODE: Couleur = { r: 0.955, g: 0.953, b: 0.945 }

/**
 * Rend un texte ligne par ligne en gardant les espaces (indentation, tableaux
 * en ASCII). Une ligne trop longue passe à la ligne suivante, sur un blanc
 * si possible ; le fond gris d'un bloc de code suit les sauts de page.
 */
function rendrePreformate(ctx: Contexte, texte: string, f: Fragment, fond?: Couleur, retrait = 0): void {
  // Un seul bloc préformaté = une seule police : s'il contient au moins un
  // caractère hors WinAnsi couvert par Noto, tout le bloc bascule sur la
  // police Noto de la même famille (voir `Fragment.secoursNoto`) plutôt que
  // de mélanger deux fontes dans un même bloc de code.
  const notoOk = necessiteNoto(texte) && notoDisponiblePour(ctx.pol, f.famille ?? 'sans', f.gras, f.italique)
  const fEff: Fragment = notoOk ? { ...f, secoursNoto: true } : f
  const pad = fond ? 6 : 0
  const x = ctx.cadre.margeG + retrait
  const largeur = largeurUtile(ctx.cadre) - retrait
  const max = largeur - pad * 2
  const hLigne = fEff.taille * 1.3
  const mesure = (s: string) => largeurTexte(ctx.pol, fEff, s)

  // Découpe en lignes visuelles.
  const lignes: string[] = []
  for (const brute of texte.replace(/\r\n?/g, '\n').split('\n')) {
    const ligne = assainirTexte(brute.replace(/\t/g, '    '), notoOk, garderEcritures(ctx.pol)).texte
    if (ligne.includes('\f')) {
      for (const [i, morceau] of ligne.split('\f').entries()) {
        if (i > 0) lignes.push('\f')
        if (morceau) lignes.push(morceau)
      }
      continue
    }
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
    if (lignes[i] === '\f') {
      if (!pageVide(ctx)) nouvellePage(ctx)
      i++
      continue
    }
    if (ctx.y - hLigne < ctx.cadre.margeB) {
      nouvellePage(ctx)
      ctx.y -= pad
    }
    // Lignes qui tiennent sur la page courante.
    let n = 0
    while (i + n < lignes.length && lignes[i + n] !== '\f' && ctx.y - (n + 1) * hLigne - pad >= ctx.cadre.margeB) n++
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
      if (t) dessinerTexte(ctx.page, ctx.pol, ctx.rgb, fEff, t, x + pad, ctx.y + fEff.taille * 0.28)
    }
    i += n
    ctx.y -= pad
    if (i < lignes.length && lignes[i] !== '\f') {
      nouvellePage(ctx)
      ctx.y -= pad
    }
  }
}

/* ------------------------------------------------------------------ */
/* Images                                                               */
/* ------------------------------------------------------------------ */

function base64VersOctets(b64: string): Uint8Array {
  const bin = atob(b64.replace(/\s+/g, ''))
  const o = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) o[i] = bin.charCodeAt(i)
  return o
}

/**
 * GIF, WEBP, SVG, BMP : pdf-lib ne sait embarquer que PNG et JPEG. Dans le
 * navigateur, l'image est redessinée dans un canevas et réencodée en PNG.
 */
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

function mimeDeNom(nom: string): string {
  const ext = nom.toLowerCase().split('.').pop() ?? ''
  return (
    { gif: 'image/gif', webp: 'image/webp', svg: 'image/svg+xml', bmp: 'image/bmp', avif: 'image/avif' }[ext] ??
    'application/octet-stream'
  )
}

interface EtatMd {
  ctx: Contexte
  args: ArgsTexte
  corps: number
  cache: Map<string, PDFImage | null>
  absentes: Set<string>
}

async function image(etat: EtatMd, href: string): Promise<PDFImage | null | 'distante'> {
  const deja = etat.cache.get(href)
  if (deja !== undefined) return deja
  let octets: Uint8Array | null = null
  let mime = 'application/octet-stream'
  const data = /^data:([^;,]+)(;base64)?,(.*)$/is.exec(href)
  if (data) {
    mime = data[1].toLowerCase()
    try {
      octets = data[2] ? base64VersOctets(data[3]) : new TextEncoder().encode(decodeURIComponent(data[3]))
    } catch {
      octets = null
    }
  } else if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//')) {
    return 'distante'
  } else {
    let chemin = href.split(/[?#]/)[0]
    try {
      chemin = decodeURIComponent(chemin)
    } catch {
      // Chemin déjà lisible.
    }
    const nom = chemin.split('/').pop()?.toLowerCase() ?? ''
    octets = etat.args.ressources?.get(chemin.toLowerCase().replace(/^\.\//, '')) ?? etat.args.ressources?.get(nom) ?? null
    mime = mimeDeNom(nom)
    if (!octets) {
      etat.absentes.add(nom || href)
      etat.cache.set(href, null)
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
  etat.cache.set(href, resultat)
  return resultat
}

/* ------------------------------------------------------------------ */
/* Contenu en ligne                                                     */
/* ------------------------------------------------------------------ */

const COULEUR_CODE: Couleur = { r: 0.45, g: 0.12, b: 0.2 }
const GRIS_TEXTE: Couleur = { r: 0.35, g: 0.35, b: 0.37 }

function texteSansBalises(html: string): string {
  return decoderEntites(
    html
      .replace(/<!--[\s\S]*?-->/g, '')
      .replace(/<(script|style)[\s\S]*?<\/\1>/gi, '')
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/<\/(p|div|li|h[1-6]|tr)>/gi, '\n')
      .replace(/<[^>]+>/g, ''),
  )
}

async function enLigne(etat: EtatMd, tokens: Token[] | undefined, f: Fragment, sortie: Morceau[]): Promise<void> {
  for (const t of tokens ?? []) {
    switch (t.type) {
      case 'text':
      case 'escape': {
        const tt = t as Tokens.Text
        if (tt.tokens && tt.tokens.length > 0) await enLigne(etat, tt.tokens, f, sortie)
        else sortie.push(morceauTexte(etat.args.pol, f, decoderEntites(tt.text)))
        break
      }
      case 'strong':
        await enLigne(etat, (t as Tokens.Strong).tokens, { ...f, gras: true }, sortie)
        break
      case 'em':
        await enLigne(etat, (t as Tokens.Em).tokens, { ...f, italique: true }, sortie)
        break
      case 'del':
        await enLigne(etat, (t as Tokens.Del).tokens, { ...f, barre: true }, sortie)
        break
      case 'codespan': {
        const fCode: Fragment = { ...f, famille: 'mono', taille: f.taille * 0.92, couleur: f.lien ? f.couleur : COULEUR_CODE, gras: false, italique: false }
        sortie.push(morceauTexte(etat.args.pol, fCode, decoderEntites((t as Tokens.Codespan).text)))
        break
      }
      case 'br':
        sortie.push({ k: 'br' })
        break
      case 'link': {
        const lien = t as Tokens.Link
        const cliquable = /^(https?:|mailto:)/i.test(lien.href)
        await enLigne(etat, lien.tokens, { ...f, couleur: BLEU_LIEN, souligne: true, ...(cliquable ? { lien: lien.href } : {}) }, sortie)
        break
      }
      case 'image': {
        const img = t as Tokens.Image
        const res = await image(etat, img.href)
        if (res && res !== 'distante') {
          sortie.push({ k: 'img', image: res, largeur: res.width * 0.75, hauteur: res.height * 0.75 })
        } else {
          if (res === 'distante') etat.args.avert.add('md.images-distantes')
          const alt = img.text.trim()
          sortie.push(morceauTexte(etat.args.pol, { ...f, italique: true, couleur: GRIS_TEXTE }, `[${alt || 'image'}]`))
        }
        break
      }
      case 'html': {
        const brut = (t as Tokens.HTML).text
        if (/^<br\s*\/?>$/i.test(brut.trim())) sortie.push({ k: 'br' })
        else {
          const texte = texteSansBalises(brut)
          if (texte.trim()) sortie.push(morceauTexte(etat.args.pol, f, texte))
          if (/<[a-z]/i.test(brut)) etat.args.avert.add('md.html')
        }
        break
      }
      case 'checkbox':
        break
      default: {
        const brut = (t as { text?: string }).text
        if (brut) sortie.push(morceauTexte(etat.args.pol, f, decoderEntites(brut)))
      }
    }
  }
}

/* ------------------------------------------------------------------ */
/* Blocs                                                                */
/* ------------------------------------------------------------------ */

/** Corps des titres, en multiples du corps de texte (H1 à H6). */
const ECHELLE_TITRES = [2, 1.55, 1.27, 1.1, 1, 0.95]

function fragmentBase(etat: EtatMd): Fragment {
  return { ...fragmentDefaut(etat.corps), famille: etat.args.miseEnPage.police }
}

function filet(ctx: Contexte, epaisseur = 0.6, couleur: Couleur = GRIS_GRILLE): void {
  ctx.page.drawLine({
    start: { x: ctx.cadre.margeG, y: ctx.y },
    end: { x: ctx.cadre.largeur - ctx.cadre.margeD, y: ctx.y },
    thickness: epaisseur,
    color: ctx.rgb(couleur.r, couleur.g, couleur.b),
  })
}

interface Imbrication {
  retrait: number
  citation: boolean
  serre: boolean
}

async function paragraphe(etat: EtatMd, tokens: Token[] | undefined, imb: Imbrication, reglage?: (p: Paragraphe) => void): Promise<Paragraphe> {
  const p = paragrapheVide()
  const f = fragmentBase(etat)
  if (imb.citation) f.couleur = GRIS_TEXTE
  await enLigne(etat, tokens, f, p.morceaux)
  p.retrait = imb.retrait
  p.interligne = 1.35
  p.espaceApres = imb.serre ? 2 : etat.corps * 0.7
  if (imb.citation) p.filet = { r: 0.8, g: 0.8, b: 0.8 }
  reglage?.(p)
  if (p.morceaux.length === 0) p.morceaux.push({ k: 'txt', f, texte: '' })
  return p
}

async function blocs(etat: EtatMd, tokens: Token[], imb: Imbrication): Promise<void> {
  const { ctx } = etat
  for (const t of tokens) {
    switch (t.type) {
      case 'space':
      case 'def':
        break
      case 'heading': {
        const h = t as Tokens.Heading
        const n = Math.max(1, Math.min(6, h.depth))
        const p = await paragraphe(etat, h.tokens, imb, (para) => {
          para.titre = n
          para.espaceAvant = pageVide(ctx) ? 0 : etat.corps * (n <= 2 ? 1.4 : 1)
          para.espaceApres = n <= 2 ? 4 : etat.corps * 0.4
          para.interligne = 1.2
        })
        for (const m of p.morceaux) {
          if (m.k === 'txt') {
            m.f = { ...m.f, taille: etat.corps * ECHELLE_TITRES[n - 1], gras: m.f.famille === 'mono' ? m.f.gras : true }
            if (n === 6) m.f.couleur = GRIS_TEXTE
          }
        }
        rendreParagraphe(ctx, p)
        if (n <= 2 && imb.retrait === 0) {
          ctx.y -= 2
          filet(ctx, n === 1 ? 0.9 : 0.5)
          ctx.y -= etat.corps * 0.6
        }
        break
      }
      case 'paragraph':
        rendreParagraphe(ctx, await paragraphe(etat, (t as Tokens.Paragraph).tokens, imb))
        break
      case 'text': {
        const tt = t as Tokens.Text
        rendreParagraphe(ctx, await paragraphe(etat, tt.tokens ?? [{ type: 'text', raw: tt.text, text: tt.text } as Tokens.Text], imb))
        break
      }
      case 'code': {
        const c = t as Tokens.Code
        const f: Fragment = { ...fragmentDefaut(etat.corps * 0.86), famille: 'mono' }
        ctx.y -= 2
        rendrePreformate(ctx, c.text, f, FOND_CODE, imb.retrait)
        ctx.y -= etat.corps * 0.8
        break
      }
      case 'blockquote':
        await blocs(etat, (t as Tokens.Blockquote).tokens, { ...imb, retrait: imb.retrait + 16, citation: true })
        break
      case 'hr':
        ctx.y -= etat.corps * 0.5
        if (ctx.y < ctx.cadre.margeB) nouvellePage(ctx)
        else filet(ctx, 0.8)
        ctx.y -= etat.corps * 0.9
        break
      case 'list':
        await liste(etat, t as Tokens.List, imb)
        break
      case 'table':
        tableau(etat, await cellulesTableau(etat, t as Tokens.Table))
        break
      case 'html': {
        const texte = texteSansBalises((t as Tokens.HTML).text).trim()
        if (/<[a-z]/i.test((t as Tokens.HTML).text)) etat.args.avert.add('md.html')
        if (!texte) break
        const p = paragrapheVide()
        const f = fragmentBase(etat)
        texte.split('\n').forEach((ligne, i) => {
          if (i > 0) p.morceaux.push({ k: 'br' })
          p.morceaux.push(morceauTexte(etat.args.pol, f, ligne))
        })
        p.retrait = imb.retrait
        p.espaceApres = etat.corps * 0.7
        rendreParagraphe(ctx, p)
        break
      }
      default: {
        const brut = (t as { text?: string }).text
        if (brut) rendreParagraphe(ctx, await paragraphe(etat, [{ type: 'text', raw: brut, text: brut } as Tokens.Text], imb))
      }
    }
  }
}

async function liste(etat: EtatMd, l: Tokens.List, imb: Imbrication): Promise<void> {
  const debut = typeof l.start === 'number' ? l.start : 1
  const niveau = Math.round(imb.retrait / 18)
  const retrait = imb.retrait + (l.ordered ? 22 : 16)
  for (const [i, item] of l.items.entries()) {
    const f = fragmentBase(etat)
    if (imb.citation) f.couleur = GRIS_TEXTE
    const marqueur = l.ordered
      ? { texte: `${debut + i}.`, f }
      : item.task
        ? { texte: '', f, coche: item.checked === true }
        : { texte: niveau % 2 === 0 ? '•' : '–', f }
    let premier = true
    const sous: Imbrication = { retrait, citation: imb.citation, serre: !l.loose }
    for (const t of item.tokens) {
      if (t.type === 'checkbox') continue
      if (premier && (t.type === 'text' || t.type === 'paragraph')) {
        const tokens = (t as Tokens.Text).tokens ?? [{ type: 'text', raw: (t as Tokens.Text).text, text: (t as Tokens.Text).text } as Tokens.Text]
        const p = await paragraphe(etat, tokens, sous, (para) => {
          para.marqueur = marqueur
        })
        rendreParagraphe(etat.ctx, p)
        premier = false
        continue
      }
      if (premier) {
        // Élément qui commence par un bloc (code, tableau) : le marqueur est
        // posé seul sur sa ligne.
        const p = paragrapheVide()
        p.retrait = retrait
        p.marqueur = marqueur
        p.espaceApres = 2
        p.morceaux.push({ k: 'txt', f, texte: '' })
        rendreParagraphe(etat.ctx, p)
        premier = false
      }
      await blocs(etat, [t], sous)
    }
  }
  if (imb.retrait === 0) etat.ctx.y -= l.loose ? 0 : etat.corps * 0.5
}

async function cellulesTableau(etat: EtatMd, t: Tokens.Table): Promise<{ lignes: CelluleDocx[][]; poids: number[]; rtl: boolean }> {
  const aligner = (a: 'center' | 'left' | 'right' | null): Alignement => (a === 'center' ? 'centre' : a === 'right' ? 'droite' : 'gauche')
  const cellule = async (c: Tokens.TableCell, entete: boolean, i: number): Promise<CelluleDocx> => {
    const p = paragrapheVide()
    const f = { ...fragmentBase(etat), taille: etat.corps * 0.92, gras: entete }
    await enLigne(etat, c.tokens, f, p.morceaux)
    p.alignement = aligner(t.align[i] ?? null)
    p.interligne = 1.25
    p.espaceApres = 0
    if (p.morceaux.length === 0) p.morceaux.push({ k: 'txt', f, texte: '' })
    return { paragraphes: [p], span: 1, ...(entete ? { fond: { r: 0.94, g: 0.94, b: 0.93 } } : {}) }
  }
  const lignes: CelluleDocx[][] = [await Promise.all(t.header.map((c, i) => cellule(c, true, i)))]
  for (const r of t.rows) lignes.push(await Promise.all(r.map((c, i) => cellule(c, false, i))))
  // Largeur de colonne d'après le texte le plus long, bornée pour qu'une
  // colonne bavarde n'écrase pas les autres.
  const n = t.header.length
  const poids = Array.from({ length: n }, (_, i) => {
    const longueurs = [t.header[i]?.text ?? '', ...t.rows.map((r) => r[i]?.text ?? '')].map((s) => s.length)
    return Math.max(4, Math.min(60, Math.max(...longueurs)))
  })
  // Markdown n'a pas d'attribut de sens : un tableau dont la première lettre
  // d'en-tête est arabe ou hébraïque se lit de droite à gauche.
  const premiereLettre = /\p{L}/u.exec(t.header.map((c) => c.text).join(' '))?.[0]
  const rtl = !!premiereLettre && /[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(premiereLettre)
  return { lignes, poids, rtl }
}

function tableau(etat: EtatMd, { lignes, poids, rtl }: { lignes: CelluleDocx[][]; poids: number[]; rtl: boolean }): void {
  rendreTableau(etat.ctx, { colonnes: poids, lignes, partPage: 1, ...(rtl ? { rtl: true } : {}) })
  etat.ctx.y -= etat.corps * 0.4
}

/* ------------------------------------------------------------------ */
/* Points d'entrée                                                      */
/* ------------------------------------------------------------------ */

/** En-tête YAML (« --- title: … --- ») : retiré, son titre retenu. */
function sansEnTeteYaml(src: string): { texte: string; titre?: string } {
  const m = /^﻿?---[ \t]*\r?\n([\s\S]*?)\r?\n(?:---|\.\.\.)[ \t]*(?:\r?\n|$)/.exec(src)
  if (!m) return { texte: src }
  const titre = /^title:\s*["']?(.+?)["']?\s*$/m.exec(m[1])?.[1]
  return { texte: src.slice(m[0].length), titre }
}

export async function convertirMarkdown(source: string, args: ArgsTexte): Promise<void> {
  const { texte, titre } = sansEnTeteYaml(source)
  const ctx = contexte(args)
  const etat: EtatMd = { ctx, args, corps: args.miseEnPage.taille, cache: new Map(), absentes: new Set() }
  const tokens = new Lexer({ gfm: true, breaks: false }).lex(texte)
  args.onProgress?.(0.3, 'rendu')
  // Titre du document PDF : lu par le système, pas dessiné par nos polices —
  // un caractère Noto y a toujours sa place, même sans police Noto embarquée.
  if (titre) args.doc.setTitle(assainirTexte(titre, true).texte)
  await blocs(etat, tokens, { retrait: 0, citation: false, serre: false })
  if (etat.absentes.size > 0) args.avert.add(`md.images-absentes:${[...etat.absentes].slice(0, 6).join(', ')}`)
}

export async function convertirTexteBrut(source: string, args: ArgsTexte): Promise<void> {
  const ctx = contexte(args)
  const f: Fragment = { ...fragmentDefaut(args.miseEnPage.taille), famille: args.miseEnPage.police, couleur: NOIR }
  args.onProgress?.(0.3, 'rendu')
  rendrePreformate(ctx, source.replace(/^﻿/, ''), f)
}
