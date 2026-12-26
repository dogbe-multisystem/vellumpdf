/**
 * Témoin réseau : ce que la page a réellement envoyé pendant un traitement.
 *
 * Le site promet qu'aucun fichier ne part. Jusqu'ici, la promesse se vérifiait
 * seulement en ouvrant l'onglet Réseau du navigateur (page Confidentialité).
 * Ce module la mesure à chaque usage, depuis le navigateur lui-même, et le
 * panneau de résultat l'affiche : octets envoyés, requêtes vers un autre
 * serveur, chargements depuis notre propre origine (moteurs wasm, polices).
 *
 * Trois sources, toutes côté client :
 *  - `fetch`, `XMLHttpRequest.send` et `navigator.sendBeacon` sont enveloppés
 *    pour compter les requêtes SORTANTES et la taille de leur corps — c'est la
 *    seule façon de connaître les octets envoyés, l'API Performance ne les
 *    donne pas ;
 *  - l'API Performance (`resource`) compte les chargements (scripts, wasm,
 *    polices, images) et repère ceux qui iraient vers une autre origine.
 *
 * Ce que le témoin ne voit pas, et que la page Confidentialité dit : les
 * requêtes émises par un fil de calcul séparé (worker pdf.js, Tesseract) ne
 * passent ni par le `fetch` de la fenêtre ni par sa chronologie de
 * performance. Ce sont des chargements depuis vellumpdf.ch, jamais des
 * envois, et l'onglet Réseau du navigateur les montre. Les modèles de langue
 * de l'OCR, eux, sont téléchargés par la page puis remis au worker
 * (lib/ocr.ts) : le témoin les voit. La politique de sécurité du site
 * (`connect-src`) n'autorise, hors vellumpdf.ch, que les hôtes des modèles,
 * worker compris.
 *
 * Le module est inerte tant que `installerTemoin()` n'a pas été appelé
 * (main.tsx, jamais au rendu serveur).
 */

export interface BilanTemoin {
  /** Octets envoyés dans le corps des requêtes (fetch, XHR, beacon). */
  octetsEnvoyes: number
  /** Requêtes sortantes émises par la page, toutes origines confondues. */
  requetesSortantes: number
  /** Requêtes ou chargements vers une origine autre que celle de la page. */
  versAutreOrigine: number
  /** Chargements depuis notre propre origine (moteurs, polices, scripts). */
  chargementsLocaux: number
  /**
   * Poids des modèles téléchargés (huggingface.co, hf.co,
   * raw.githubusercontent.com) : celui de l'assistant local, le modèle
   * d'une langue d'OCR qui n'est pas servie par vellumpdf.ch, ou une police
   * chinoise, japonaise ou coréenne. Compté à part
   * de `versAutreOrigine`, jamais mélangé avec « un octet envoyé » — c'est un
   * téléchargement annoncé et consenti, pas une fuite de document. `null`
   * quand aucun de ces chargements n'a eu lieu (presque tous les outils).
   */
  poidsModele: { requetes: number; octets: number; hotes: string[] } | null
}

/**
 * Hôtes qui servent des modèles : poids et wasm de l'assistant local (WebLLM),
 * modèles de langue de l'OCR (tessdata_fast, sur raw.githubusercontent.com),
 * et polices chinoises, japonaises et coréennes des conversions (dépôt
 * google/fonts, même hôte, voir ecritures.ts).
 * Un chargement vers l'un d'eux est un téléchargement de modèle, annoncé à
 * l'utilisateur avant le clic qui le déclenche — jamais un envoi du document,
 * jamais mélangé aux autres origines.
 */
const HOTES_MODELE = ['huggingface.co', 'hf.co', 'raw.githubusercontent.com']

/** Nom de l'hôte-modèle touché par cette URL, ou `null` si elle n'en fait pas partie. */
function hoteModeleDe(url: string): string | null {
  try {
    const hote = new URL(url, location.href).hostname.toLowerCase()
    for (const base of HOTES_MODELE) {
      if (hote === base || hote.endsWith(`.${base}`)) return base
    }
  } catch {
    // URL invalide (rare, données incohérentes de l'API Performance) : ignorée.
  }
  return null
}

interface Envoi {
  t: number
  url: string
  octets: number
}

let installe = false
let debut: number | null = null
const envois: Envoi[] = []

/** Origine de la page, calculée une fois ; vide hors navigateur. */
function origineLocale(): string {
  return typeof location === 'undefined' ? '' : location.origin
}

function estAutreOrigine(url: string): boolean {
  try {
    return new URL(url, location.href).origin !== origineLocale()
  } catch {
    return false
  }
}

/** Taille en octets d'un corps de requête, sans le lire ni le consommer. */
function tailleCorps(body: unknown): number {
  if (body == null) return 0
  if (typeof body === 'string') return new TextEncoder().encode(body).byteLength
  if (body instanceof Blob) return body.size
  if (body instanceof ArrayBuffer) return body.byteLength
  if (ArrayBuffer.isView(body)) return body.byteLength
  if (body instanceof URLSearchParams) return new TextEncoder().encode(body.toString()).byteLength
  if (typeof FormData !== 'undefined' && body instanceof FormData) {
    let total = 0
    body.forEach((valeur) => {
      total += typeof valeur === 'string' ? new TextEncoder().encode(valeur).byteLength : valeur.size
    })
    return total
  }
  // Flux (ReadableStream) : taille inconnue sans le consommer. On ne triche
  // pas vers le bas : on le signale comme « au moins un octet » pour que le
  // compteur ne puisse jamais afficher zéro à tort.
  return 1
}

function consigner(url: string, octets: number) {
  envois.push({ t: performance.now(), url, octets })
}

/** Enveloppe fetch, XHR et sendBeacon. À appeler une fois, côté client. */
export function installerTemoin() {
  if (installe || typeof window === 'undefined') return
  installe = true

  const fetchOriginal = window.fetch.bind(window)
  window.fetch = (entree: RequestInfo | URL, init?: RequestInit) => {
    const url =
      typeof entree === 'string' ? entree : entree instanceof URL ? entree.href : entree.url
    const enregistrement: Envoi = { t: performance.now(), url, octets: 0 }
    envois.push(enregistrement)
    if (init?.body !== undefined) {
      enregistrement.octets = tailleCorps(init.body)
    } else if (entree instanceof Request && entree.body) {
      // Corps porté par l'objet Request : on le mesure sur une copie, sans
      // toucher à l'original. La taille arrive un instant plus tard ; le bilan
      // est lu bien après, au moment du résultat.
      entree
        .clone()
        .arrayBuffer()
        .then((buf) => {
          enregistrement.octets = buf.byteLength
        })
        .catch(() => {
          enregistrement.octets = 1
        })
    }
    return fetchOriginal(entree, init)
  }

  const openOriginal = XMLHttpRequest.prototype.open
  const sendOriginal = XMLHttpRequest.prototype.send
  const urlParXhr = new WeakMap<XMLHttpRequest, string>()
  XMLHttpRequest.prototype.open = function (this: XMLHttpRequest, ...args: unknown[]) {
    urlParXhr.set(this, String(args[1] ?? ''))
    return (openOriginal as (...a: unknown[]) => void).apply(this, args)
  } as typeof XMLHttpRequest.prototype.open
  XMLHttpRequest.prototype.send = function (
    this: XMLHttpRequest,
    body?: Document | XMLHttpRequestBodyInit | null,
  ) {
    consigner(urlParXhr.get(this) ?? '', body instanceof Document ? 1 : tailleCorps(body))
    return sendOriginal.call(this, body)
  }

  if (typeof navigator.sendBeacon === 'function') {
    const beaconOriginal = navigator.sendBeacon.bind(navigator)
    navigator.sendBeacon = (url: string | URL, data?: BodyInit | null) => {
      consigner(String(url), tailleCorps(data))
      return beaconOriginal(url, data)
    }
  }
}

/**
 * Marque le début d'un traitement : le dépôt d'un fichier (FileDropzone) ou
 * la première capture de la caméra. Le bilan couvre tout ce qui suit.
 */
export function marquerDepot() {
  if (typeof performance === 'undefined') return
  // Un second dépôt sur la même page ne remet pas le compteur à zéro : on veut
  // tout ce qui s'est passé depuis que le premier fichier est entré.
  if (debut !== null) return
  debut = performance.now()
  // Premier dépôt de la page : la mesure d'usage (lib/mesure.ts) le note, sans
  // rien envoyer avant le changement de page — voir là-bas pourquoi.
  window.dispatchEvent(new Event('vellum:depot'))
}

/** Oublie le dépôt en cours (bouton « Recommencer », changement de page). */
export function oublierDepot() {
  debut = null
}

/**
 * Bilan depuis le dépôt, ou `null` si aucun fichier n'a été déposé sur cette
 * page (le panneau de résultat n'affiche alors rien).
 */
export function bilanDepuisDepot(): BilanTemoin | null {
  if (!installe || debut === null) return null
  const depuis = debut

  let octetsEnvoyes = 0
  let requetesSortantes = 0
  let versAutreOrigine = 0
  for (const e of envois) {
    if (e.t < depuis) continue
    requetesSortantes += 1
    octetsEnvoyes += e.octets
    // Une requête vers un hôte-modèle (voir plus bas) reste comptée ici comme
    // requête sortante ordinaire : c'est la boucle des chargements par
    // origine (resource timing), juste après, qui l'isole dans `poidsModele`
    // pour ne pas la compter deux fois dans une même catégorie affichée.
    if (!hoteModeleDe(e.url) && estAutreOrigine(e.url)) versAutreOrigine += 1
  }

  let chargementsLocaux = 0
  let octetsModele = 0
  const hotesModele = new Set<string>()
  let requetesModele = 0
  const ressources = performance.getEntriesByType('resource') as PerformanceResourceTiming[]
  for (const r of ressources) {
    if (r.startTime < depuis) continue
    const hoteModele = hoteModeleDe(r.name)
    if (hoteModele) {
      requetesModele += 1
      hotesModele.add(hoteModele)
      // transferSize n'est renseigné que si l'hôte distant expose
      // Timing-Allow-Origin ; sinon 0, et on ne l'invente pas.
      octetsModele += r.transferSize || 0
      continue
    }
    if (estAutreOrigine(r.name)) {
      versAutreOrigine += 1
      continue
    }
    // Un moteur wasm chargé par fetch est un chargement comme un autre : il
    // figure ici, et dans les octets envoyés seulement s'il portait un corps.
    chargementsLocaux += 1
  }

  const poidsModele =
    requetesModele > 0
      ? { requetes: requetesModele, octets: octetsModele, hotes: [...hotesModele] }
      : null

  return { octetsEnvoyes, requetesSortantes, versAutreOrigine, chargementsLocaux, poidsModele }
}
