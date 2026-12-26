/**
 * Section paiement de la QR-facture, dessinée dans un PDF (pdf-lib).
 *
 * Gabarit : Swiss Payment Standards, Style Guide QR-bill. Justificatif de
 * 210 × 105 mm en bas d'une page A4 : récépissé de 62 mm à gauche, section
 * paiement de 148 mm à droite. Code QR de 46 × 46 mm avec la croix suisse
 * de 7 mm au centre, correction d'erreur de niveau M. Polices Helvetica ;
 * titres 11 pt ; rubriques 6 pt (récépissé) et 8 pt (section paiement) ;
 * valeurs 8 et 10 pt. Un champ laissé en blanc (montant, payeur) est
 * remplacé par un cadre d'angles, à remplir à la main.
 *
 * Les langues du justificatif sont celles des Swiss Payment Standards :
 * allemand, français, italien, anglais.
 */
import type { PDFDocument, PDFFont, PDFPage } from 'pdf-lib'
import qrcode from 'qrcode-generator'
import { chargerPdfLib } from './bibliotheques'
import {
  adresseVide,
  contenuQr,
  formaterIban,
  formaterMontant,
  formaterReference,
  normaliserDonnees,
  normaliserMontant,
  type Adresse,
  type DonneesQrFacture,
} from './qrfacture'

export type LangueFacture = 'fr' | 'de' | 'it' | 'en'

const TEXTES: Record<
  LangueFacture,
  {
    recepisse: string
    sectionPaiement: string
    compte: string
    reference: string
    informations: string
    payablePar: string
    payableParVide: string
    monnaie: string
    montant: string
    pointDepot: string
    aDetacher: string
  }
> = {
  fr: {
    recepisse: 'Récépissé',
    sectionPaiement: 'Section paiement',
    compte: 'Compte / Payable à',
    reference: 'Référence',
    informations: 'Informations supplémentaires',
    payablePar: 'Payable par',
    payableParVide: 'Payable par (nom/adresse)',
    monnaie: 'Monnaie',
    montant: 'Montant',
    pointDepot: 'Point de dépôt',
    aDetacher: 'À détacher avant le versement',
  },
  de: {
    recepisse: 'Empfangsschein',
    sectionPaiement: 'Zahlteil',
    compte: 'Konto / Zahlbar an',
    reference: 'Referenz',
    informations: 'Zusätzliche Informationen',
    payablePar: 'Zahlbar durch',
    payableParVide: 'Zahlbar durch (Name/Adresse)',
    monnaie: 'Währung',
    montant: 'Betrag',
    pointDepot: 'Annahmestelle',
    aDetacher: 'Vor der Einzahlung abzutrennen',
  },
  it: {
    recepisse: 'Ricevuta',
    sectionPaiement: 'Sezione pagamento',
    compte: 'Conto / Pagabile a',
    reference: 'Riferimento',
    informations: 'Informazioni supplementari',
    payablePar: 'Pagabile da',
    payableParVide: 'Pagabile da (nome/indirizzo)',
    monnaie: 'Valuta',
    montant: 'Importo',
    pointDepot: 'Punto di accettazione',
    aDetacher: 'Da staccare prima del versamento',
  },
  en: {
    recepisse: 'Receipt',
    sectionPaiement: 'Payment part',
    compte: 'Account / Payable to',
    reference: 'Reference',
    informations: 'Additional information',
    payablePar: 'Payable by',
    payableParVide: 'Payable by (name/address)',
    monnaie: 'Currency',
    montant: 'Amount',
    pointDepot: 'Acceptance point',
    aDetacher: 'Separate before paying in',
  },
}

const MM = 72 / 25.4
const A4: [number, number] = [595.28, 841.89]
/** Hauteur du justificatif. */
const HAUTEUR = 105 * MM

interface Polices {
  normal: PDFFont
  gras: PDFFont
}

/** Coupe un texte en lignes qui tiennent dans `largeur` points. */
function couper(texte: string, police: PDFFont, taille: number, largeur: number): string[] {
  const lignes: string[] = []
  let courante = ''
  for (const mot of texte.split(/\s+/).filter(Boolean)) {
    const essai = courante ? `${courante} ${mot}` : mot
    if (police.widthOfTextAtSize(essai, taille) <= largeur) courante = essai
    else {
      if (courante) lignes.push(courante)
      courante = mot
    }
  }
  if (courante) lignes.push(courante)
  return lignes
}

function lignesAdresse(a: Adresse): string[] {
  const rue = [a.rue.trim(), a.numero.trim()].filter(Boolean).join(' ')
  const ville = [a.npa.trim(), a.localite.trim()].filter(Boolean).join(' ')
  const pays = a.pays.trim().toUpperCase()
  // Le pays ne s'imprime que hors de Suisse, comme sur les exemples de SIX.
  return [a.nom.trim(), rue, pays && pays !== 'CH' ? `${pays}-${ville}` : ville].filter(Boolean)
}

/** Cadre d'angles (champ à remplir à la main), coins de 3 mm, trait 0,75 pt. */
function cadreAngles(page: PDFPage, x: number, yHaut: number, l: number, h: number): void {
  const b = 3 * MM
  const e = 0.75
  const segments: [number, number, number, number][] = [
    [x, yHaut, x + b, yHaut], [x, yHaut, x, yHaut - b],
    [x + l, yHaut, x + l - b, yHaut], [x + l, yHaut, x + l, yHaut - b],
    [x, yHaut - h, x + b, yHaut - h], [x, yHaut - h, x, yHaut - h + b],
    [x + l, yHaut - h, x + l - b, yHaut - h], [x + l, yHaut - h, x + l, yHaut - h + b],
  ]
  for (const [x1, y1, x2, y2] of segments) {
    page.drawLine({ start: { x: x1, y: y1 }, end: { x: x2, y: y2 }, thickness: e })
  }
}

/** Code QR de 46 mm, croix suisse de 7 mm au centre. */
async function dessinerQr(page: PDFPage, contenu: string, x: number, yHaut: number): Promise<void> {
  const { rgb } = await chargerPdfLib()
  // Le codage « 1 » du QR-bill est l'UTF-8 : on le force, la bibliothèque
  // tronquerait sinon chaque caractère à un octet (Latin-1). Sans effet sur
  // les autres usages de la bibliothèque, qui ne codent que de l'ASCII.
  qrcode.stringToBytes = (s: string) => Array.from(new TextEncoder().encode(s))
  const qr = qrcode(0, 'M')
  qr.addData(contenu, 'Byte')
  qr.make()
  const n = qr.getModuleCount()
  const taille = 46 * MM
  const m = taille / n
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      if (!qr.isDark(r, c)) continue
      // Légèrement débordant pour éviter les filets blancs entre modules à l'impression.
      page.drawRectangle({ x: x + c * m, y: yHaut - (r + 1) * m, width: m + 0.02, height: m + 0.02, color: rgb(0, 0, 0) })
    }
  }
  // Croix suisse : carré noir de 7 mm bordé de blanc, croix blanche.
  const cote = 7 * MM
  const cx = x + taille / 2 - cote / 2
  const cy = yHaut - taille / 2 - cote / 2
  const bord = 0.5 * MM
  page.drawRectangle({ x: cx - bord, y: cy - bord, width: cote + 2 * bord, height: cote + 2 * bord, color: rgb(1, 1, 1) })
  page.drawRectangle({ x: cx, y: cy, width: cote, height: cote, color: rgb(0, 0, 0) })
  const branche = cote * (6 / 32)
  const longueur = cote * (20 / 32)
  page.drawRectangle({ x: cx + (cote - branche) / 2, y: cy + (cote - longueur) / 2, width: branche, height: longueur, color: rgb(1, 1, 1) })
  page.drawRectangle({ x: cx + (cote - longueur) / 2, y: cy + (cote - branche) / 2, width: longueur, height: branche, color: rgb(1, 1, 1) })
}

/**
 * Dessine le justificatif en bas de `page` (les 105 mm inférieurs).
 * `lignesDecoupe` : filets de séparation avec ciseaux et mention « à
 * détacher », pour une impression sur papier non perforé.
 */
export async function dessinerJustificatif(
  doc: PDFDocument,
  page: PDFPage,
  d: DonneesQrFacture,
  langue: LangueFacture,
  lignesDecoupe: boolean,
): Promise<void> {
  // Même texte que dans le code QR : ce qui est imprimé et ce qui est scanné concordent.
  d = normaliserDonnees(d)
  const { StandardFonts, rgb, degrees } = await chargerPdfLib()
  const p: Polices = {
    normal: await doc.embedFont(StandardFonts.Helvetica),
    gras: await doc.embedFont(StandardFonts.HelveticaBold),
  }
  const t = TEXTES[langue]
  const noir = rgb(0, 0, 0)
  const haut = HAUTEUR
  const montant = normaliserMontant(d.montant) ?? ''
  const avecDebiteur = !adresseVide(d.debiteur)
  const creancier = [formaterIban(d.iban), ...lignesAdresse(d.creancier)]
  const reference = formaterReference(d.typeReference, d.reference)

  // Fond blanc : le justificatif doit rester lisible posé sur une facture.
  page.drawRectangle({ x: 0, y: 0, width: 210 * MM, height: haut, color: rgb(1, 1, 1) })

  const texte = (s: string, x: number, yHautMm: number, taille: number, gras = false) =>
    page.drawText(s, { x, y: haut - yHautMm * MM - taille * 0.8, size: taille, font: gras ? p.gras : p.normal, color: noir })

  /* ---------------- Récépissé (0 à 62 mm) ---------------- */
  const xr = 5 * MM
  const largeurR = 52 * MM
  texte(t.recepisse, xr, 5, 11, true)
  let y = 12
  const rubriqueR = (titre: string, valeurs: string[]) => {
    texte(titre, xr, y, 6, true)
    y += 9 / MM
    for (const v of valeurs.flatMap((v) => couper(v, p.normal, 8, largeurR))) {
      texte(v, xr, y, 8)
      y += 9 / MM
    }
    y += 9 / MM
  }
  rubriqueR(t.compte, creancier)
  if (reference) rubriqueR(t.reference, [reference])
  if (avecDebiteur) rubriqueR(t.payablePar, lignesAdresse(d.debiteur!))
  else {
    texte(t.payableParVide, xr, y, 6, true)
    cadreAngles(page, xr, haut - (y + 3) * MM, 52 * MM, 20 * MM)
  }
  texte(t.monnaie, xr, 68, 6, true)
  texte(t.montant, xr + 13 * MM, 68, 6, true)
  texte(d.monnaie, xr, 71.5, 8)
  if (montant) texte(formaterMontant(montant), xr + 13 * MM, 71.5, 8)
  else cadreAngles(page, 27 * MM, haut - 70 * MM, 30 * MM, 10 * MM)
  const largeurDepot = p.gras.widthOfTextAtSize(t.pointDepot, 6)
  texte(t.pointDepot, 57 * MM - largeurDepot, 82, 6, true)

  /* ---------------- Section paiement (62 à 210 mm) ---------------- */
  const xp = 67 * MM
  texte(t.sectionPaiement, xp, 5, 11, true)
  await dessinerQr(page, contenuQr(d), xp, haut - 17 * MM)
  texte(t.monnaie, xp, 68, 8, true)
  texte(t.montant, xp + 20 * MM, 68, 8, true)
  texte(d.monnaie, xp, 72, 10)
  if (montant) texte(formaterMontant(montant), xp + 20 * MM, 72, 10)
  else cadreAngles(page, xp + 11 * MM, haut - 72 * MM, 40 * MM, 15 * MM)

  const xi = 118 * MM
  const largeurI = 87 * MM
  y = 5
  const rubriqueP = (titre: string, valeurs: string[]) => {
    texte(titre, xi, y, 8, true)
    y += 11 / MM
    for (const v of valeurs.flatMap((v) => couper(v, p.normal, 10, largeurI))) {
      texte(v, xi, y, 10)
      y += 11 / MM
    }
    y += 11 / MM
  }
  rubriqueP(t.compte, creancier)
  if (reference) rubriqueP(t.reference, [reference])
  const infos = [d.message.trim(), d.informationsFacture.trim()].filter(Boolean)
  if (infos.length) rubriqueP(t.informations, infos)
  if (avecDebiteur) rubriqueP(t.payablePar, lignesAdresse(d.debiteur!))
  else {
    texte(t.payableParVide, xi, y, 8, true)
    cadreAngles(page, xi, haut - (y + 4) * MM, 65 * MM, 25 * MM)
  }

  /* ---------------- Filets de séparation ---------------- */
  if (lignesDecoupe) {
    page.drawLine({ start: { x: 0, y: haut }, end: { x: 210 * MM, y: haut }, thickness: 0.5, color: noir })
    page.drawLine({ start: { x: 62 * MM, y: 0 }, end: { x: 62 * MM, y: haut }, thickness: 0.5, color: noir })
    const mention = t.aDetacher
    const lm = p.normal.widthOfTextAtSize(mention, 7)
    page.drawText(mention, { x: (210 * MM - lm) / 2, y: haut + 1.5 * MM, size: 7, font: p.normal, color: noir })
    try {
      const zapf = await doc.embedFont(StandardFonts.ZapfDingbats)
      // ✂ en ZapfDingbats, posé sur les deux filets.
      page.drawText('✂', { x: 5 * MM, y: haut - 1.8, size: 10, font: zapf, color: noir })
      page.drawText('✂', { x: 62 * MM - 2.8, y: haut - 12 * MM, size: 10, font: zapf, color: noir, rotate: degrees(-90) })
    } catch {
      // Sans ciseaux, les filets et la mention suffisent.
    }
  }
}

/** Nouveau PDF A4 d'une page, justificatif en bas. */
export async function creerQrFacture(d: DonneesQrFacture, langue: LangueFacture, lignesDecoupe: boolean): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const doc = await PDFDocument.create()
  const page = doc.addPage(A4)
  await dessinerJustificatif(doc, page, d, langue, lignesDecoupe)
  return doc.save()
}

/**
 * Ajoute le justificatif à une facture existante : sur une nouvelle page
 * A4 à la fin, ou en bas de sa dernière page (qui doit alors avoir 105 mm
 * libres en bas — à vérifier par la personne).
 */
export async function ajouterAFacture(
  octets: Uint8Array,
  d: DonneesQrFacture,
  langue: LangueFacture,
  lignesDecoupe: boolean,
  surDernierePage: boolean,
): Promise<Uint8Array> {
  const { PDFDocument } = await chargerPdfLib()
  const doc = await PDFDocument.load(octets)
  const page = surDernierePage ? doc.getPage(doc.getPageCount() - 1) : doc.addPage(A4)
  await dessinerJustificatif(doc, page, d, langue, lignesDecoupe)
  return doc.save()
}
