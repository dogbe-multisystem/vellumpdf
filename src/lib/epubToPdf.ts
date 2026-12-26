/**
 * EPUB → PDF.
 *
 * Un EPUB est une archive ZIP : `META-INF/container.xml` indique le fichier
 * OPF (métadonnées, table des ressources, ordre de lecture), et chaque
 * chapitre est un fichier (X)HTML — bien formé par obligation du format, ce
 * qui rend `analyserXml` du moteur suffisant pour l'OPF, le nav EPUB 3 et le
 * toc.ncx EPUB 2. Le contenu de chaque chapitre, lui, passe par
 * `convertirHtml` (htmlToPdf.ts) : un saut de page entre chapitres est donc
 * automatique, chaque appel commençant sur une page neuve.
 *
 * Les images sont résolues dans l'archive et regroupées dans une seule table
 * de ressources (voir `ressources` de `ArgsTexte`), pour que le mécanisme de
 * htmlToPdf.ts (chemin exact, puis simple nom de fichier) les retrouve sans
 * changement de code.
 */
import type { default as JSZipType } from 'jszip'
import type { PDFDocument } from 'pdf-lib'
import { analyserXml, att, enf, erreur, lireOctets, lireTexte, prem, tous } from './officeToPdf'
import type { Collecte, MiseEnPageTexte, NoeudXml, Polices, RgbFn } from './officeToPdf'
import { convertirHtml } from './htmlToPdf'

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

/* ------------------------------------------------------------------ */
/* Chemins dans l'archive (relatifs au fichier qui les cite)            */
/* ------------------------------------------------------------------ */

function dossierDe(chemin: string): string {
  const i = chemin.lastIndexOf('/')
  return i < 0 ? '' : chemin.slice(0, i + 1)
}

/** Résout une cible relative (href de manifeste, de nav, d'image…) depuis le dossier qui la porte. */
function resoudre(dossier: string, cible: string): string {
  if (/^[a-z][a-z0-9+.-]*:/i.test(cible) || cible.startsWith('//')) return cible
  let c = cible
  try {
    c = decodeURIComponent(cible)
  } catch {
    // Cible déjà lisible.
  }
  const segments = `${dossier}${c}`.split('/')
  const pile: string[] = []
  for (const s of segments) {
    if (s === '.' || s === '') continue
    if (s === '..') pile.pop()
    else pile.push(s)
  }
  return pile.join('/')
}

/** Texte visible d'un nœud, approximatif s'il contient des éléments imbriqués (rare pour un titre de nav). */
function texteComplet(n: NoeudXml): string {
  let out = n.texte
  for (const e of n.enfants) out += texteComplet(e)
  return out
}

/* ------------------------------------------------------------------ */
/* Table des matières : nav.xhtml (EPUB 3) ou toc.ncx (EPUB 2)          */
/* ------------------------------------------------------------------ */

interface EntreeManifest {
  href: string
  mediaType: string
  properties: string
}

/** Chemin de chapitre (sans fragment, en minuscules) → titre de la table des matières. */
async function tableDesMatieres(zip: JSZipType, manifest: Map<string, EntreeManifest>): Promise<Map<string, string>> {
  const titres = new Map<string, string>()

  const nav = [...manifest.values()].find((m) => m.properties.split(/\s+/).includes('nav'))
  if (nav) {
    const xml = await lireTexte(zip, nav.href)
    if (xml) {
      const arbre = analyserXml(xml)
      const dossierNav = dossierDe(nav.href)
      for (const a of tous(arbre, 'a')) {
        const href = att(a, 'href')
        if (!href) continue
        const cible = resoudre(dossierNav, href).split('#')[0].toLowerCase()
        const titre = texteComplet(a).trim()
        if (titre && !titres.has(cible)) titres.set(cible, titre)
      }
    }
    return titres
  }

  const ncx = [...manifest.values()].find((m) => m.mediaType === 'application/x-dtbncx+xml')
  if (ncx) {
    const xml = await lireTexte(zip, ncx.href)
    if (xml) {
      const arbre = analyserXml(xml)
      const dossierNcx = dossierDe(ncx.href)
      for (const np of tous(arbre, 'navPoint')) {
        const titre = texteComplet(prem(np, 'navLabel', 'text') ?? { nom: '', attrs: {}, enfants: [], texte: '' }).trim()
        const src = att(prem(np, 'content'), 'src')
        if (titre && src) {
          const cible = resoudre(dossierNcx, src).split('#')[0].toLowerCase()
          if (!titres.has(cible)) titres.set(cible, titre)
        }
      }
    }
  }
  return titres
}

/* ------------------------------------------------------------------ */
/* Point d'entrée                                                       */
/* ------------------------------------------------------------------ */

const MEDIA_IMAGE = /^image\//

export async function convertirEpub(zip: JSZipType, args: ArgsTexte): Promise<void> {
  // DRM : Adobe ADEPT dépose META-INF/rights.xml ; Readium LCP, license.lcpl ;
  // tous chiffrent les chapitres, déclarés dans META-INF/encryption.xml. Le
  // simple brouillage des polices embarquées (même fichier, algorithme
  // « embedding ») n'est pas un DRM : il ne concerne que .ttf/.otf/.woff.
  if (zip.file('META-INF/rights.xml') || zip.file('META-INF/license.lcpl')) {
    throw erreur('protege-drm', 'EPUB protégé par DRM')
  }
  const chiffrement = await lireTexte(zip, 'META-INF/encryption.xml')
  if (chiffrement) {
    for (const m of chiffrement.matchAll(/CipherReference[^>]*URI\s*=\s*["']([^"']+)["']/g)) {
      if (!/\.(ttf|otf|woff2?)$/i.test(m[1])) throw erreur('protege-drm', 'EPUB protégé par DRM')
    }
  }
  const container = await lireTexte(zip, 'META-INF/container.xml')
  if (!container) throw erreur('fichier-illisible', 'EPUB : META-INF/container.xml introuvable')
  const arbreContainer = analyserXml(container)
  const opfPath = att(prem(arbreContainer, 'container', 'rootfiles', 'rootfile'), 'full-path')
  if (!opfPath) throw erreur('fichier-illisible', 'EPUB : aucun fichier OPF déclaré dans container.xml')

  const opfTexte = await lireTexte(zip, opfPath)
  if (!opfTexte) throw erreur('fichier-illisible', `EPUB : fichier OPF introuvable (${opfPath})`)
  const opf = analyserXml(opfTexte)
  const dossierOpf = dossierDe(opfPath)

  args.onProgress?.(0.1, 'lecture')

  // Métadonnées : titre et auteur (les préfixes d'espace de noms, « dc: »,
  // sont retirés par `analyserXml`, comme pour l'OOXML et l'ODF).
  const metadata = prem(opf, 'package', 'metadata')
  const titre = texteComplet(prem(metadata, 'title') ?? { nom: '', attrs: {}, enfants: [], texte: '' }).trim()
  const auteur = texteComplet(prem(metadata, 'creator') ?? { nom: '', attrs: {}, enfants: [], texte: '' }).trim()
  if (titre) args.doc.setTitle(titre)
  if (auteur) args.doc.setAuthor(auteur)

  // Manifeste : identifiant → ressource (chemin résolu depuis le dossier de l'OPF).
  const manifest = new Map<string, EntreeManifest>()
  for (const item of enf(prem(opf, 'package', 'manifest'), 'item')) {
    const id = att(item, 'id')
    const href = att(item, 'href')
    if (!id || !href) continue
    manifest.set(id, {
      href: resoudre(dossierOpf, href),
      mediaType: att(item, 'media-type') ?? '',
      properties: att(item, 'properties') ?? '',
    })
  }

  // Ordre de lecture.
  const idrefs = enf(prem(opf, 'package', 'spine'), 'itemref')
    .map((n) => att(n, 'idref'))
    .filter((id): id is string => !!id && manifest.has(id))

  if (idrefs.length === 0) throw erreur('fichier-illisible', 'EPUB : aucun chapitre dans la table de navigation (spine)')

  // Table des matières, pour les signets de chapitre.
  const titresChapitres = await tableDesMatieres(zip, manifest)

  // Images de l'archive, regroupées dans une seule table de ressources (clé
  // = chemin résolu ET simple nom de fichier, comme dans markdownToPdf.ts —
  // en cas de doublon de nom entre deux dossiers, la dernière lue l'emporte).
  const ressources = new Map<string, Uint8Array>(args.ressources ?? [])
  for (const info of manifest.values()) {
    if (!MEDIA_IMAGE.test(info.mediaType)) continue
    const octets = await lireOctets(zip, info.href)
    if (!octets) continue
    ressources.set(info.href.toLowerCase(), octets)
    const nom = info.href.split('/').pop()
    if (nom) ressources.set(nom.toLowerCase(), octets)
  }

  const argsChapitre = { ...args, ressources }

  for (let i = 0; i < idrefs.length; i++) {
    const info = manifest.get(idrefs[i])
    if (!info) continue
    const html = await lireTexte(zip, info.href)
    if (html === null) continue
    const titreChapitre = titresChapitres.get(info.href.toLowerCase())
    if (titreChapitre) {
      args.collecte.titres.push({ texte: titreChapitre, niveau: 1, page: args.doc.getPageCount() })
    }
    const debut = args.collecte.titres.length
    args.onProgress?.(0.1 + (0.8 * (i + 1)) / idrefs.length, 'rendu')
    await convertirHtml(html, argsChapitre, { definirTitre: false })
    if (titreChapitre) {
      // Le chapitre répète souvent son titre en <h1> : ce doublon quitte les
      // signets, et les autres titres du chapitre se rangent sous lui.
      const norme = (s: string) => s.replace(/\s+/g, ' ').trim().toLowerCase()
      const propres = args.collecte.titres
        .splice(debut)
        .filter((t) => norme(t.texte) !== norme(titreChapitre))
        .map((t) => ({ ...t, niveau: t.niveau + 1 }))
      args.collecte.titres.push(...propres)
    }
  }
}
