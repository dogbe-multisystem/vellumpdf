/**
 * Armoire de PDF : index de texte local, dans IndexedDB, pour chercher un mot
 * dans tout un dossier de PDF sans jamais rien envoyer.
 *
 * Deux magasins :
 *  - `fichiers` : une entrée par PDF indexé (nom, taille, date de
 *    modification, nombre de pages, date d'indexation). Le triplet
 *    nom+taille+date sert de clé : un fichier déjà présent avec les trois
 *    mêmes valeurs est considéré identique et n'est pas relu.
 *  - `pages` : une entrée par page (texte brut et texte normalisé pour la
 *    recherche), rattachée à son fichier par un index.
 *
 * Le PDF lui-même n'est jamais stocké — seul son texte l'est. C'est ce qui
 * garde l'index minuscule face à un dossier de plusieurs centaines de
 * documents, et c'est aussi pourquoi l'aperçu d'un résultat de recherche
 * n'est possible que si le fichier est encore en mémoire de la session en
 * cours (voir RechercherPdf.tsx) : l'index garde le texte, pas le fichier.
 */
import { closePdfJsDoc, estErreurMotDePasse, openPdfJsDoc } from './pdf.ts'

const DB_NOM = 'vellum-armoire'
const DB_VERSION = 1
const MAGASIN_FICHIERS = 'fichiers'
const MAGASIN_PAGES = 'pages'
const INDEX_PAR_FICHIER = 'parFichier'

export interface FichierIndexe {
  id: string
  nom: string
  taille: number
  dateModifiee: number
  nbPages: number
  pagesSansTexte: number
  dateIndexation: number
}

export interface PageIndexee {
  pageId: string
  fichierId: string
  nomFichier: string
  pageIndex: number
  texte: string
  texteNormalise: string
}

export interface Extrait {
  avant: string
  trouve: string
  apres: string
}

export interface ResultatRecherche {
  fichierId: string
  nomFichier: string
  pageIndex: number
  extrait: Extrait
  occurrences: number
}

export interface StatistiquesArmoire {
  nbFichiers: number
  nbPages: number
  pagesSansTexte: number
  /** Estimation, pas une mesure exacte — voir `statistiques()`. */
  tailleApproxOctets: number
  dateDerniereIndexation: number | null
}

export type StatutIndexation =
  | { statut: 'ok'; nbPages: number; pagesSansTexte: number }
  | { statut: 'deja-indexe'; nbPages: number }
  | { statut: 'annule' }
  | { statut: 'erreur'; type: 'chiffre' | 'invalide' }

export type ResultatExtraction =
  | { statut: 'ok'; pages: PageIndexee[]; nbPages: number; pagesSansTexte: number }
  | { statut: 'annule' }
  | { statut: 'erreur'; type: 'chiffre' | 'invalide' }

/** Identifiant stable d'un fichier : assez pour repérer un doublon sans le relire. */
function idFichier(nom: string, taille: number, dateModifiee: number): string {
  return `${nom}::${taille}::${dateModifiee}`
}

/** Promisifie une IDBRequest. */
function promesse<T>(req: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error ?? new Error('INDEXEDDB_ECHEC'))
  })
}

/** Attend qu'une transaction se termine (commit) plutôt que sa dernière requête. */
function finTransaction(tx: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve()
    tx.onerror = () => reject(tx.error ?? new Error('INDEXEDDB_ECHEC'))
    tx.onabort = () => reject(tx.error ?? new Error('INDEXEDDB_ECHEC'))
  })
}

let dbPromise: Promise<IDBDatabase> | null = null

/**
 * Ouvre (et crée au besoin) la base IndexedDB de l'armoire.
 *
 * Rejette proprement si IndexedDB est indisponible ou refusé (navigation
 * privée de Safari, notamment) : à l'appelant de retomber sur un mode sans
 * persistance plutôt que de laisser planter la page.
 */
export function ouvrirArmoire(): Promise<IDBDatabase> {
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      if (typeof indexedDB === 'undefined') {
        reject(new Error('INDEXEDDB_INDISPONIBLE'))
        return
      }
      let req: IDBOpenDBRequest
      try {
        req = indexedDB.open(DB_NOM, DB_VERSION)
      } catch (e) {
        reject(e instanceof Error ? e : new Error('INDEXEDDB_INDISPONIBLE'))
        return
      }
      req.onupgradeneeded = () => {
        const db = req.result
        if (!db.objectStoreNames.contains(MAGASIN_FICHIERS)) {
          db.createObjectStore(MAGASIN_FICHIERS, { keyPath: 'id' })
        }
        if (!db.objectStoreNames.contains(MAGASIN_PAGES)) {
          const pages = db.createObjectStore(MAGASIN_PAGES, { keyPath: 'pageId' })
          pages.createIndex(INDEX_PAR_FICHIER, 'fichierId', { unique: false })
        }
      }
      req.onsuccess = () => resolve(req.result)
      req.onerror = () => reject(req.error ?? new Error('INDEXEDDB_INDISPONIBLE'))
      req.onblocked = () => reject(new Error('INDEXEDDB_BLOQUEE'))
    })
  }
  return dbPromise
}

/**
 * Extrait le texte de chaque page d'un PDF (pdf.js), sans toucher à
 * IndexedDB. Utilisée par `indexerFichier` avant l'écriture, et directement
 * par la page de l'outil quand IndexedDB est refusé (navigation privée) —
 * l'armoire reste alors utilisable pour la durée de l'onglet, sans
 * persistance. Annulable via `signal`, vérifié entre chaque page.
 */
export async function extrairePagesTexte(
  file: File,
  onProgress?: (page: number, total: number) => void,
  signal?: AbortSignal,
): Promise<ResultatExtraction> {
  const id = idFichier(file.name, file.size, file.lastModified)

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  let doc: any
  try {
    const bytes = new Uint8Array(await file.arrayBuffer())
    doc = await openPdfJsDoc(bytes)
  } catch (e) {
    return { statut: 'erreur', type: estErreurMotDePasse(e) ? 'chiffre' : 'invalide' }
  }

  const total: number = doc.numPages
  const pages: PageIndexee[] = []
  let pagesSansTexte = 0

  for (let i = 0; i < total; i++) {
    if (signal?.aborted) {
      await closePdfJsDoc(doc)
      return { statut: 'annule' }
    }
    const page = await doc.getPage(i + 1)
    const contenu = await page.getTextContent()
    const texte = (contenu.items as { str?: string }[])
      .map((it) => it.str ?? '')
      .join(' ')
      .replace(/\s+/g, ' ')
      .trim()
    if (texte === '') pagesSansTexte++
    pages.push({
      pageId: `${id}::${i}`,
      fichierId: id,
      nomFichier: file.name,
      pageIndex: i,
      texte,
      texteNormalise: normaliser(texte),
    })
    onProgress?.(i + 1, total)
  }
  await closePdfJsDoc(doc)

  return { statut: 'ok', pages, nbPages: total, pagesSansTexte }
}

/**
 * Indexe un fichier PDF : extrait son texte (`extrairePagesTexte`) et
 * l'enregistre dans IndexedDB. Ignoré si un fichier de même nom, taille et
 * date de modification est déjà présent.
 *
 * Écriture en une seule transaction à la fin : soit l'index complet du
 * fichier est enregistré, soit rien ne l'est — jamais de pages orphelines
 * si l'onglet se ferme pendant l'écriture.
 */
export async function indexerFichier(
  file: File,
  onProgress?: (page: number, total: number) => void,
  signal?: AbortSignal,
): Promise<StatutIndexation> {
  const id = idFichier(file.name, file.size, file.lastModified)
  const db = await ouvrirArmoire()

  const existant = await promesse<FichierIndexe | undefined>(
    db.transaction(MAGASIN_FICHIERS, 'readonly').objectStore(MAGASIN_FICHIERS).get(id),
  )
  if (existant) {
    return { statut: 'deja-indexe', nbPages: existant.nbPages }
  }

  const extraction = await extrairePagesTexte(file, onProgress, signal)
  if (extraction.statut !== 'ok') return extraction

  const fichier: FichierIndexe = {
    id,
    nom: file.name,
    taille: file.size,
    dateModifiee: file.lastModified,
    nbPages: extraction.nbPages,
    pagesSansTexte: extraction.pagesSansTexte,
    dateIndexation: Date.now(),
  }
  const tx = db.transaction([MAGASIN_FICHIERS, MAGASIN_PAGES], 'readwrite')
  tx.objectStore(MAGASIN_FICHIERS).put(fichier)
  for (const p of extraction.pages) tx.objectStore(MAGASIN_PAGES).put(p)
  await finTransaction(tx)

  return { statut: 'ok', nbPages: extraction.nbPages, pagesSansTexte: extraction.pagesSansTexte }
}

/** Recherche dans l'index IndexedDB. Voir `rechercherDansPages` pour la logique elle-même. */
export async function rechercher(requete: string, limite = 50): Promise<ResultatRecherche[]> {
  const db = await ouvrirArmoire()
  const pages = await promesse<PageIndexee[]>(
    db.transaction(MAGASIN_PAGES, 'readonly').objectStore(MAGASIN_PAGES).getAll(),
  )
  return rechercherDansPages(requete, pages, limite)
}

/**
 * Logique de recherche pure, sans IndexedDB : testable telle quelle en Node.
 * Plusieurs mots dans la requête = tous doivent apparaître sur la même page.
 * Tri par nombre total d'occurrences décroissant.
 */
export function rechercherDansPages(
  requete: string,
  pages: PageIndexee[],
  limite = 50,
): ResultatRecherche[] {
  const mots = normaliser(requete).split(' ').filter(Boolean)
  if (mots.length === 0) return []

  const resultats: ResultatRecherche[] = []
  for (const page of pages) {
    if (!mots.every((m) => page.texteNormalise.includes(m))) continue
    const extrait = extraire(page.texte, mots[0])
    if (!extrait) continue
    const occurrences = mots.reduce(
      (somme, m) => somme + compterOccurrences(page.texteNormalise, m),
      0,
    )
    resultats.push({
      fichierId: page.fichierId,
      nomFichier: page.nomFichier,
      pageIndex: page.pageIndex,
      extrait,
      occurrences,
    })
  }
  resultats.sort((a, b) => b.occurrences - a.occurrences)
  return resultats.slice(0, limite)
}

function compterOccurrences(texte: string, mot: string): number {
  if (mot === '') return 0
  let compte = 0
  let pos = texte.indexOf(mot)
  while (pos !== -1) {
    compte++
    pos = texte.indexOf(mot, pos + mot.length)
  }
  return compte
}

/** Caractères apostrophe à uniformiser avant toute comparaison. */
const APOSTROPHES = /[‘’ʼ´`]/g
const EST_APOSTROPHE = new Set(['‘', '’', 'ʼ', '´', '`', "'"])

/**
 * Normalise un texte pour la recherche : minuscules, sans accents, et sans
 * les séparateurs de milliers suisses — apostrophe ou espace insécable entre
 * deux chiffres — pour que « 1'200 » et « 1200 » se trouvent l'un l'autre.
 * Un espace insécable ailleurs (entre un jour et un mois, par exemple)
 * redevient un espace normal plutôt que d'être supprimé, pour ne pas coller
 * deux mots ensemble.
 */
export function normaliser(texte: string): string {
  return texte
    .replace(APOSTROPHES, "'")
    .replace(/(?<=\d)[' ]+(?=\d)/g, '')
    .replace(/ /g, ' ')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Même normalisation que `normaliser`, mais caractère par caractère : chaque
 * caractère normalisé garde la position du caractère d'origine dont il
 * provient. Nécessaire pour retrouver, après une recherche insensible à la
 * casse et aux accents, le passage exact à surligner dans le texte original
 * — accents et majuscules compris.
 */
function normaliserAvecPosition(texte: string): { normalise: string; position: number[] } {
  const brut: string[] = []
  const positionBrute: number[] = []
  let i = 0
  for (const car of texte) {
    const decompose = car.toLowerCase().normalize('NFD')
    for (const c of decompose) {
      if (c >= '̀' && c <= 'ͯ') continue
      brut.push(c)
      positionBrute.push(i)
    }
    i += car.length
  }

  // Seconde passe : retire les séparateurs de milliers entre deux chiffres,
  // en conservant la correspondance de position (voir `normaliser`).
  const finale: string[] = []
  const position: number[] = []
  for (let k = 0; k < brut.length; k++) {
    const c = brut[k]
    if (EST_APOSTROPHE.has(c) || c === ' ') {
      const avant = finale[finale.length - 1]
      const apres = brut[k + 1]
      if (c !== ' ' && avant && apres && /\d/.test(avant) && /\d/.test(apres)) continue
      finale.push(c === ' ' ? ' ' : c)
      position.push(positionBrute[k])
      continue
    }
    finale.push(c)
    position.push(positionBrute[k])
  }

  return { normalise: finale.join(''), position }
}

/**
 * Cherche `terme` dans `texte`, insensible à la casse et aux accents, et
 * renvoie l'extrait à afficher : environ `largeur` caractères autour de la
 * première occurrence, avec le passage trouvé isolé pour le surlignage.
 * `null` si `terme` n'apparaît pas dans `texte`.
 */
export function extraire(texte: string, terme: string, largeur = 160): Extrait | null {
  const termeNormalise = normaliser(terme)
  if (termeNormalise === '') return null
  const { normalise, position } = normaliserAvecPosition(texte)
  const debut = normalise.indexOf(termeNormalise)
  if (debut === -1) return null
  const fin = debut + termeNormalise.length - 1

  const debutOriginal = position[debut]
  const finOriginal = position[fin] + 1 // borne exclusive

  const marge = Math.max(0, Math.floor((largeur - (finOriginal - debutOriginal)) / 2))
  const avantDebut = Math.max(0, debutOriginal - marge)
  const apresFin = Math.min(texte.length, finOriginal + marge)

  return {
    avant: (avantDebut > 0 ? '…' : '') + texte.slice(avantDebut, debutOriginal),
    trouve: texte.slice(debutOriginal, finOriginal),
    apres: texte.slice(finOriginal, apresFin) + (apresFin < texte.length ? '…' : ''),
  }
}

/**
 * Taille, nombre de fichiers et de pages, date de la dernière indexation.
 * Logique pure — utilisée à la fois par `statistiques()` (IndexedDB) et par
 * la page de l'outil pour le mode sans persistance (IndexedDB refusé).
 *
 * `tailleApproxOctets` est une estimation, pas une mesure : elle somme les
 * octets du texte réellement stocké, sans compter la structure interne
 * d'IndexedDB (index, overhead du navigateur). Un chiffre exact demanderait
 * `navigator.storage.estimate()`, qui mesure tout l'usage du site — licence
 * et autres données comprises — pas seulement cet index.
 */
export function calculerStatistiques(
  fichiers: FichierIndexe[],
  pages: PageIndexee[],
): StatistiquesArmoire {
  const encodeur = new TextEncoder()
  let tailleApproxOctets = 0
  for (const p of pages) tailleApproxOctets += encodeur.encode(p.texte).length
  for (const f of fichiers) tailleApproxOctets += encodeur.encode(f.nom).length + 64

  const dateDerniereIndexation = fichiers.reduce<number | null>(
    (max, f) => (max === null || f.dateIndexation > max ? f.dateIndexation : max),
    null,
  )

  return {
    nbFichiers: fichiers.length,
    nbPages: pages.length,
    pagesSansTexte: fichiers.reduce((s, f) => s + f.pagesSansTexte, 0),
    tailleApproxOctets,
    dateDerniereIndexation,
  }
}

/** Statistiques de l'armoire persistée dans IndexedDB. */
export async function statistiques(): Promise<StatistiquesArmoire> {
  const db = await ouvrirArmoire()
  const fichiers = await promesse<FichierIndexe[]>(
    db.transaction(MAGASIN_FICHIERS, 'readonly').objectStore(MAGASIN_FICHIERS).getAll(),
  )
  const pages = await promesse<PageIndexee[]>(
    db.transaction(MAGASIN_PAGES, 'readonly').objectStore(MAGASIN_PAGES).getAll(),
  )
  return calculerStatistiques(fichiers, pages)
}

/** Vide complètement l'index (les deux magasins), sans supprimer la base. */
export async function effacerArmoire(): Promise<void> {
  const db = await ouvrirArmoire()
  const tx = db.transaction([MAGASIN_FICHIERS, MAGASIN_PAGES], 'readwrite')
  tx.objectStore(MAGASIN_FICHIERS).clear()
  tx.objectStore(MAGASIN_PAGES).clear()
  await finTransaction(tx)
}
