/**
 * Signature cryptographique PAdES-B-B (option B-T avec horodatage RFC 3161).
 *
 * Tout se passe dans la page : le fichier .p12/.pfx est déchiffré ici, la clé
 * privée est importée dans WebCrypto en mode non exportable, et ni la clé ni
 * le mot de passe ni le document ne sont transmis à quoi que ce soit. La
 * seule exception, explicitement optionnelle et désactivée par défaut, est
 * l'horodatage : seuls 32 octets — l'empreinte SHA-256 de la signature — sont
 * relayés vers une autorité d'horodatage par /api/timestamp.
 *
 * Honnêteté juridique : avec le certificat de l'utilisateur, le résultat est
 * une signature électronique AVANCÉE. Une signature QUALIFIÉE au sens de la
 * SCSE (ZertES) ou d'eIDAS suppose un certificat qualifié détenu sur un
 * dispositif sécurisé ou un service de confiance qualifié — un navigateur et
 * un fichier .p12 ne peuvent pas la produire.
 *
 * Module lourd (pkijs, asn1js, node-forge) : il n'est chargé qu'à la demande,
 * par import différé depuis la page de l'outil.
 */
import type { PDFDocument, PDFRef } from 'pdf-lib'
import * as asn1js from 'asn1js'
import * as pkijs from 'pkijs'
// Sous-modules seulement : l'entrée complète de node-forge tire TLS, SSH,
// ed25519 et le journal, qui n'ont rien à faire dans un lot de signature.
import forge from 'node-forge/lib/forge.js'
import 'node-forge/lib/pkcs12.js'
import 'node-forge/lib/md.all.js'
import { chargerPdfLib } from './bibliotheques'
import { loadPdf } from './pdf'
import { enLatin1, formaterDatePdf, pdfDejaSigne } from './pdfsig'

export { pdfDejaSigne }

/* ------------------------------------------------------------------ */
/* Identifiants d'objets utilisés                                       */
/* ------------------------------------------------------------------ */

const OID_DATA = '1.2.840.113549.1.7.1'
const OID_SIGNED_DATA = '1.2.840.113549.1.7.2'
const OID_SHA256 = '2.16.840.1.101.3.4.2.1'
const OID_ATTR_CONTENT_TYPE = '1.2.840.113549.1.9.3'
const OID_ATTR_MESSAGE_DIGEST = '1.2.840.113549.1.9.4'
const OID_ATTR_SIGNING_TIME = '1.2.840.113549.1.9.5'
const OID_ATTR_SIGNING_CERTIFICATE_V2 = '1.2.840.113549.1.9.16.2.47'
const OID_ATTR_SIGNATURE_TIMESTAMP = '1.2.840.113549.1.9.16.2.14'

/** Relais d'horodatage : même origine que le site, donc conforme à la CSP `connect-src 'self'`. */
const URL_HORODATAGE = '/api/timestamp'

/* ------------------------------------------------------------------ */
/* Chargement du certificat (PKCS#12)                                   */
/* ------------------------------------------------------------------ */

export interface CertificatCharge {
  /** Chaîne complète au format DER, feuille en premier. */
  chaine: Uint8Array[]
  /** Clé privée importée dans WebCrypto, non exportable. */
  cle: CryptoKey
  nomCommun: string
  organisation: string
  emetteur: string
  valideDu: Date | null
  valideAu: Date | null
  numeroSerie: string
}

/** Erreurs reconnues par l'interface, pour afficher le bon message. */
export type MotifEchecCertificat = 'mot-de-passe' | 'format' | 'sans-cle' | 'cle-non-rsa'

export class ErreurCertificat extends Error {
  motif: MotifEchecCertificat
  constructor(motif: MotifEchecCertificat, message: string) {
    super(message)
    this.name = 'ErreurCertificat'
    this.motif = motif
  }
}

/** Installe le moteur cryptographique de pkijs sur WebCrypto (navigateur comme Node ≥ 20). */
function preparerMoteur(): void {
  const sousJacent = globalThis.crypto
  if (!sousJacent?.subtle) throw new Error('WebCrypto indisponible dans cet environnement.')
  // Le cast contourne une divergence de typage entre lib.dom (SubtleCrypto)
  // et l'interface ICryptoEngine de pkijs : à l'exécution, c'est bien le
  // WebCrypto de la plateforme qui travaille.
  const moteur = new pkijs.CryptoEngine({
    name: 'vellum',
    crypto: sousJacent,
    subtle: sousJacent.subtle,
  }) as unknown as pkijs.ICryptoEngine
  pkijs.setEngine('vellum', moteur)
}

function texteDepuisOctets(bytes: Uint8Array): string {
  return enLatin1(bytes)
}

function octetsDepuisTexte(texte: string): Uint8Array {
  const out = new Uint8Array(texte.length)
  for (let i = 0; i < texte.length; i++) out[i] = texte.charCodeAt(i) & 0xff
  return out
}

/** Valeur d'un attribut du sujet ou de l'émetteur d'un certificat forge. */
function attributDe(nom: forge.pki.Certificate['subject'], nomCourt: string): string {
  const attribut = nom.attributes.find((a) => a.shortName === nomCourt || a.name === nomCourt)
  const valeur = attribut?.value
  return typeof valeur === 'string' ? valeur : ''
}

/**
 * Ouvre un fichier PKCS#12 et en tire la chaîne de certificats et la clé
 * privée. node-forge s'occupe du déchiffrement du conteneur (il couvre les
 * anciens chiffrements PBES1/RC2 que WebCrypto ne connaît pas), WebCrypto
 * s'occupe ensuite de la signature elle-même.
 */
export async function chargerCertificat(
  p12: Uint8Array,
  motDePasse: string,
): Promise<CertificatCharge> {
  let conteneur: forge.pkcs12.Pkcs12Pfx
  try {
    const asn1 = forge.asn1.fromDer(forge.util.createBuffer(texteDepuisOctets(p12)))
    conteneur = forge.pkcs12.pkcs12FromAsn1(asn1, motDePasse)
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e)
    if (/mac|password|invalid password|verify/i.test(message)) {
      throw new ErreurCertificat('mot-de-passe', message)
    }
    if (/RSAPrivateKey|Cannot read private key|unsupported/i.test(message)) {
      throw new ErreurCertificat('cle-non-rsa', message)
    }
    throw new ErreurCertificat('format', message)
  }

  const sacsCle = [
    ...(conteneur.getBags({ bagType: forge.pki.oids.pkcs8ShroudedKeyBag })[
      forge.pki.oids.pkcs8ShroudedKeyBag
    ] ?? []),
    ...(conteneur.getBags({ bagType: forge.pki.oids.keyBag })[forge.pki.oids.keyBag] ?? []),
  ]
  const cleForge = sacsCle.find((sac) => sac.key)?.key
  if (!cleForge) throw new ErreurCertificat('sans-cle', 'Aucune clé privée dans ce fichier.')

  const sacsCert = conteneur.getBags({ bagType: forge.pki.oids.certBag })[forge.pki.oids.certBag] ?? []
  const certificats = sacsCert.map((sac) => sac.cert).filter((c): c is forge.pki.Certificate => !!c)
  if (certificats.length === 0) {
    throw new ErreurCertificat('format', 'Aucun certificat dans ce fichier.')
  }

  // La feuille est le certificat dont la clé publique correspond à la clé
  // privée ; les autres forment la chaîne, replacée derrière elle.
  const publique = forge.pki.setRsaPublicKey(
    (cleForge as forge.pki.rsa.PrivateKey).n,
    (cleForge as forge.pki.rsa.PrivateKey).e,
  )
  const empreintePublique = forge.pki.publicKeyToPem(publique)
  const indexFeuille = certificats.findIndex(
    (c) => forge.pki.publicKeyToPem(c.publicKey as forge.pki.rsa.PublicKey) === empreintePublique,
  )
  const feuille = certificats[indexFeuille === -1 ? 0 : indexFeuille]
  const ordonnes = [feuille, ...certificats.filter((c) => c !== feuille)]

  const chaine = ordonnes.map((c) =>
    octetsDepuisTexte(forge.asn1.toDer(forge.pki.certificateToAsn1(c)).getBytes()),
  )

  let cle: CryptoKey
  try {
    const pkcs8 = forge.asn1
      .toDer(forge.pki.wrapRsaPrivateKey(forge.pki.privateKeyToAsn1(cleForge)))
      .getBytes()
    const sousJacent = globalThis.crypto
    if (!sousJacent?.subtle) throw new Error('WebCrypto indisponible dans cet environnement.')
    cle = await sousJacent.subtle.importKey(
      'pkcs8',
      enArrayBuffer(octetsDepuisTexte(pkcs8)),
      { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' },
      // Non exportable : même le code de la page ne peut plus relire la clé.
      false,
      ['sign'],
    )
  } catch (e) {
    throw new ErreurCertificat('cle-non-rsa', e instanceof Error ? e.message : String(e))
  }

  return {
    chaine,
    cle,
    nomCommun: attributDe(feuille.subject, 'CN'),
    organisation: attributDe(feuille.subject, 'O'),
    emetteur: attributDe(feuille.issuer, 'CN') || attributDe(feuille.issuer, 'O'),
    valideDu: feuille.validity.notBefore ?? null,
    valideAu: feuille.validity.notAfter ?? null,
    // Même présentation que le vérificateur : zéros de tête retirés, majuscules.
    numeroSerie: feuille.serialNumber.replace(/^0+(?=..)/, '').toUpperCase(),
  }
}

/* ------------------------------------------------------------------ */
/* Apparence visible                                                    */
/* ------------------------------------------------------------------ */

export interface ApparenceSignature {
  /** Index de page, à partir de 0. */
  page: number
  /** Centre du cartouche, en fraction de la page (0–1). */
  x: number
  y: number
  /** Largeur du cartouche, en fraction de la largeur de page. */
  largeur: number
  /** Image PNG facultative (signature manuscrite), en data URL. */
  image?: string
  /** Rapport hauteur/largeur de l'image, pour ne pas la déformer. */
  ratioImage?: number
}

export interface OptionsSignature {
  pdf: Uint8Array
  certificat: CertificatCharge
  /** Nom affiché dans le cartouche et dans /Name ; à défaut, le CN du certificat. */
  nom?: string
  motif?: string
  lieu?: string
  contact?: string
  date?: Date
  /** Absente : signature invisible (aucun cartouche sur la page). */
  apparence?: ApparenceSignature
  /** Horodatage RFC 3161 — désactivé par défaut, voir l'en-tête du module. */
  horodatage?: boolean
  /**
   * Libellés du cartouche, pour rester dans la langue de l'interface.
   * `separateur` porte l'espace insécable avant le deux-points, propre au
   * français : « Signé par : X » en français, « Inhaber: X » en allemand.
   */
  libelles?: { signePar: string; date: string; motif: string; separateur: string }
  /** Étiquette de langue pour la date du cartouche (ex. « de-CH »). */
  locale?: string
}

export interface ResultatSignature {
  pdf: Uint8Array
  /** Vrai si un jeton d'horodatage a bien été incorporé. */
  horodate: boolean
  /** Nom de l'autorité d'horodatage, tel que porté par son certificat. */
  autoriteHorodatage?: string
  /** Renseigné quand l'horodatage a été demandé mais n'a pas abouti. */
  erreurHorodatage?: string
}

/* ------------------------------------------------------------------ */
/* Construction du PDF porteur du gabarit de signature                  */
/* ------------------------------------------------------------------ */

/** Gabarit du /ByteRange : quatre nombres de largeur fixe, réécrits après coup sans changer la longueur. */
const BYTERANGE_GABARIT = 9999999999

/** Taille réservée à /Contents, ajustée à la chaîne et à l'horodatage demandés. */
function tailleReservee(chaine: Uint8Array[], horodatage: boolean): number {
  const certificats = chaine.reduce((total, c) => total + c.length, 0)
  const brut = 4096 + certificats + (horodatage ? 12288 : 0)
  return Math.ceil(brut / 512) * 512
}

/* ------------------------------------------------------------------ */
/* Cartouche visible                                                    */
/* ------------------------------------------------------------------ */

interface CartouchePose {
  ref: PDFRef
  rect: [number, number, number, number]
}

/**
 * Construit le flux d'apparence (/AP /N) du cartouche : un Form XObject
 * autonome, avec sa propre police et, le cas échéant, l'image de la
 * signature manuscrite. C'est ce que les lecteurs affichent dans le champ de
 * signature — le dessin n'est jamais posé dans le contenu de la page, pour
 * qu'il reste solidaire de la signature.
 */
async function poserCartouche(
  doc: PDFDocument,
  o: OptionsSignature,
  apparence: ApparenceSignature,
  StandardFonts: typeof import('pdf-lib').StandardFonts,
): Promise<CartouchePose> {
  const page = doc.getPage(apparence.page)
  const { width: largeurPage, height: hauteurPage } = page.getSize()
  const largeur = Math.min(largeurPage - 8, Math.max(72, apparence.largeur * largeurPage))

  const police = await doc.embedFont(StandardFonts.Helvetica)
  const policeGras = await doc.embedFont(StandardFonts.HelveticaBold)

  let hauteurImage = 0
  let refImage: PDFRef | undefined
  if (apparence.image) {
    const image = await doc.embedPng(apparence.image)
    refImage = image.ref
    const ratio = apparence.ratioImage ?? image.height / image.width
    hauteurImage = Math.min(largeur * ratio, largeur * 0.6)
  }

  const libelles = o.libelles ?? {
    signePar: 'Signé par',
    date: 'Date',
    motif: 'Motif',
    separateur: ' : ',
  }
  const nom = o.nom?.trim() || o.certificat.nomCommun || o.certificat.organisation
  const date = o.date ?? new Date()
  const separateur = libelles.separateur
  const lignes: { texte: string; gras: boolean }[] = [
    { texte: `${libelles.signePar}${separateur}${nom}`, gras: true },
    { texte: `${libelles.date}${separateur}${date.toLocaleString(o.locale ?? 'fr-CH')}`, gras: false },
  ]
  if (o.motif?.trim()) {
    lignes.push({ texte: `${libelles.motif}${separateur}${o.motif.trim()}`, gras: false })
  }

  const tailleTexte = Math.max(6, Math.min(9, largeur / 22))
  const interligne = tailleTexte * 1.45
  const marge = 4
  const hauteur = Math.max(28, hauteurImage + lignes.length * interligne + marge * 2)

  const operateurs: string[] = []
  operateurs.push('q', '0.6 w', '0.82 0.78 0.68 RG')
  operateurs.push(`0.3 0.3 ${(largeur - 0.6).toFixed(2)} ${(hauteur - 0.6).toFixed(2)} re S`, 'Q')

  if (refImage) {
    const largeurImage = Math.min(largeur - marge * 2, hauteurImage > 0 ? largeur - marge * 2 : 0)
    const hauteurDessinee = hauteurImage
    const yImage = hauteur - marge - hauteurDessinee
    operateurs.push(
      'q',
      `${largeurImage.toFixed(2)} 0 0 ${hauteurDessinee.toFixed(2)} ${marge.toFixed(2)} ${yImage.toFixed(2)} cm`,
      '/Img Do',
      'Q',
    )
  }

  let y = hauteur - marge - hauteurImage - tailleTexte
  for (const ligne of lignes) {
    const fonte = ligne.gras ? policeGras : police
    const nomRessource = ligne.gras ? '/Fg' : '/Fn'
    operateurs.push(
      'BT',
      `${nomRessource} ${tailleTexte.toFixed(2)} Tf`,
      '0.12 0.12 0.12 rg',
      `${marge.toFixed(2)} ${Math.max(marge, y).toFixed(2)} Td`,
      `${fonte.encodeText(ligne.texte).toString()} Tj`,
      'ET',
    )
    y -= interligne
  }

  const ressources = doc.context.obj(
    refImage
      ? { Font: { Fn: police.ref, Fg: policeGras.ref }, XObject: { Img: refImage } }
      : { Font: { Fn: police.ref, Fg: policeGras.ref } },
  )

  const flux = doc.context.stream(operateurs.join('\n'), {
    Type: 'XObject',
    Subtype: 'Form',
    FormType: 1,
    BBox: [0, 0, largeur, hauteur],
    Resources: ressources,
  })
  const ref = doc.context.register(flux)

  const centreX = Math.min(Math.max(apparence.x * largeurPage, largeur / 2), largeurPage - largeur / 2)
  const centreY = Math.min(
    Math.max(hauteurPage - apparence.y * hauteurPage, hauteur / 2),
    hauteurPage - hauteur / 2,
  )
  return {
    ref,
    rect: [centreX - largeur / 2, centreY - hauteur / 2, centreX + largeur / 2, centreY + hauteur / 2],
  }
}

/* ------------------------------------------------------------------ */
/* Attributs signés (CAdES)                                             */
/* ------------------------------------------------------------------ */

/**
 * Ordre DER d'un SET OF (X.690 §11.6) : les encodages sont triés par ordre
 * croissant, les plus courts complétés par des zéros. asn1js ne trie pas
 * seul ; sans ce tri, certains validateurs stricts refusent les attributs
 * signés.
 */
function trierPourSetOf(attributs: pkijs.Attribute[]): pkijs.Attribute[] {
  const encodes = attributs.map((attribut) => ({
    attribut,
    octets: new Uint8Array(attribut.toSchema().toBER(false)),
  }))
  encodes.sort((g, d) => {
    const longueur = Math.max(g.octets.length, d.octets.length)
    for (let i = 0; i < longueur; i++) {
      const a = i < g.octets.length ? g.octets[i] : 0
      const b = i < d.octets.length ? d.octets[i] : 0
      if (a !== b) return a - b
    }
    return 0
  })
  return encodes.map((e) => e.attribut)
}

/** Copie exacte en ArrayBuffer : asn1js et WebCrypto veulent un tampon dédié. */
function enArrayBuffer(bytes: Uint8Array): ArrayBuffer {
  const copie = new ArrayBuffer(bytes.length)
  new Uint8Array(copie).set(bytes)
  return copie
}

/**
 * Attribut ESS signing-certificate-v2, exigé par CAdES/PAdES : il lie la
 * signature au certificat exact du signataire (empreinte SHA-256 du DER),
 * ce qui empêche de rejouer la signature avec un autre certificat.
 */
function attributCertificatSignataire(
  feuille: pkijs.Certificate,
  empreinteCertificat: Uint8Array,
): pkijs.Attribute {
  const nomsEmetteur = new asn1js.Sequence({
    value: [
      new asn1js.Constructed({
        idBlock: { tagClass: 3, tagNumber: 4 },
        value: [feuille.issuer.toSchema()],
      }),
    ],
  })
  const essCertIdV2 = new asn1js.Sequence({
    value: [
      // hashAlgorithm omis : SHA-256 est la valeur par défaut de la structure.
      new asn1js.OctetString({ valueHex: enArrayBuffer(empreinteCertificat) }),
      new asn1js.Sequence({ value: [nomsEmetteur, feuille.serialNumber] }),
    ],
  })
  return new pkijs.Attribute({
    type: OID_ATTR_SIGNING_CERTIFICATE_V2,
    values: [new asn1js.Sequence({ value: [new asn1js.Sequence({ value: [essCertIdV2] })] })],
  })
}

/* ------------------------------------------------------------------ */
/* Horodatage RFC 3161                                                  */
/* ------------------------------------------------------------------ */

/**
 * Demande un jeton d'horodatage pour la signature.
 *
 * Ce qui part : 32 octets, l'empreinte SHA-256 de la valeur de signature.
 * Ni le document, ni une page, ni un extrait — l'autorité d'horodatage ne
 * peut rien reconstituer de ces 32 octets. Le relais /api/timestamp ne fait
 * que transmettre la requête, faute de CORS chez les autorités.
 */
async function demanderJeton(
  empreinteSignature: Uint8Array,
): Promise<{ jeton: asn1js.AsnType; autorite: string }> {
  const requete = new pkijs.TimeStampReq({
    version: 1,
    messageImprint: new pkijs.MessageImprint({
      hashAlgorithm: new pkijs.AlgorithmIdentifier({
        algorithmId: OID_SHA256,
        algorithmParams: new asn1js.Null(),
      }),
      hashedMessage: new asn1js.OctetString({ valueHex: enArrayBuffer(empreinteSignature) }),
    }),
    certReq: true,
    nonce: new asn1js.Integer({
      valueHex: enArrayBuffer(globalThis.crypto.getRandomValues(new Uint8Array(8))),
    }),
  })

  const reponse = await fetch(URL_HORODATAGE, {
    method: 'POST',
    headers: { 'Content-Type': 'application/timestamp-query' },
    body: requete.toSchema().toBER(false),
  })
  if (!reponse.ok) throw new Error(`Relais d'horodatage : HTTP ${reponse.status}`)

  const octets = new Uint8Array(await reponse.arrayBuffer())
  const tsr = pkijs.TimeStampResp.fromBER(octets)
  // 0 = granted, 1 = grantedWithMods ; tout le reste est un refus.
  if (tsr.status.status !== 0 && tsr.status.status !== 1) {
    throw new Error(`Autorité d'horodatage : statut ${tsr.status.status}`)
  }
  if (!tsr.timeStampToken) throw new Error("Réponse d'horodatage sans jeton.")

  // Nom de l'autorité, lu sur le certificat qui a scellé le jeton : c'est ce
  // que l'interface annonce à l'utilisateur.
  let autorite = ''
  try {
    const contenu = new pkijs.SignedData({ schema: tsr.timeStampToken.content })
    const certificatTsa = contenu.certificates?.find((c) => c instanceof pkijs.Certificate)
    if (certificatTsa instanceof pkijs.Certificate) {
      for (const paire of certificatTsa.subject.typesAndValues) {
        if (paire.type !== '2.5.4.3') continue
        const valeur = paire.value.valueBlock.value
        if (typeof valeur === 'string') autorite = valeur
        break
      }
    }
  } catch {
    /* Nom d'autorité illisible : le jeton reste parfaitement valable. */
  }

  return { jeton: tsr.timeStampToken.toSchema(), autorite }
}

/* ------------------------------------------------------------------ */
/* Signature                                                            */
/* ------------------------------------------------------------------ */

export type MotifEchecSignature = 'deja-signe' | 'chiffre' | 'trop-grand' | 'illisible'

export class ErreurSignature extends Error {
  motif: MotifEchecSignature
  constructor(motif: MotifEchecSignature, message: string) {
    super(message)
    this.name = 'ErreurSignature'
    this.motif = motif
  }
}

/** Réécrit une tranche d'octets en place, sans changer la longueur totale du fichier. */
function ecrireTexteA(cible: Uint8Array, position: number, texte: string): void {
  for (let i = 0; i < texte.length; i++) cible[position + i] = texte.charCodeAt(i) & 0xff
}

export async function signerPades(o: OptionsSignature): Promise<ResultatSignature> {
  if (pdfDejaSigne(o.pdf)) {
    throw new ErreurSignature(
      'deja-signe',
      'Ce document porte déjà une signature ; une deuxième exige une mise à jour incrémentale.',
    )
  }
  preparerMoteur()

  const { PDFHexString, PDFName, PDFNumber, PDFString, PDFArray, StandardFonts } =
    await chargerPdfLib()

  const date = o.date ?? new Date()
  const reserve = tailleReservee(o.certificat.chaine, !!o.horodatage)
  const gabaritContenu = '0'.repeat(reserve * 2)

  /* --- 1. PDF porteur du gabarit ---------------------------------- */

  let doc: PDFDocument
  try {
    doc = await loadPdf(o.pdf.slice())
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e)
    throw new ErreurSignature(/encrypted/i.test(message) ? 'chiffre' : 'illisible', message)
  }

  const context = doc.context
  const dictSignature = context.obj({
    Type: 'Sig',
    Filter: 'Adobe.PPKLite',
    SubFilter: 'ETSI.CAdES.detached',
    ByteRange: [0, BYTERANGE_GABARIT, BYTERANGE_GABARIT, BYTERANGE_GABARIT],
    Contents: PDFHexString.of(gabaritContenu),
    M: PDFString.of(formaterDatePdf(date)),
  })
  const nomSignataire = o.nom?.trim() || o.certificat.nomCommun
  if (nomSignataire) dictSignature.set(PDFName.of('Name'), PDFString.of(nomSignataire))
  if (o.motif?.trim()) dictSignature.set(PDFName.of('Reason'), PDFString.of(o.motif.trim()))
  if (o.lieu?.trim()) dictSignature.set(PDFName.of('Location'), PDFString.of(o.lieu.trim()))
  if (o.contact?.trim()) dictSignature.set(PDFName.of('ContactInfo'), PDFString.of(o.contact.trim()))
  const refSignature = context.register(dictSignature)

  const indexPage = o.apparence ? Math.min(Math.max(0, o.apparence.page), doc.getPageCount() - 1) : 0
  const page = doc.getPage(indexPage)
  const cartouche = o.apparence
    ? await poserCartouche(doc, o, { ...o.apparence, page: indexPage }, StandardFonts)
    : null

  const champ = context.obj({
    Type: 'Annot',
    Subtype: 'Widget',
    FT: 'Sig',
    Rect: cartouche ? cartouche.rect : [0, 0, 0, 0],
    V: refSignature,
    T: PDFString.of('Signature VellumPDF'),
    // 4 = imprimable ; 132 = imprimable + contenu verrouillé, convention des
    // signatures invisibles.
    F: cartouche ? 4 : 132,
    P: page.ref,
  })
  if (cartouche) champ.set(PDFName.of('AP'), context.obj({ N: cartouche.ref }))
  const refChamp = context.register(champ)

  const annotations = page.node.lookupMaybe(PDFName.of('Annots'), PDFArray)
  if (annotations) annotations.push(refChamp)
  else page.node.set(PDFName.of('Annots'), context.obj([refChamp]))

  const formulaire = doc.getForm()
  formulaire.acroForm.addField(refChamp)
  // SigFlags 3 = le document contient des signatures et ne doit pas être
  // réenregistré autrement qu'en mise à jour incrémentale.
  formulaire.acroForm.dict.set(PDFName.of('SigFlags'), PDFNumber.of(3))

  const octets = await doc.save({ useObjectStreams: false, updateFieldAppearances: false })

  /* --- 2. /ByteRange réel, puis empreinte ------------------------- */

  const texte = enLatin1(octets)
  const debutHex = texte.indexOf(gabaritContenu)
  if (debutHex < 1 || texte[debutHex - 1] !== '<') {
    throw new ErreurSignature('illisible', 'Gabarit de signature introuvable après enregistrement.')
  }
  const debutContenu = debutHex - 1
  const finContenu = debutHex + gabaritContenu.length + 1

  const gabaritByteRange = `[ 0 ${BYTERANGE_GABARIT} ${BYTERANGE_GABARIT} ${BYTERANGE_GABARIT} ]`
  const positionByteRange = texte.indexOf(gabaritByteRange)
  if (positionByteRange === -1) {
    throw new ErreurSignature('illisible', '/ByteRange introuvable après enregistrement.')
  }
  const byteRange: [number, number, number, number] = [
    0,
    debutContenu,
    finContenu,
    octets.length - finContenu,
  ]
  const reelByteRange = `[ 0 ${byteRange[1]} ${byteRange[2]} ${byteRange[3]} ]`.padEnd(
    gabaritByteRange.length,
    ' ',
  )
  ecrireTexteA(octets, positionByteRange, reelByteRange)

  const signe = new Uint8Array(byteRange[1] + byteRange[3])
  signe.set(octets.subarray(0, byteRange[1]), 0)
  signe.set(octets.subarray(byteRange[2], byteRange[2] + byteRange[3]), byteRange[1])
  const empreinte = new Uint8Array(
    await globalThis.crypto.subtle.digest('SHA-256', enArrayBuffer(signe)),
  )

  /* --- 3. CMS SignedData détaché ---------------------------------- */

  const certificats = o.certificat.chaine.map((der) => pkijs.Certificate.fromBER(enArrayBuffer(der)))
  const feuille = certificats[0]
  const empreinteCertificat = new Uint8Array(
    await globalThis.crypto.subtle.digest('SHA-256', enArrayBuffer(o.certificat.chaine[0])),
  )

  const attributs = trierPourSetOf([
    new pkijs.Attribute({
      type: OID_ATTR_CONTENT_TYPE,
      values: [new asn1js.ObjectIdentifier({ value: OID_DATA })],
    }),
    new pkijs.Attribute({
      type: OID_ATTR_SIGNING_TIME,
      values: [new asn1js.UTCTime({ valueDate: date })],
    }),
    new pkijs.Attribute({
      type: OID_ATTR_MESSAGE_DIGEST,
      values: [new asn1js.OctetString({ valueHex: enArrayBuffer(empreinte) })],
    }),
    attributCertificatSignataire(feuille, empreinteCertificat),
  ])

  const signedData = new pkijs.SignedData({
    version: 1,
    encapContentInfo: new pkijs.EncapsulatedContentInfo({ eContentType: OID_DATA }),
    signerInfos: [
      new pkijs.SignerInfo({
        version: 1,
        sid: new pkijs.IssuerAndSerialNumber({
          issuer: feuille.issuer,
          serialNumber: feuille.serialNumber,
        }),
      }),
    ],
    certificates: certificats,
  })
  signedData.signerInfos[0].signedAttrs = new pkijs.SignedAndUnsignedAttributes({
    type: 0,
    attributes: attributs,
  })
  await signedData.sign(o.certificat.cle, 0, 'SHA-256')

  /* --- 4. Horodatage facultatif (PAdES-B-T) ----------------------- */

  let horodate = false
  let autoriteHorodatage: string | undefined
  let erreurHorodatage: string | undefined
  if (o.horodatage) {
    try {
      const valeurSignature = signedData.signerInfos[0].signature.valueBlock.valueHexView
      const empreinteSignature = new Uint8Array(
        await globalThis.crypto.subtle.digest(
          'SHA-256',
          enArrayBuffer(new Uint8Array(valeurSignature)),
        ),
      )
      const { jeton, autorite } = await demanderJeton(empreinteSignature)
      signedData.signerInfos[0].unsignedAttrs = new pkijs.SignedAndUnsignedAttributes({
        type: 1,
        attributes: [new pkijs.Attribute({ type: OID_ATTR_SIGNATURE_TIMESTAMP, values: [jeton] })],
      })
      horodate = true
      autoriteHorodatage = autorite
    } catch (e) {
      // Un horodatage manqué ne doit jamais faire perdre la signature :
      // le document est produit sans jeton, et l'interface le dit.
      erreurHorodatage = e instanceof Error ? e.message : String(e)
    }
  }

  /* --- 5. Insertion du CMS dans /Contents ------------------------- */

  const enveloppe = new pkijs.ContentInfo({
    contentType: OID_SIGNED_DATA,
    content: signedData.toSchema(),
  })
  const der = new Uint8Array(enveloppe.toSchema().toBER(false))
  if (der.length > reserve) {
    throw new ErreurSignature(
      'trop-grand',
      `Signature de ${der.length} octets pour ${reserve} réservés.`,
    )
  }

  let hex = ''
  for (const octet of der) hex += octet.toString(16).padStart(2, '0').toUpperCase()
  ecrireTexteA(octets, debutHex, hex.padEnd(gabaritContenu.length, '0'))

  return { pdf: octets, horodate, autoriteHorodatage, erreurHorodatage }
}
