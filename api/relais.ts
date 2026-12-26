/**
 * Relais de mise en relation pour le transfert d'un appareil à l'autre
 * (fonction serverless Vercel, exécution Node).
 *
 * Raison d'être : deux navigateurs qui veulent se parler directement (WebRTC)
 * doivent d'abord s'échanger une « offre » et une « réponse » de connexion —
 * quelques kilo-octets de paramètres réseau. Il leur faut un endroit commun
 * pour les déposer : c'est ce relais, et rien d'autre.
 *
 * Ce qui transite : deux messages par transfert, CHIFFRÉS dans le navigateur
 * (AES-GCM) avec une clé qui voyage dans le code QR, après le `#` de
 * l'adresse — partie qu'un navigateur n'envoie jamais à un serveur. Le relais
 * ne voit donc que des octets illisibles, et ne pourrait pas substituer ses
 * propres paramètres sans que le déchiffrement échoue. Jamais le fichier :
 * celui-ci passe ensuite d'un appareil à l'autre, hors de ce relais.
 *
 * Conservation : cache d'exécution de Vercel (mémoire du projet, par région),
 * cinq minutes au plus, puis effacé. Pas de base de données, pas de journal
 * du contenu. Chaque case s'écrit une seule fois : personne ne peut remplacer
 * une offre ou une réponse déjà déposée.
 */
import type { IncomingMessage, ServerResponse } from 'node:http'
import { getCache } from '@vercel/functions'

/** Une offre WebRTC complète chiffrée tient en 4 à 8 Ko ; 32 Ko est large. */
const TAILLE_MAX = 32 * 1024

/** Durée de vie d'une case : le temps de scanner le code QR. */
const DUREE_S = 300

/** Identifiant de salon : 16 octets aléatoires en base64url (22 caractères). */
const SALON = /^[A-Za-z0-9_-]{22,64}$/

/** Les deux seules cases d'un salon. */
const CASES = new Set(['offre', 'reponse'])

/** Contenu accepté : du base64url, rien d'autre (sortie du chiffrement). */
const CONTENU = /^[A-Za-z0-9_-]+$/

type Requete = IncomingMessage & { body?: unknown; method?: string; url?: string }
type Reponse = ServerResponse & {
  status: (code: number) => Reponse
  send: (corps: string | Buffer) => void
  setHeader: (nom: string, valeur: string) => void
}

/** Lit le corps brut, que Vercel l'ait déjà mis en tampon ou non. */
async function corpsTexte(req: Requete): Promise<string> {
  if (typeof req.body === 'string') return req.body
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8')

  const morceaux: Buffer[] = []
  let total = 0
  for await (const morceau of req) {
    const tampon = Buffer.isBuffer(morceau) ? morceau : Buffer.from(morceau as Uint8Array)
    total += tampon.length
    if (total > TAILLE_MAX) throw new Error('trop-grand')
    morceaux.push(tampon)
  }
  return Buffer.concat(morceaux).toString('utf8')
}

export default async function handler(req: Requete, res: Reponse): Promise<void> {
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Content-Type', 'text/plain; charset=utf-8')

  const params = new URL(req.url ?? '/', 'http://relais').searchParams
  const salon = params.get('salon') ?? ''
  const nomCase = params.get('case') ?? ''
  if (!SALON.test(salon) || !CASES.has(nomCase)) {
    res.status(400).send('Salon ou case invalide.')
    return
  }

  const cache = getCache({ namespace: 'relais' })
  const cle = `${salon}:${nomCase}`

  if (req.method === 'GET') {
    const valeur = await cache.get(cle)
    if (typeof valeur !== 'string') {
      // Pas encore déposé : l'autre appareil n'a pas fini. Le client réessaie.
      res.status(204).send('')
      return
    }
    res.status(200).send(valeur)
    return
  }

  if (req.method === 'POST') {
    let contenu: string
    try {
      contenu = (await corpsTexte(req)).trim()
    } catch {
      res.status(413).send('Message trop volumineux.')
      return
    }
    if (!contenu || contenu.length > TAILLE_MAX || !CONTENU.test(contenu)) {
      res.status(400).send('Message invalide.')
      return
    }
    // Une case ne s'écrit qu'une fois : un tiers qui connaîtrait le salon ne
    // pourrait pas remplacer l'offre ou la réponse déjà déposée.
    if ((await cache.get(cle)) != null) {
      res.status(409).send('Déjà déposé.')
      return
    }
    await cache.set(cle, contenu, { ttl: DUREE_S, name: 'relais-transfert' })
    res.status(201).send('')
    return
  }

  res.setHeader('Allow', 'GET, POST')
  res.status(405).send('Méthode non autorisée.')
}
