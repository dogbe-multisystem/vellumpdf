/**
 * Contrôle avant envoi : ce qu'un PDF révèle sans que son auteur le sache,
 * réuni en un seul rapport. Lecture seule, entièrement dans l'appareil.
 *
 * Le socle reste le rapport de confidentialité (`inspect.ts` : métadonnées,
 * scripts, liens, pièces jointes, annotations, formulaire, texte invisible,
 * calques, polices, chiffrement). Ce module y ajoute quatre contrôles :
 *  - le faux caviardage, par le détecteur de la page « Ce que cache votre
 *    PDF » (`rectanglenoir.ts`), repris tel quel ;
 *  - les versions antérieures qu'un enregistrement incrémentiel laisse dans
 *    le fichier, et le texte qu'elles contenaient et qui a disparu depuis ;
 *  - les liens porteurs de traceurs (paramètres de campagne, identifiants de
 *    clic, liens réécrits par un filtre de messagerie) ;
 *  - les restes techniques d'un assistant d'IA dans le texte
 *    (`nettoyage-ia.ts`), sans aucun score.
 *
 * `constats` range ensuite le tout en points (gravité + outil correcteur),
 * partagés par la page et par le rapport PDF : les deux ne peuvent pas se
 * contredire.
 */
import { closePdfJsDoc, openPdfJsDoc } from './pdf'
import { inspecterPdf } from './inspect'
import type { InspectionReport } from './inspect'
import { analyserRectanglesNoirs } from './rectanglenoir'
import type { RapportRectangleNoir } from './rectanglenoir'
import { analyser as analyserTexteIa, estTraceur, SOURCE_IA } from './nettoyage-ia'
import type { CodeCorrection } from './nettoyage-ia'

/** Pages dont le texte est lu (traces d'IA, liens écrits, versions). */
const MAX_PAGES_TEXTE = 300
/** Versions antérieures rouvertes au plus : les plus anciennes d'abord. */
const MAX_VERSIONS = 10
/** Lignes retirées gardées pour l'affichage. */
const MAX_LIGNES_RETIREES = 200
/** Une ligne plus courte (numéro de page, puce) n'apprend rien. */
const LONGUEUR_MIN_LIGNE = 4

/* ------------------------------------------------------------------ */
/* Texte d'un document                                                  */
/* ------------------------------------------------------------------ */

interface TexteDocument {
  pages: number
  /** Lignes non vides, espaces resserrées. */
  lignes: string[]
}

const resserrer = (s: string) => s.replace(/\s+/g, ' ').trim()

// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function lireTexte(doc: any, maxPages: number): Promise<TexteDocument> {
  const pages: number = doc.numPages
  const lignes: string[] = []
  for (let i = 1; i <= Math.min(pages, maxPages); i++) {
    const page = await doc.getPage(i)
    const contenu = await page.getTextContent()
    let courante = ''
    for (const it of contenu.items as { str?: string; hasEOL?: boolean }[]) {
      courante += it.str ?? ''
      if (it.hasEOL) {
        lignes.push(courante)
        courante = ''
      }
    }
    lignes.push(courante)
    page.cleanup?.()
  }
  return { pages, lignes: lignes.map(resserrer).filter(Boolean) }
}

/* ------------------------------------------------------------------ */
/* Versions antérieures (enregistrements incrémentiels)                 */
/* ------------------------------------------------------------------ */

export interface RapportVersions {
  /** Versions antérieures complètes, lisibles telles quelles (la version actuelle exclue). */
  anterieures: number
  /**
   * Le fichier porte une signature électronique (`/ByteRange`) : chaque
   * signature ajoute une version, c'est le fonctionnement normal, et réécrire
   * le fichier invaliderait la signature.
   */
  signe: boolean
  /** Lignes présentes dans une version antérieure et absentes de la version actuelle. */
  lignesRetirees: string[]
  /** Nombre de pages de chaque version antérieure, de la plus ancienne à la plus récente. */
  pagesParVersion: number[]
}

const octets = (s: string) => Array.from(s, (c) => c.charCodeAt(0))
const EOF = octets('%%EOF')
const STARTXREF = octets('startxref')

function chercher(bytes: Uint8Array, motif: number[], debut: number, fin: number): number {
  outer: for (let i = debut; i <= fin - motif.length; i++) {
    for (let k = 0; k < motif.length; k++) if (bytes[i + k] !== motif[k]) continue outer
    return i
  }
  return -1
}

/**
 * Fin (exclue) de chaque version antérieure du fichier. Un enregistrement
 * incrémentiel (ISO 32000-1 § 7.5.6) ajoute ses objets à la suite du
 * fichier, puis une nouvelle table de références et un nouveau `%%EOF` :
 * tout ce qui précède un `%%EOF` qui n'est pas le dernier est une version
 * complète du document, que n'importe quel lecteur rouvre en coupant le
 * fichier à cet endroit.
 *
 * Deux exclusions : un `%%EOF` sans `startxref` juste avant n'est pas une
 * fin de document (texte d'un flux, par exemple) ; dans un fichier
 * linéarisé (« optimisé pour le web »), le premier `%%EOF` clôt la section
 * de la première page, pas une version.
 */
export function finsDeVersions(bytes: Uint8Array): number[] {
  const fins: number[] = []
  let i = 0
  for (;;) {
    const p = chercher(bytes, EOF, i, bytes.length)
    if (p === -1) break
    let fin = p + EOF.length
    if (bytes[fin] === 0x0d) fin++
    if (bytes[fin] === 0x0a) fin++
    if (chercher(bytes, STARTXREF, Math.max(0, p - 64), p) !== -1) fins.push(fin)
    i = p + EOF.length
  }
  // Le dernier `%%EOF` termine la version actuelle (des octets parasites
  // après lui ne forment pas une version).
  fins.pop()
  const debut = new TextDecoder('latin1').decode(bytes.subarray(0, 1024))
  if (/\/Linearized\b/.test(debut)) fins.shift()
  return fins
}

const SIGNATURE = octets('/ByteRange')

async function analyserVersions(bytes: Uint8Array, actuel: TexteDocument): Promise<RapportVersions> {
  const fins = finsDeVersions(bytes).slice(0, MAX_VERSIONS)
  const signe = chercher(bytes, SIGNATURE, 0, bytes.length) !== -1
  // Une ligne « retirée » ne l'est que si elle n'apparaît plus nulle part dans
  // le texte actuel : un simple changement de coupure de ligne n'en est pas un.
  const texteActuel = ` ${actuel.lignes.join(' ')} `
  const retirees = new Set<string>()
  const pagesParVersion: number[] = []
  for (const fin of fins) {
    let doc
    try {
      doc = await openPdfJsDoc(bytes.subarray(0, fin))
    } catch {
      continue
    }
    try {
      const ancien = await lireTexte(doc, MAX_PAGES_TEXTE)
      pagesParVersion.push(ancien.pages)
      for (const l of ancien.lignes) {
        if (l.length < LONGUEUR_MIN_LIGNE || texteActuel.includes(l)) continue
        if (retirees.size < MAX_LIGNES_RETIREES) retirees.add(l)
      }
    } catch {
      // Version illisible : elle ne compte pas.
    } finally {
      await closePdfJsDoc(doc)
    }
  }
  return { anterieures: pagesParVersion.length, signe, lignesRetirees: [...retirees], pagesParVersion }
}

/* ------------------------------------------------------------------ */
/* Liens porteurs de traceurs                                           */
/* ------------------------------------------------------------------ */

/**
 * Identifiants de clic ajoutés par les régies et les outils d'e-mailing,
 * en plus des `utm_*` que `estTraceur` reconnaît déjà. Liste fermée, tirée
 * de la documentation de chaque service : rien n'est deviné.
 */
const IDENTIFIANTS_DE_CLIC = new Set([
  'fbclid', // Meta (Facebook, Instagram)
  'igshid', // Instagram, partage
  'gclid', // Google Ads
  'gclsrc',
  'dclid', // Google Display & Video
  'gbraid', // Google Ads (iOS)
  'wbraid',
  'srsltid', // Google, fiches marchandes
  'msclkid', // Microsoft Advertising
  'twclid', // X
  'ttclid', // TikTok
  'li_fat_id', // LinkedIn
  'yclid', // Yandex
  'mc_cid', // Mailchimp, campagne
  'mc_eid', // Mailchimp, destinataire
  '_hsenc', // HubSpot
  '_hsmi',
  'mkt_tok', // Marketo
  '_kx', // Klaviyo, destinataire
])

/**
 * Services qui réécrivent un lien pour le faire passer par eux. Un lien
 * copié depuis un courriel filtré garde cette enveloppe, qui nomme le filtre
 * de l'organisation et contient souvent l'adresse du destinataire.
 */
const ENVELOPPES: { nom: string; hote: RegExp; chemin?: RegExp }[] = [
  { nom: 'Microsoft Defender (Safe Links)', hote: /(^|\.)safelinks\.protection\.outlook\.com$/i },
  { nom: 'Proofpoint URL Defense', hote: /^urldefense\.(proofpoint\.)?com$/i },
  { nom: 'Mimecast', hote: /^protect-[a-z0-9-]+\.mimecast\.com$/i },
  { nom: 'Barracuda Link Protection', hote: /^linkprotect\.cudasvc\.com$/i },
  { nom: 'Google', hote: /^(www\.)?google\.[a-z.]+$/i, chemin: /^\/url$/ },
  { nom: 'Facebook', hote: /^l[m]?\.facebook\.com$/i },
]

const COURRIEL = /[\p{L}0-9._%+-]+@[\p{L}0-9.-]+\.[\p{L}]{2,}/u

export interface LienTrace {
  url: string
  /** Paramètres de suivi relevés dans l'adresse. */
  parametres: string[]
  /** Service qui a réécrit le lien, s'il y en a un. */
  enveloppe: string | null
  /** Une adresse e-mail figure en clair dans le lien. */
  courriel: boolean
  /** Un paramètre nomme un assistant d'IA (`utm_source=chatgpt.com`). */
  assistant: boolean
}

function decoder(s: string): string {
  let r = s
  for (let k = 0; k < 2; k++) {
    try {
      r = decodeURIComponent(r.replace(/\+/g, ' '))
    } catch {
      break
    }
  }
  return r
}

/** Liens (adresses http/https) qui portent un traceur ; un lien propre n'est pas rendu. */
export function analyserLiens(urls: string[]): LienTrace[] {
  const res: LienTrace[] = []
  for (const url of new Set(urls.map((u) => u.trim()))) {
    let u: URL
    try {
      u = new URL(url)
    } catch {
      continue
    }
    if (u.protocol !== 'http:' && u.protocol !== 'https:') continue
    const parametres: string[] = []
    let assistant = false
    for (const [cle, valeur] of u.searchParams) {
      if (IDENTIFIANTS_DE_CLIC.has(cle.toLowerCase()) || estTraceur(cle, valeur)) {
        parametres.push(cle)
        if (SOURCE_IA.test(valeur)) assistant = true
      }
    }
    const enveloppe = ENVELOPPES.find((e) => e.hote.test(u.hostname) && (!e.chemin || e.chemin.test(u.pathname)))?.nom ?? null
    const courriel = COURRIEL.test(decoder(u.search + u.hash))
    if (parametres.length || enveloppe || courriel) {
      res.push({ url, parametres: [...new Set(parametres)], enveloppe, courriel, assistant })
    }
  }
  return res
}

/** Adresses écrites en toutes lettres dans le texte (et non cliquables). */
function liensDuTexte(lignes: string[]): string[] {
  const res: string[] = []
  for (const l of lignes) {
    for (const m of l.matchAll(/https?:\/\/[^\s<>"'`)\]】]+/g)) res.push(m[0].replace(/[.,;:!?]+$/, ''))
  }
  return res
}

/* ------------------------------------------------------------------ */
/* Restes d'un assistant d'IA                                           */
/* ------------------------------------------------------------------ */

/**
 * Corrections de `nettoyage-ia.ts` retenues dans un PDF. Écartées : les
 * espaces et sauts de ligne (l'extraction du texte d'un PDF en fabrique), les
 * puces, l'italique, le code en ligne, les citations et les séparateurs (un
 * tiret ou un « > » sont courants dans un document écrit à la main), les
 * caractères invisibles et les lettres sosies (une police mal encodée en
 * produit sans aucune IA), et les liens, déjà comptés parmi les traceurs.
 */
const CODES_IA: ReadonlySet<CodeCorrection> = new Set<CodeCorrection>([
  'interface',
  'reference',
  'titre',
  'gras',
  'bloc-code',
  'lien',
  'ouverture',
  'cloture',
])

/** Phrases d'accueil et de fin : des indices à relire, pas une preuve. */
const CODES_FORMULES: ReadonlySet<CodeCorrection> = new Set<CodeCorrection>(['ouverture', 'cloture'])

export interface TracesIa {
  /** Restes techniques (bandeau d'interface, renvois de sources, Markdown). */
  techniques: number
  /** Phrases d'accueil ou de fin d'un assistant. */
  formules: number
  /** Passages concernés, tels qu'ils figurent dans le document. */
  exemples: { code: CodeCorrection; texte: string }[]
}

function analyserIa(lignes: string[]): TracesIa {
  const texte = lignes.join('\n')
  const corrections = analyserTexteIa(texte).filter((c) => CODES_IA.has(c.code))
  const formules = corrections.filter((c) => CODES_FORMULES.has(c.code)).length
  // La correction seule ne dit rien (« ## ») : on montre la ligne entière,
  // celle de son premier caractère visible (une ligne supprimée en entier
  // commence par le saut de ligne qui la précède).
  const ligneDe = (m: { debut: number; fin: number } | undefined) => {
    if (!m) return ''
    const pos = m.debut + (texte.slice(m.debut, m.fin).length - texte.slice(m.debut, m.fin).trimStart().length)
    const debut = texte.lastIndexOf('\n', pos - 1) + 1
    const fin = texte.indexOf('\n', pos)
    return texte.slice(debut, fin === -1 ? texte.length : fin)
  }
  return {
    techniques: corrections.length - formules,
    formules,
    exemples: corrections
      .slice(0, 20)
      .map((c) => ({ code: c.code, texte: resserrer(ligneDe(c.morceaux[0])).slice(0, 160) })),
  }
}

/* ------------------------------------------------------------------ */
/* Rapport complet                                                      */
/* ------------------------------------------------------------------ */

export interface RapportControle {
  inspection: InspectionReport
  /** `null` quand le chiffrement empêche toute analyse au-delà de `inspection`. */
  caviardage: RapportRectangleNoir | null
  versions: RapportVersions | null
  traceurs: LienTrace[]
  ia: TracesIa | null
  /** Empreinte SHA-256 du fichier contrôlé, en hexadécimal. */
  empreinte: string
}

export type EtapeControle = 'structure' | 'texte' | 'versions' | 'caviardage'

async function sha256(bytes: Uint8Array): Promise<string> {
  const h = await globalThis.crypto.subtle.digest('SHA-256', bytes.slice().buffer)
  return Array.from(new Uint8Array(h), (b) => b.toString(16).padStart(2, '0')).join('')
}

export async function controlerAvantEnvoi(
  bytes: Uint8Array,
  opts: { onEtape?: (etape: EtapeControle) => void } = {},
): Promise<RapportControle> {
  const empreinte = await sha256(bytes)
  opts.onEtape?.('structure')
  const inspection = await inspecterPdf(bytes)
  if (inspection.limitedByEncryption) {
    return { inspection, caviardage: null, versions: null, traceurs: [], ia: null, empreinte }
  }

  opts.onEtape?.('texte')
  const doc = await openPdfJsDoc(bytes)
  let texte: TexteDocument
  try {
    texte = await lireTexte(doc, MAX_PAGES_TEXTE)
  } finally {
    await closePdfJsDoc(doc)
  }
  const ia = analyserIa(texte.lignes)
  const traceurs = analyserLiens([...inspection.externalLinks, ...liensDuTexte(texte.lignes)])

  opts.onEtape?.('versions')
  const versions = await analyserVersions(bytes, texte)

  opts.onEtape?.('caviardage')
  const caviardage = await analyserRectanglesNoirs(bytes)

  return { inspection, caviardage, versions, traceurs, ia, empreinte }
}

/* ------------------------------------------------------------------ */
/* Constats                                                             */
/* ------------------------------------------------------------------ */

export type Severite = 'haute' | 'moyenne' | 'basse' | 'info' | 'ok'

export type CleConstat =
  | 'caviardage'
  | 'versions'
  | 'texteCache'
  | 'automatisations'
  | 'metadonnees'
  | 'ia'
  | 'traceurs'
  | 'piecesJointes'
  | 'formulaire'
  | 'calques'
  | 'annotations'
  | 'liens'
  | 'chiffrement'
  | 'polices'
  | 'pages'

export interface Constat {
  cle: CleConstat
  severite: Severite
  /** Outil VellumPDF qui corrige, quand il en existe un. */
  correcteur?: string
}

/** Champs /Info qui identifient le document ou son auteur (les dates sont à part). */
export const CHAMPS_IDENTIFIANTS = ['title', 'author', 'subject', 'keywords', 'creator', 'producer'] as const

export function champsRenseignes(r: InspectionReport): (typeof CHAMPS_IDENTIFIANTS)[number][] {
  return CHAMPS_IDENTIFIANTS.filter((k) => r.metadata[k])
}

/** Les points du rapport, dans l'ordre d'affichage : le plus grave en premier. */
export function constats(r: RapportControle): Constat[] {
  const i = r.inspection
  const res: Constat[] = []
  const si = (cle: CleConstat, probleme: boolean, severite: Severite, correcteur?: string) =>
    res.push(probleme ? { cle, severite, correcteur } : { cle, severite: 'ok' })

  if (r.caviardage) si('caviardage', r.caviardage.fragments.length > 0, 'haute', 'caviarder')
  if (r.versions) {
    const v = r.versions
    // Réécrire un fichier signé casserait sa signature : pas de correcteur.
    const correcteur = v.signe ? undefined : 'reparer'
    if (v.anterieures === 0) si('versions', false, 'ok')
    else if (v.signe) res.push({ cle: 'versions', severite: v.lignesRetirees.length ? 'moyenne' : 'info' })
    else res.push({ cle: 'versions', severite: v.lignesRetirees.length ? 'haute' : 'basse', correcteur })
  }
  si('texteCache', i.hiddenText.invisibleTextRuns + i.hiddenText.outsideCropBoxItems > 0, 'haute', 'caviarder')
  si('automatisations', i.javascriptBlocks + i.autoActions > 0, 'haute', 'nettoyer')
  const meta = champsRenseignes(i).length > 0
  res.push(
    meta
      ? { cle: 'metadonnees', severite: 'moyenne', correcteur: 'metadonnees' }
      : { cle: 'metadonnees', severite: 'ok', correcteur: i.hasXmp ? 'metadonnees' : undefined },
  )
  if (r.ia) {
    const sev: Severite = r.ia.techniques > 0 ? 'moyenne' : r.ia.formules > 0 ? 'basse' : 'ok'
    res.push(sev === 'ok' ? { cle: 'ia', severite: 'ok' } : { cle: 'ia', severite: sev, correcteur: 'nettoyer-texte-ia' })
  }
  si('traceurs', r.traceurs.length > 0, r.traceurs.some((t) => t.courriel) ? 'haute' : 'moyenne')
  si('piecesJointes', i.attachments.length > 0, 'moyenne', 'pieces-jointes')
  si('formulaire', i.formFields.total > 0, 'moyenne', 'aplatir')
  si('calques', i.ocgLayers.length > 0, 'moyenne')
  si('annotations', i.annotations.total > 0, 'basse')
  si('liens', i.externalLinks.length > 0, 'info')
  res.push(i.encrypted ? { cle: 'chiffrement', severite: 'ok' } : { cle: 'chiffrement', severite: 'basse', correcteur: 'proteger' })
  res.push({ cle: 'polices', severite: 'info' }, { cle: 'pages', severite: 'info' })
  return res
}

/** Points qui demandent une action avant l'envoi (gravité haute ou moyenne). */
export function aCorriger(liste: Constat[]): Constat[] {
  return liste.filter((c) => c.severite === 'haute' || c.severite === 'moyenne')
}
