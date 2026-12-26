/**
 * QR-facture suisse : contenu du code QR et validations.
 *
 * Référence : Swiss Payment Standards, Implementation Guidelines for the
 * QR-bill (SIX), version 2.3, en vigueur depuis le 21.11.2025. Points que ce
 * module applique :
 * - en-tête « SPC », version « 0200 », codage « 1 » (UTF-8, jeu restreint) ;
 * - adresses structurées uniquement (type « S ») : le type combiné « K »
 *   n'est plus accepté depuis la version 2.3 ;
 * - IBAN suisse ou liechtensteinois (CH/LI, 21 caractères) ;
 * - QR-IBAN (identifiant d'institution 30000–31999) ⇒ référence QR (QRR,
 *   27 chiffres, contrôle modulo 10 récursif) obligatoire ; IBAN ordinaire ⇒
 *   référence créancier ISO 11649 (SCOR, « RF… ») ou aucune (NON) ;
 * - « créancier final » : champs réservés, laissés vides ;
 * - montant facultatif, 0.01 à 999 999 999.99, CHF ou EUR ;
 * - message non structuré et informations de facture : 140 caractères
 *   au plus à eux deux ;
 * - lignes séparées par un saut de ligne, sans saut de ligne final.
 *
 * Le jeu de caractères est de plus restreint à ce que la police Helvetica
 * du PDF sait imprimer (WinAnsi) : tout caractère refusé est signalé avec
 * le champ en cause, jamais remplacé en silence.
 */

export type Monnaie = 'CHF' | 'EUR'
export type TypeReference = 'QRR' | 'SCOR' | 'NON'

export interface Adresse {
  nom: string
  rue: string
  numero: string
  npa: string
  localite: string
  /** Code pays ISO 3166-1 alpha-2, par exemple « CH ». */
  pays: string
}

export interface DonneesQrFacture {
  iban: string
  creancier: Adresse
  /** Vide : montant laissé en blanc, à remplir par le payeur. */
  montant: string
  monnaie: Monnaie
  /** Facultatif : adresse du payeur. */
  debiteur: Adresse | null
  typeReference: TypeReference
  reference: string
  message: string
  /** Informations structurées de facture (Swico S1…), facultatives. */
  informationsFacture: string
}

/* ------------------------------------------------------------------ */
/* Nettoyage et formats                                                 */
/* ------------------------------------------------------------------ */

/**
 * Ponctuation typographique ramenée à son équivalent admis par la norme :
 * l'apostrophe courbe « ’ » (que macOS et iOS insèrent d'office dans
 * « Rue de l’Église »), les guillemets courbes, les tirets demi-cadratin et
 * cadratin. Ce sont des équivalences, pas des suppressions : tout autre
 * caractère hors norme reste signalé par caracteresRefuses.
 */
export function normaliserTexte(s: string): string {
  return s
    .replace(/[\u2018\u2019\u201A\u201B\u2032]/g, "'")
    .replace(/[\u201C\u201D\u201E\u2033]/g, '"')
    .replace(/[\u2013\u2014\u2212]/g, '-')
    .replace(/\u2026/g, '...')
}

/** Toutes les chaînes des données, normalisées (voir normaliserTexte). */
export function normaliserDonnees(d: DonneesQrFacture): DonneesQrFacture {
  const adr = (a: Adresse | null): Adresse | null =>
    a && (Object.fromEntries(Object.entries(a).map(([k, v]) => [k, normaliserTexte(v)])) as unknown as Adresse)
  return {
    ...d,
    creancier: adr(d.creancier)!,
    debiteur: adr(d.debiteur),
    message: normaliserTexte(d.message),
    informationsFacture: normaliserTexte(d.informationsFacture),
  }
}

export const sansEspaces = (s: string) => s.replace(/\s+/g, '').toUpperCase()

/** IBAN par groupes de quatre, comme imprimé sur le justificatif. */
export function formaterIban(iban: string): string {
  return sansEspaces(iban).replace(/(.{4})/g, '$1 ').trim()
}

/** Référence QR par groupes de cinq depuis la droite : « 21 00000 00003 13947 14300 09017 ». */
export function formaterReference(type: TypeReference, ref: string): string {
  const r = sansEspaces(ref)
  if (type === 'QRR') {
    const tete = r.length % 5
    const reste = r.slice(tete).replace(/(.{5})/g, '$1 ').trim()
    return tete ? `${r.slice(0, tete)} ${reste}` : reste
  }
  if (type === 'SCOR') return r.replace(/(.{4})/g, '$1 ').trim()
  return ''
}

/** Montant tel que codé dans le QR : point décimal, deux décimales, sans séparateur. */
export function normaliserMontant(saisie: string): string | null {
  const s = saisie.replace(/['’\s]/g, '').replace(',', '.')
  if (s === '') return ''
  if (!/^\d{1,9}(\.\d{1,2})?$/.test(s)) return null
  const v = Number(s)
  if (!(v >= 0.01 && v <= 999999999.99)) return null
  return v.toFixed(2)
}

/** Montant tel qu'imprimé : espace comme séparateur de milliers, « 1 949.75 ». */
export function formaterMontant(normalise: string): string {
  const [ent, dec] = normalise.split('.')
  return `${ent.replace(/\B(?=(\d{3})+(?!\d))/g, ' ')}.${dec}`
}

/* ------------------------------------------------------------------ */
/* Contrôles                                                            */
/* ------------------------------------------------------------------ */

function modulo97(chiffres: string): number {
  let reste = 0
  for (const c of chiffres) reste = (reste * 10 + Number(c)) % 97
  return reste
}

/** Lettres → nombres (A = 10 … Z = 35), comme pour IBAN et ISO 11649. */
const lettresEnChiffres = (s: string) =>
  s.replace(/[A-Z]/g, (l) => String(l.charCodeAt(0) - 55))

export function ibanValide(iban: string): boolean {
  const i = sansEspaces(iban)
  if (!/^(CH|LI)\d{2}[0-9A-Z]{17}$/.test(i)) return false
  return modulo97(lettresEnChiffres(i.slice(4) + i.slice(0, 4))) === 1
}

/** QR-IBAN : identifiant d'institution (positions 5 à 9) entre 30000 et 31999. */
export function estQrIban(iban: string): boolean {
  const iid = Number(sansEspaces(iban).slice(4, 9))
  return iid >= 30000 && iid <= 31999
}

const TABLE_MOD10 = [0, 9, 4, 6, 8, 2, 7, 1, 3, 5]

/** Chiffre de contrôle modulo 10 récursif (référence QR, ex-BVR). */
export function chiffreControleMod10(chiffres: string): number {
  let report = 0
  for (const c of chiffres) report = TABLE_MOD10[(report + Number(c)) % 10]
  return (10 - report) % 10
}

export function referenceQrValide(ref: string): boolean {
  const r = sansEspaces(ref)
  return /^\d{27}$/.test(r) && chiffreControleMod10(r.slice(0, 26)) === Number(r[26])
}

export function referenceCreancierValide(ref: string): boolean {
  const r = sansEspaces(ref)
  if (!/^RF\d{2}[0-9A-Z]{1,21}$/.test(r)) return false
  return modulo97(lettresEnChiffres(r.slice(4) + r.slice(0, 4))) === 1
}

/**
 * Référence QR tirée d'un numéro de facture : seuls ses chiffres sont
 * gardés, complétés de zéros à gauche jusqu'à 26, puis le chiffre de
 * contrôle. `null` si le numéro ne contient aucun chiffre ou en a trop.
 */
export function genererReferenceQr(numeroFacture: string): string | null {
  const chiffres = numeroFacture.replace(/\D/g, '')
  if (chiffres === '' || chiffres.length > 26) return null
  const base = chiffres.padStart(26, '0')
  return base + chiffreControleMod10(base)
}

/** Référence créancier ISO 11649 tirée d'un numéro de facture (lettres et chiffres, 21 au plus). */
export function genererReferenceCreancier(numeroFacture: string): string | null {
  const base = sansEspaces(numeroFacture).replace(/[^0-9A-Z]/g, '')
  if (base === '' || base.length > 21) return null
  const controle = 98 - modulo97(lettresEnChiffres(base + 'RF00'))
  return `RF${String(controle).padStart(2, '0')}${base}`
}

/**
 * Caractères acceptés : le jeu latin des Swiss Payment Standards, restreint
 * à ce que la police Helvetica du PDF sait imprimer (WinAnsi).
 */
const HORS_ASCII_ACCEPTES = new Set('ŒœŠšŽžŸ€'.split(''))
export function caracteresRefuses(s: string): string[] {
  const refuses = new Set<string>()
  for (const c of s) {
    const code = c.codePointAt(0)!
    const ok = (code >= 0x20 && code <= 0x7e) || (code >= 0xa0 && code <= 0xff) || HORS_ASCII_ACCEPTES.has(c)
    if (!ok) refuses.add(c)
  }
  return [...refuses]
}

/* ------------------------------------------------------------------ */
/* Validation d'ensemble                                                */
/* ------------------------------------------------------------------ */

export type CodeErreur =
  | 'iban'
  | 'iban-qr-sans-qrr'
  | 'qrr-sans-iban-qr'
  | 'reference-qr'
  | 'reference-creancier'
  | 'reference-inattendue'
  | 'montant'
  | 'champ-requis'
  | 'champ-trop-long'
  | 'pays'
  | 'caracteres'
  | 'message-trop-long'

export interface ErreurQr {
  code: CodeErreur
  /** Champ en cause, pour le désigner à l'écran. */
  champ: string
  /** Détail : caractères refusés, longueur maximale… */
  detail?: string
}

const LONGUEURS: Record<keyof Adresse, number> = {
  nom: 70,
  rue: 70,
  numero: 16,
  npa: 16,
  localite: 35,
  pays: 2,
}

function validerAdresse(a: Adresse, prefixe: 'creancier' | 'debiteur', erreurs: ErreurQr[]): void {
  for (const cle of ['nom', 'npa', 'localite', 'pays'] as const) {
    if (a[cle].trim() === '') erreurs.push({ code: 'champ-requis', champ: `${prefixe}.${cle}` })
  }
  for (const [cle, max] of Object.entries(LONGUEURS) as [keyof Adresse, number][]) {
    if (a[cle].trim().length > max) erreurs.push({ code: 'champ-trop-long', champ: `${prefixe}.${cle}`, detail: String(max) })
    const refuses = caracteresRefuses(a[cle])
    if (refuses.length) erreurs.push({ code: 'caracteres', champ: `${prefixe}.${cle}`, detail: refuses.join(' ') })
  }
  if (a.pays.trim() && !/^[A-Z]{2}$/.test(a.pays.trim().toUpperCase())) {
    erreurs.push({ code: 'pays', champ: `${prefixe}.pays` })
  }
}

export function adresseVide(a: Adresse | null): boolean {
  return !a || Object.values(a).every((v) => v.trim() === '')
}

export function validerQrFacture(brut: DonneesQrFacture): ErreurQr[] {
  const d = normaliserDonnees(brut)
  const erreurs: ErreurQr[] = []
  const qrIban = ibanValide(d.iban) && estQrIban(d.iban)
  if (!ibanValide(d.iban)) erreurs.push({ code: 'iban', champ: 'iban' })

  validerAdresse(d.creancier, 'creancier', erreurs)
  if (!adresseVide(d.debiteur)) validerAdresse(d.debiteur!, 'debiteur', erreurs)

  if (normaliserMontant(d.montant) === null) erreurs.push({ code: 'montant', champ: 'montant' })

  const ref = sansEspaces(d.reference)
  if (ibanValide(d.iban)) {
    if (qrIban && d.typeReference !== 'QRR') erreurs.push({ code: 'iban-qr-sans-qrr', champ: 'reference' })
    if (!qrIban && d.typeReference === 'QRR') erreurs.push({ code: 'qrr-sans-iban-qr', champ: 'reference' })
  }
  if (d.typeReference === 'QRR' && !referenceQrValide(ref)) erreurs.push({ code: 'reference-qr', champ: 'reference' })
  if (d.typeReference === 'SCOR' && !referenceCreancierValide(ref)) {
    erreurs.push({ code: 'reference-creancier', champ: 'reference' })
  }
  if (d.typeReference === 'NON' && ref !== '') erreurs.push({ code: 'reference-inattendue', champ: 'reference' })

  if ((d.message.trim() + d.informationsFacture.trim()).length > 140) {
    erreurs.push({ code: 'message-trop-long', champ: 'message', detail: '140' })
  }
  for (const [champ, v] of [['message', d.message], ['informationsFacture', d.informationsFacture]] as const) {
    const refuses = caracteresRefuses(v)
    if (refuses.length) erreurs.push({ code: 'caracteres', champ, detail: refuses.join(' ') })
  }
  return erreurs
}

/* ------------------------------------------------------------------ */
/* Contenu du code QR                                                   */
/* ------------------------------------------------------------------ */

function lignesAdresse(a: Adresse | null): string[] {
  if (adresseVide(a)) return ['', '', '', '', '', '', '']
  const x = a!
  return ['S', x.nom.trim(), x.rue.trim(), x.numero.trim(), x.npa.trim(), x.localite.trim(), x.pays.trim().toUpperCase()]
}

/**
 * Texte du code QR, dans l'ordre exact des Implementation Guidelines. À
 * n'appeler qu'après validerQrFacture sans erreur.
 */
export function contenuQr(brut: DonneesQrFacture): string {
  const d = normaliserDonnees(brut)
  const lignes = [
    'SPC',
    '0200',
    '1',
    sansEspaces(d.iban),
    ...lignesAdresse(d.creancier),
    // Créancier final : réservé pour un usage futur, sept champs vides.
    '', '', '', '', '', '', '',
    normaliserMontant(d.montant) ?? '',
    d.monnaie,
    ...lignesAdresse(d.debiteur),
    d.typeReference,
    d.typeReference === 'NON' ? '' : sansEspaces(d.reference),
    d.message.trim(),
    'EPD',
  ]
  if (d.informationsFacture.trim()) lignes.push(d.informationsFacture.trim())
  // Pas de saut de ligne après le dernier élément.
  return lignes.join('\n')
}
