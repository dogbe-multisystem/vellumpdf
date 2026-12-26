/**
 * Transfert d'un appareil à l'autre, sans serveur de fichiers.
 *
 * Deux navigateurs — un téléphone et un ordinateur, le plus souvent — ouvrent
 * une connexion directe (WebRTC, canal de données chiffré par DTLS) et s'y
 * échangent des fichiers. Aucun octet de fichier ne passe par vellumpdf.ch.
 *
 * Mise en relation : pour se trouver, les deux appareils doivent s'échanger
 * une offre et une réponse de connexion. Elles passent par `api/relais`,
 * chiffrées ici en AES-GCM avec une clé tirée au hasard sur l'appareil qui
 * affiche le code QR. La clé voyage dans le code QR, après le `#` de
 * l'adresse : un navigateur n'envoie jamais cette partie à un serveur. Le
 * relais ne voit donc que des octets illisibles ; s'il les altérait, le
 * déchiffrement échouerait et la connexion n'aurait pas lieu.
 *
 * Adresses réseau : pour traverser les box et les réseaux mobiles, chaque
 * appareil demande son adresse publique à un serveur STUN (Cloudflare). C'est
 * la seule requête vers un tiers ; elle ne porte ni fichier ni nom de fichier.
 * Sans serveur relais de trafic (TURN), certains réseaux d'entreprise ou
 * mobiles bloquent la connexion directe : le même Wi-Fi fonctionne toujours.
 *
 * Contrôle d'intégrité : chaque fichier annonce son empreinte SHA-256, que
 * l'appareil qui reçoit recalcule. Un fichier altéré ou tronqué est signalé,
 * jamais présenté comme reçu.
 */

/** Serveur STUN public : révèle à chaque appareil son adresse vue d'Internet. */
const SERVEURS_ICE: RTCIceServer[] = [{ urls: 'stun:stun.cloudflare.com:3478' }]

/** Morceau envoyé sur le canal : 16 Ko passe partout, Safari compris. */
const TAILLE_MORCEAU = 16 * 1024

/** Au-delà de ce tampon en attente, on attend que le canal se vide. */
const TAMPON_HAUT = 4 * 1024 * 1024
const TAMPON_BAS = 1024 * 1024

/** Délai d'attente du relais : le temps de sortir son téléphone et de scanner. */
const ATTENTE_MAX_MS = 5 * 60 * 1000
const INTERVALLE_MS = 1500

/** Rassemblement des adresses réseau : au-delà, on part avec ce qu'on a. */
const RASSEMBLEMENT_MAX_MS = 5000

// ——— Encodage ——————————————————————————————————————————————————————————

export function versBase64Url(octets: Uint8Array): string {
  let binaire = ''
  for (let i = 0; i < octets.length; i++) binaire += String.fromCharCode(octets[i])
  return btoa(binaire).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function depuisBase64Url(texte: string): Uint8Array {
  const b64 = texte.replace(/-/g, '+').replace(/_/g, '/')
  const binaire = atob(b64 + '='.repeat((4 - (b64.length % 4)) % 4))
  const octets = new Uint8Array(binaire.length)
  for (let i = 0; i < binaire.length; i++) octets[i] = binaire.charCodeAt(i)
  return octets
}

function aleatoire(n: number): Uint8Array {
  const octets = new Uint8Array(n)
  crypto.getRandomValues(octets)
  return octets
}

async function empreinteSha256(donnees: ArrayBuffer): Promise<string> {
  const h = new Uint8Array(await crypto.subtle.digest('SHA-256', donnees))
  return [...h].map((o) => o.toString(16).padStart(2, '0')).join('')
}

// ——— Chiffrement de la mise en relation ————————————————————————————————

async function importerCle(brute: Uint8Array): Promise<CryptoKey> {
  return crypto.subtle.importKey('raw', brute as BufferSource, 'AES-GCM', false, ['encrypt', 'decrypt'])
}

async function chiffrer(cle: CryptoKey, texte: string): Promise<string> {
  const iv = aleatoire(12)
  const clair = new TextEncoder().encode(texte)
  const chiffre = new Uint8Array(
    await crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv as BufferSource }, cle, clair),
  )
  const tout = new Uint8Array(iv.length + chiffre.length)
  tout.set(iv)
  tout.set(chiffre, iv.length)
  return versBase64Url(tout)
}

async function dechiffrer(cle: CryptoKey, message: string): Promise<string> {
  const tout = depuisBase64Url(message)
  const iv = tout.slice(0, 12)
  const chiffre = tout.slice(12)
  const clair = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv: iv as BufferSource },
    cle,
    chiffre as BufferSource,
  )
  return new TextDecoder().decode(clair)
}

// ——— Relais ————————————————————————————————————————————————————————————

type NomCase = 'offre' | 'reponse'

/** Ce que la mise en relation a coûté en réseau, pour le témoin de la page. */
export interface BilanRelais {
  requetes: number
  octetsEnvoyes: number
}

function urlRelais(salon: string, nomCase: NomCase): string {
  return `/api/relais?salon=${encodeURIComponent(salon)}&case=${nomCase}`
}

async function deposer(salon: string, nomCase: NomCase, contenu: string, bilan: BilanRelais) {
  bilan.requetes += 1
  bilan.octetsEnvoyes += contenu.length
  const r = await fetch(urlRelais(salon, nomCase), {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: contenu,
  })
  if (!r.ok) throw new ErreurTransfert('relais', `Relais : HTTP ${r.status}`)
}

async function attendre(
  salon: string,
  nomCase: NomCase,
  signal: AbortSignal,
  bilan: BilanRelais,
): Promise<string> {
  const fin = Date.now() + ATTENTE_MAX_MS
  while (Date.now() < fin) {
    if (signal.aborted) throw new ErreurTransfert('annule', 'Annulé')
    bilan.requetes += 1
    const r = await fetch(urlRelais(salon, nomCase), { signal, cache: 'no-store' })
    if (r.status === 200) return (await r.text()).trim()
    if (r.status !== 204) throw new ErreurTransfert('relais', `Relais : HTTP ${r.status}`)
    await new Promise((ok) => setTimeout(ok, INTERVALLE_MS))
  }
  throw new ErreurTransfert('delai', 'Délai dépassé')
}

// ——— Erreurs ———————————————————————————————————————————————————————————

export type CodeErreur =
  | 'relais' // le relais ne répond pas (hors ligne, installation interne)
  | 'delai' // personne n'a scanné le code à temps
  | 'lien' // lien incomplet ou clé erronée
  | 'connexion' // les deux appareils ne parviennent pas à se joindre
  | 'webrtc' // navigateur sans WebRTC
  | 'annule'

export class ErreurTransfert extends Error {
  readonly code: CodeErreur
  constructor(code: CodeErreur, message: string) {
    super(message)
    this.code = code
  }
}

// ——— Lien du code QR ———————————————————————————————————————————————————

export interface Invitation {
  salon: string
  cle: string
}

/** Lit `#s=…&k=…` dans l'adresse ; `null` si la page a été ouverte sans lien. */
export function lireInvitation(hash: string): Invitation | null {
  const p = new URLSearchParams(hash.replace(/^#/, ''))
  const salon = p.get('s')
  const cle = p.get('k')
  if (!salon || !cle || !/^[A-Za-z0-9_-]{22,64}$/.test(salon) || !/^[A-Za-z0-9_-]{43}$/.test(cle)) {
    return null
  }
  return { salon, cle }
}

export function lienInvitation(base: string, inv: Invitation): string {
  return `${base}#s=${inv.salon}&k=${inv.cle}`
}

// ——— Connexion —————————————————————————————————————————————————————————

export function webrtcDisponible(): boolean {
  return typeof RTCPeerConnection !== 'undefined' && typeof crypto?.subtle !== 'undefined'
}

/** Attend la fin du rassemblement des adresses : une seule offre, complète. */
function rassemblement(pc: RTCPeerConnection): Promise<void> {
  if (pc.iceGatheringState === 'complete') return Promise.resolve()
  return new Promise((ok) => {
    const minuterie = setTimeout(ok, RASSEMBLEMENT_MAX_MS)
    pc.addEventListener('icegatheringstatechange', () => {
      if (pc.iceGatheringState === 'complete') {
        clearTimeout(minuterie)
        ok()
      }
    })
  })
}

function canalOuvert(canal: RTCDataChannel, signal: AbortSignal): Promise<void> {
  if (canal.readyState === 'open') return Promise.resolve()
  return new Promise((ok, echec) => {
    const minuterie = setTimeout(
      () => echec(new ErreurTransfert('connexion', 'Connexion directe impossible')),
      30_000,
    )
    canal.addEventListener('open', () => {
      clearTimeout(minuterie)
      ok()
    })
    signal.addEventListener('abort', () => {
      clearTimeout(minuterie)
      echec(new ErreurTransfert('annule', 'Annulé'))
    })
  })
}

// ——— Protocole sur le canal ————————————————————————————————————————————

interface MessageDebut {
  t: 'debut'
  id: string
  nom: string
  taille: number
  type: string
}
interface MessageFin {
  t: 'fin'
  id: string
  empreinte: string
}

export interface FichierRecu {
  id: string
  nom: string
  taille: number
  type: string
  recus: number
  /** Présent une fois le fichier complet et son empreinte comparée. */
  blob?: Blob
  /** `true` si l'empreinte SHA-256 recalculée correspond à celle annoncée. */
  verifie?: boolean
}

export interface FichierEnvoye {
  id: string
  nom: string
  taille: number
  envoyes: number
  termine: boolean
}

export interface Evenements {
  /** L'autre appareil est connecté : on peut envoyer et recevoir. */
  connecte: () => void
  /** La connexion est tombée (onglet fermé, réseau perdu). */
  deconnecte: () => void
  recu: (f: FichierRecu) => void
  envoye: (f: FichierEnvoye) => void
}

/**
 * Une session de transfert, d'un côté ou de l'autre. L'appareil qui affiche
 * le code QR est l'« hôte » ; celui qui le scanne, l'« invité ». Une fois
 * connectés, les deux peuvent envoyer comme recevoir.
 */
export class SessionTransfert {
  readonly bilanRelais: BilanRelais = { requetes: 0, octetsEnvoyes: 0 }
  private pc: RTCPeerConnection | null = null
  private canal: RTCDataChannel | null = null
  private readonly abandon = new AbortController()
  private file: Promise<void> = Promise.resolve()
  private enCours: { debut: MessageDebut; morceaux: ArrayBuffer[]; recus: number } | null = null

  private readonly ev: Partial<Evenements>

  constructor(ev: Partial<Evenements>) {
    this.ev = ev
  }

  /** Côté hôte : prépare l'offre, la dépose, rend le lien à mettre en QR. */
  async ouvrir(base: string): Promise<{ lien: string; connexion: Promise<void> }> {
    if (!webrtcDisponible()) throw new ErreurTransfert('webrtc', 'WebRTC indisponible')
    const inv: Invitation = { salon: versBase64Url(aleatoire(16)), cle: versBase64Url(aleatoire(32)) }
    const cle = await importerCle(depuisBase64Url(inv.cle))

    const pc = this.creerConnexion()
    const canal = pc.createDataChannel('fichiers', { ordered: true })
    this.brancherCanal(canal)
    await pc.setLocalDescription(await pc.createOffer())
    await rassemblement(pc)
    await deposer(inv.salon, 'offre', await chiffrer(cle, JSON.stringify(pc.localDescription)), this.bilanRelais)

    const connexion = (async () => {
      const message = await attendre(inv.salon, 'reponse', this.abandon.signal, this.bilanRelais)
      let reponse: RTCSessionDescriptionInit
      try {
        reponse = JSON.parse(await dechiffrer(cle, message))
      } catch {
        throw new ErreurTransfert('lien', 'Réponse illisible')
      }
      await pc.setRemoteDescription(reponse)
      await canalOuvert(canal, this.abandon.signal)
    })()
    return { lien: lienInvitation(base, inv), connexion }
  }

  /** Côté invité : lit l'offre du relais, y répond, attend le canal. */
  async rejoindre(inv: Invitation): Promise<void> {
    if (!webrtcDisponible()) throw new ErreurTransfert('webrtc', 'WebRTC indisponible')
    let cle: CryptoKey
    try {
      cle = await importerCle(depuisBase64Url(inv.cle))
    } catch {
      throw new ErreurTransfert('lien', 'Clé invalide')
    }
    const message = await attendre(inv.salon, 'offre', this.abandon.signal, this.bilanRelais)
    let offre: RTCSessionDescriptionInit
    try {
      offre = JSON.parse(await dechiffrer(cle, message))
    } catch {
      throw new ErreurTransfert('lien', 'Offre illisible')
    }

    const pc = this.creerConnexion()
    const canalPromis = new Promise<RTCDataChannel>((ok) => {
      pc.addEventListener('datachannel', (e) => ok(e.channel))
    })
    await pc.setRemoteDescription(offre)
    await pc.setLocalDescription(await pc.createAnswer())
    await rassemblement(pc)
    await deposer(inv.salon, 'reponse', await chiffrer(cle, JSON.stringify(pc.localDescription)), this.bilanRelais)

    const canal = await Promise.race([
      canalPromis,
      new Promise<never>((_, echec) =>
        setTimeout(() => echec(new ErreurTransfert('connexion', 'Connexion directe impossible')), 30_000),
      ),
    ])
    this.brancherCanal(canal)
    await canalOuvert(canal, this.abandon.signal)
  }

  /** Met des fichiers en file d'envoi ; ils partent l'un après l'autre. */
  envoyer(fichiers: File[]) {
    for (const f of fichiers) {
      this.file = this.file.then(() => this.envoyerUn(f)).catch(() => undefined)
    }
    return this.file
  }

  fermer() {
    this.abandon.abort()
    this.canal?.close()
    this.pc?.close()
    this.canal = null
    this.pc = null
  }

  private creerConnexion(): RTCPeerConnection {
    const pc = new RTCPeerConnection({ iceServers: SERVEURS_ICE })
    pc.addEventListener('connectionstatechange', () => {
      if (pc.connectionState === 'failed' || pc.connectionState === 'closed') this.ev.deconnecte?.()
    })
    this.pc = pc
    return pc
  }

  private brancherCanal(canal: RTCDataChannel) {
    canal.binaryType = 'arraybuffer'
    canal.bufferedAmountLowThreshold = TAMPON_BAS
    canal.addEventListener('open', () => this.ev.connecte?.())
    canal.addEventListener('close', () => this.ev.deconnecte?.())
    canal.addEventListener('message', (e) => void this.recevoir(e.data))
    this.canal = canal
  }

  private async envoyerUn(f: File) {
    const canal = this.canal
    if (!canal || canal.readyState !== 'open') return
    const id = versBase64Url(aleatoire(8))
    const donnees = await f.arrayBuffer()
    const empreinte = await empreinteSha256(donnees)
    const suivi: FichierEnvoye = { id, nom: f.name, taille: f.size, envoyes: 0, termine: false }
    const debut: MessageDebut = { t: 'debut', id, nom: f.name, taille: f.size, type: f.type }
    canal.send(JSON.stringify(debut))
    this.ev.envoye?.({ ...suivi })

    for (let pos = 0; pos < donnees.byteLength; pos += TAILLE_MORCEAU) {
      if (canal.readyState !== 'open') return
      if (canal.bufferedAmount > TAMPON_HAUT) {
        await new Promise<void>((ok) =>
          canal.addEventListener('bufferedamountlow', () => ok(), { once: true }),
        )
      }
      const morceau = donnees.slice(pos, pos + TAILLE_MORCEAU)
      canal.send(morceau)
      suivi.envoyes = Math.min(f.size, pos + morceau.byteLength)
      // Mise à jour de l'interface tous les ~256 Ko, pas à chaque morceau.
      if ((pos / TAILLE_MORCEAU) % 16 === 0) this.ev.envoye?.({ ...suivi })
    }
    const fin: MessageFin = { t: 'fin', id, empreinte }
    canal.send(JSON.stringify(fin))
    suivi.envoyes = f.size
    suivi.termine = true
    this.ev.envoye?.({ ...suivi })
  }

  private async recevoir(donnee: unknown) {
    if (typeof donnee === 'string') {
      let m: MessageDebut | MessageFin
      try {
        m = JSON.parse(donnee)
      } catch {
        return
      }
      if (m.t === 'debut') {
        this.enCours = { debut: m, morceaux: [], recus: 0 }
        this.ev.recu?.({ id: m.id, nom: m.nom, taille: m.taille, type: m.type, recus: 0 })
      } else if (m.t === 'fin' && this.enCours && this.enCours.debut.id === m.id) {
        const { debut, morceaux, recus } = this.enCours
        this.enCours = null
        const blob = new Blob(morceaux, { type: debut.type || 'application/octet-stream' })
        const verifie =
          recus === debut.taille && (await empreinteSha256(await blob.arrayBuffer())) === m.empreinte
        this.ev.recu?.({ id: debut.id, nom: debut.nom, taille: debut.taille, type: debut.type, recus, blob, verifie })
      }
      return
    }
    if (donnee instanceof ArrayBuffer && this.enCours) {
      this.enCours.morceaux.push(donnee)
      this.enCours.recus += donnee.byteLength
      const { debut, recus } = this.enCours
      if (this.enCours.morceaux.length % 16 === 0) {
        this.ev.recu?.({ id: debut.id, nom: debut.nom, taille: debut.taille, type: debut.type, recus })
      }
    }
  }
}
