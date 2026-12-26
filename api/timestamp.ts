/**
 * Relais d'horodatage RFC 3161 (fonction serverless Vercel, exécution Node).
 *
 * Raison d'être : un navigateur ne peut pas appeler une autorité
 * d'horodatage directement — aucune n'expose d'en-têtes CORS. Ce relais
 * transmet la requête telle quelle et renvoie la réponse telle quelle.
 *
 * Ce qui transite : une requête RFC 3161, c'est-à-dire l'empreinte SHA-256
 * de la valeur de signature — 32 octets — et rien d'autre. Jamais le
 * document, jamais une page, jamais un extrait. Le relais ne journalise pas
 * le corps, ne le stocke pas, et refuse tout ce qui dépasse 8 Ko : une
 * requête d'horodatage légitime pèse une centaine d'octets.
 *
 * L'autorité par défaut est DigiCert (gratuite, publique, largement reconnue
 * par les lecteurs PDF). La variable d'environnement TSA_URL permet d'en
 * désigner une autre — par exemple https://freetsa.org/tsr — sans redéployer
 * le code de la page.
 */
import type { IncomingMessage, ServerResponse } from 'node:http'

/** Autorité d'horodatage par défaut : gratuite, publique, sans inscription. */
const TSA_PAR_DEFAUT = 'http://timestamp.digicert.com'

/** Une requête RFC 3161 pèse quelques dizaines d'octets ; 8 Ko est déjà large. */
const TAILLE_MAX = 8 * 1024

/** Au-delà, on rend la main plutôt que de faire attendre la page. */
const DELAI_MS = 15_000

const TYPE_REQUETE = 'application/timestamp-query'
const TYPE_REPONSE = 'application/timestamp-reply'

type Requete = IncomingMessage & { body?: unknown; method?: string }
type Reponse = ServerResponse & {
  status: (code: number) => Reponse
  send: (corps: string | Buffer) => void
  setHeader: (nom: string, valeur: string) => void
}

/** Lit le corps brut, que Vercel l'ait déjà mis en tampon ou non. */
async function corpsBrut(req: Requete): Promise<Buffer> {
  if (Buffer.isBuffer(req.body)) return req.body
  if (typeof req.body === 'string') return Buffer.from(req.body, 'binary')

  const morceaux: Buffer[] = []
  let total = 0
  for await (const morceau of req) {
    const tampon = Buffer.isBuffer(morceau) ? morceau : Buffer.from(morceau as Uint8Array)
    total += tampon.length
    if (total > TAILLE_MAX) throw new Error('trop-grand')
    morceaux.push(tampon)
  }
  return Buffer.concat(morceaux)
}

export default async function handler(req: Requete, res: Reponse): Promise<void> {
  // Rien n'est mis en cache : ni la requête, ni la réponse, nulle part.
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, max-age=0')
  res.setHeader('Referrer-Policy', 'no-referrer')
  res.setHeader('X-Content-Type-Options', 'nosniff')

  if (req.method === 'OPTIONS') {
    res.setHeader('Allow', 'POST')
    res.status(204).send('')
    return
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    res.status(405).send('Méthode non autorisée.')
    return
  }
  // Le client (src/lib/pades.ts) annonce toujours le type RFC 3161 : un autre
  // type — formulaire, JSON, texte — n'a rien à faire ici et n'est pas relayé.
  const typeRecu = String(req.headers['content-type'] ?? '').split(';')[0].trim().toLowerCase()
  if (typeRecu !== TYPE_REQUETE) {
    res.status(415).send(`Type attendu : ${TYPE_REQUETE}.`)
    return
  }

  let requete: Buffer
  try {
    requete = await corpsBrut(req)
  } catch {
    res.status(413).send("Requête d'horodatage trop volumineuse.")
    return
  }

  if (requete.length === 0) {
    res.status(400).send("Requête d'horodatage vide.")
    return
  }
  if (requete.length > TAILLE_MAX) {
    res.status(413).send("Requête d'horodatage trop volumineuse.")
    return
  }
  // Une TimeStampReq est une SEQUENCE DER : premier octet 0x30. Ce contrôle
  // sommaire évite de relayer n'importe quoi vers un tiers.
  if (requete[0] !== 0x30) {
    res.status(400).send("Le corps n'est pas une requête RFC 3161.")
    return
  }

  const autorite = process.env.TSA_URL || TSA_PAR_DEFAUT
  const abandon = AbortSignal.timeout(DELAI_MS)

  try {
    const amont = await fetch(autorite, {
      method: 'POST',
      headers: {
        'Content-Type': TYPE_REQUETE,
        'Content-Length': String(requete.length),
        Accept: TYPE_REPONSE,
      },
      body: requete,
      signal: abandon,
    })

    if (!amont.ok) {
      res.status(502).send(`Autorité d'horodatage indisponible (HTTP ${amont.status}).`)
      return
    }

    const reponse = Buffer.from(await amont.arrayBuffer())
    res.setHeader('Content-Type', TYPE_REPONSE)
    res.setHeader('Content-Length', String(reponse.length))
    res.status(200).send(reponse)
  } catch {
    res.status(504).send("Autorité d'horodatage injoignable.")
  }
}
