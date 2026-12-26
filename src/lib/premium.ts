/**
 * Verrouillage « VellumPDF Cabinet ».
 *
 * Ce n'est pas un DRM : sur un site statique sans serveur, il n'y a rien à
 * protéger côté exécution — un utilisateur déterminé peut toujours lire les
 * sources. L'objectif est plus modeste et assumé : donner à un client Cabinet
 * une clé qu'il colle une fois, et empêcher qu'une clé soit fabriquée à la
 * main dans la console du navigateur.
 *
 * Mécanisme : chaque licence est un texte signé hors ligne avec une clé
 * privée Ed25519 (voir `scripts/generate-licence.mjs`, qui ne tourne jamais
 * dans le navigateur). Le navigateur ne connaît que la clé PUBLIQUE
 * correspondante ci-dessous — publique par construction, elle peut être lue
 * par n'importe qui sans compromettre la signature : elle permet de
 * vérifier une licence, jamais d'en émettre une nouvelle.
 *
 * Format d'une licence : `VLC1.<payload base64url>.<signature base64url>`
 *   - VLC1   : préfixe de version, pour pouvoir faire évoluer le format sans
 *              casser les licences déjà émises.
 *   - payload : JSON `{ n, t?, exp }` — nom du cabinet, palier optionnel,
 *              date d'expiration ISO (YYYY-MM-DD).
 *   - signature : signature Ed25519 (64 octets bruts) du payload encodé,
 *              vérifiable avec la clé publique ci-dessous via WebCrypto.
 */
import { useEffect, useState } from 'react'

const LICENCE_PREFIX = 'VLC1'
const STORAGE_KEY = 'vellum:cabinet-licence'

/**
 * Clé publique Ed25519 (SPKI, DER, base64), générée une fois par
 * `scripts/generate-licence.mjs` et collée ici. Voir la clé privée
 * correspondante dans `scripts/keys/licence-ed25519.pem` (jamais commitée,
 * voir .gitignore) : c'est elle, et seulement elle, qui signe des licences.
 */
const PUBLIC_KEY_SPKI_B64 =
  'MCowBQYDK2VwAyEAQJSwS9x6UE8xmcLZosgrzVm3hhwUnYHN2XXznBb3fRE='

export type CabinetTier = 'petit' | 'moyen' | 'grand'

export interface LicencePayload {
  /** Nom du cabinet ou de l'entreprise, affiché tel quel dans l'interface. */
  n: string
  /** Palier souscrit — informatif, n'affecte aucune fonctionnalité. */
  t?: CabinetTier
  /** Date d'expiration, format ISO YYYY-MM-DD. */
  exp: string
}

export interface Licence extends LicencePayload {
  /** Clé brute telle que collée par l'utilisateur, pour la re-stocker. */
  raw: string
  /** true si la date d'expiration n'est pas encore dépassée. */
  active: boolean
}

function base64UrlToBytes(b64url: string): Uint8Array<ArrayBuffer> {
  const b64 = b64url.replace(/-/g, '+').replace(/_/g, '/')
  const padded = b64 + '='.repeat((4 - (b64.length % 4)) % 4)
  const bin = atob(padded)
  const bytes = new Uint8Array(bin.length)
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i)
  return bytes
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let bin = ''
  for (const b of bytes) bin += String.fromCharCode(b)
  return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

let publicKeyPromise: Promise<CryptoKey> | null = null

function importPublicKey(): Promise<CryptoKey> {
  if (!publicKeyPromise) {
    const der = base64UrlToBytes(PUBLIC_KEY_SPKI_B64.replace(/\+/g, '-').replace(/\//g, '_'))
    publicKeyPromise = crypto.subtle.importKey('spki', der, { name: 'Ed25519' }, true, [
      'verify',
    ])
  }
  return publicKeyPromise
}

function isValidTier(t: unknown): t is CabinetTier {
  return t === 'petit' || t === 'moyen' || t === 'grand'
}

function isValidPayload(p: unknown): p is LicencePayload {
  if (!p || typeof p !== 'object') return false
  const o = p as Record<string, unknown>
  if (typeof o.n !== 'string' || o.n.length === 0) return false
  if (typeof o.exp !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(o.exp)) return false
  if (o.t !== undefined && !isValidTier(o.t)) return false
  return true
}

/** true si la date d'expiration (YYYY-MM-DD) n'est pas encore dépassée. */
function isStillActive(exp: string): boolean {
  // Comparaison en fin de journée locale : une licence expire le jour
  // indiqué, pas à minuit pile.
  const expiry = new Date(`${exp}T23:59:59`)
  return !Number.isNaN(expiry.getTime()) && expiry.getTime() >= Date.now()
}

/**
 * Vérifie une clé de licence collée par l'utilisateur : structure, signature
 * Ed25519, puis validité de la date. Ne touche jamais au stockage — c'est le
 * rôle de `setLicenceKey`.
 */
export async function verifyLicenceKey(raw: string): Promise<Licence | null> {
  const trimmed = raw.trim()
  const parts = trimmed.split('.')
  if (parts.length !== 3 || parts[0] !== LICENCE_PREFIX) return null
  const [, payloadPart, sigPart] = parts

  let payload: unknown
  try {
    payload = JSON.parse(new TextDecoder().decode(base64UrlToBytes(payloadPart)))
  } catch {
    return null
  }
  if (!isValidPayload(payload)) return null

  let signature: Uint8Array<ArrayBuffer>
  try {
    signature = base64UrlToBytes(sigPart)
  } catch {
    return null
  }

  const key = await importPublicKey()
  const message = new TextEncoder().encode(payloadPart)
  const ok = await crypto.subtle.verify({ name: 'Ed25519' }, key, signature, message)
  if (!ok) return null

  return { ...payload, raw: trimmed, active: isStillActive(payload.exp) }
}

/** Licence actuellement stockée, sans re-vérifier la signature (lecture rapide et synchrone). */
export function getStoredLicenceKey(): string | null {
  try {
    return localStorage.getItem(STORAGE_KEY)
  } catch {
    // localStorage indisponible (navigation privée stricte, etc.) : pas de licence.
    return null
  }
}

/** Vérifie puis stocke une clé. Renvoie la licence si elle est valide, sinon null. */
export async function setLicenceKey(raw: string): Promise<Licence | null> {
  const licence = await verifyLicenceKey(raw)
  if (!licence || !licence.active) return null
  try {
    localStorage.setItem(STORAGE_KEY, licence.raw)
  } catch {
    // Rien à faire : la licence reste valide pour la session en cours,
    // simplement pas mémorisée d'une visite à l'autre.
  }
  notifyLicenceChanged()
  return licence
}

export function clearLicence(): void {
  try {
    localStorage.removeItem(STORAGE_KEY)
  } catch {
    // Ignoré : pas de stockage à nettoyer.
  }
  notifyLicenceChanged()
}

/** Encode un payload en licence signée. Réservé au script Node (jamais appelé côté navigateur). */
export function encodeLicencePayload(payload: LicencePayload): string {
  const json = JSON.stringify(payload)
  return bytesToBase64Url(new TextEncoder().encode(json))
}

export { LICENCE_PREFIX }

/**
 * Évènement interne déclenché après `setLicenceKey`/`clearLicence`, pour que
 * les composants montés (activation de licence, contrôleur PWA…) se remettent à jour
 * dans le même onglet — l'évènement natif `storage` ne se déclenche que dans
 * les *autres* onglets.
 */
const LICENCE_CHANGED_EVENT = 'vellum:licence-changed'

function notifyLicenceChanged(): void {
  window.dispatchEvent(new Event(LICENCE_CHANGED_EVENT))
}

export type PremiumStatus =
  | { state: 'checking' }
  | { state: 'none' }
  | { state: 'expired'; licence: Licence }
  | { state: 'active'; licence: Licence }

/**
 * Hook React : statut de la licence Cabinet, revérifié à chaque changement
 * (autre onglet via `storage`, ou même onglet via l'évènement interne).
 */
export function usePremiumStatus(): PremiumStatus {
  const [status, setStatus] = useState<PremiumStatus>({ state: 'checking' })

  useEffect(() => {
    let cancelled = false

    async function refresh() {
      const raw = getStoredLicenceKey()
      if (!raw) {
        if (!cancelled) setStatus({ state: 'none' })
        return
      }
      const licence = await verifyLicenceKey(raw)
      if (cancelled) return
      if (!licence) {
        setStatus({ state: 'none' })
        return
      }
      setStatus({ state: licence.active ? 'active' : 'expired', licence })
    }

    refresh()
    window.addEventListener(LICENCE_CHANGED_EVENT, refresh)
    window.addEventListener('storage', refresh)
    return () => {
      cancelled = true
      window.removeEventListener(LICENCE_CHANGED_EVENT, refresh)
      window.removeEventListener('storage', refresh)
    }
  }, [])

  return status
}
