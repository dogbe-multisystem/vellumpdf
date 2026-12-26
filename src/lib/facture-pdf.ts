/**
 * Facture suisse complète en PDF : en-tête, adresse du client à la place
 * de la fenêtre d'une enveloppe C5 à droite, tableau des prestations,
 * TVA par taux, total, puis la section paiement QR-facture dans les
 * 105 mm du bas de la dernière page (dessinée par qrfacture-pdf.ts).
 *
 * Une facture longue continue sur les pages suivantes, en-tête du tableau
 * répété. Si la dernière page n'a plus 105 mm libres en bas, la section
 * paiement part seule sur une nouvelle page.
 */
import type { PDFFont, PDFPage } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'
import { dessinerJustificatif, type LangueFacture } from './qrfacture-pdf'
import { normaliserTexte, type Adresse, type DonneesQrFacture } from './qrfacture'
import { dateSuisse, formaterChf, formaterTaux, ligneVide, type LigneFacture, type Totaux } from './facture'

const MM = 72 / 25.4
const A4: [number, number] = [210 * MM, 297 * MM]

const TEXTES: Record<
  LangueFacture,
  {
    facture: string
    date: string
    echeance: (jours: number) => string
    description: string
    quantite: string
    prix: string
    tva: string
    montant: string
    sousTotal: string
    tvaSur: (taux: string, base: string) => string
    arrondi: string
    total: string
    numeroTva: string
    nonAssujetti: string
    suite: string
  }
> = {
  fr: {
    facture: 'Facture',
    date: 'Date',
    echeance: (j) => `Payable dans les ${j} jours`,
    description: 'Description',
    quantite: 'Quantité',
    prix: 'Prix unitaire',
    tva: 'TVA',
    montant: 'Montant',
    sousTotal: 'Sous-total',
    tvaSur: (t, b) => `TVA ${t} sur ${b}`,
    arrondi: 'Arrondi',
    total: 'Total',
    numeroTva: 'N° TVA',
    nonAssujetti: 'Non assujetti à la TVA',
    suite: 'suite',
  },
  de: {
    facture: 'Rechnung',
    date: 'Datum',
    echeance: (j) => `Zahlbar innert ${j} Tagen`,
    description: 'Beschreibung',
    quantite: 'Menge',
    prix: 'Einzelpreis',
    tva: 'MWST',
    montant: 'Betrag',
    sousTotal: 'Zwischentotal',
    tvaSur: (t, b) => `MWST ${t} auf ${b}`,
    arrondi: 'Rundung',
    total: 'Total',
    numeroTva: 'MWST-Nr.',
    nonAssujetti: 'Nicht mehrwertsteuerpflichtig',
    suite: 'Fortsetzung',
  },
  it: {
    facture: 'Fattura',
    date: 'Data',
    echeance: (j) => `Pagabile entro ${j} giorni`,
    description: 'Descrizione',
    quantite: 'Quantità',
    prix: 'Prezzo unitario',
    tva: 'IVA',
    montant: 'Importo',
    sousTotal: 'Subtotale',
    tvaSur: (t, b) => `IVA ${t} su ${b}`,
    arrondi: 'Arrotondamento',
    total: 'Totale',
    numeroTva: 'N. IVA',
    nonAssujetti: 'Non assoggettato all’IVA',
    suite: 'seguito',
  },
  en: {
    facture: 'Invoice',
    date: 'Date',
    echeance: (j) => `Payable within ${j} days`,
    description: 'Description',
    quantite: 'Quantity',
    prix: 'Unit price',
    tva: 'VAT',
    montant: 'Amount',
    sousTotal: 'Subtotal',
    tvaSur: (t, b) => `VAT ${t} on ${b}`,
    arrondi: 'Rounding',
    total: 'Total',
    numeroTva: 'VAT No.',
    nonAssujetti: 'Not subject to VAT',
    suite: 'continued',
  },
}

export interface DonneesFacture {
  emetteur: Adresse
  client: Adresse
  numero: string
  /** Date ISO AAAA-MM-JJ. */
  date: string
  delaiJours: number
  lignes: LigneFacture[]
  totaux: Totaux
  assujetti: boolean
  numeroTva: string
  notes: string
  monnaie: 'CHF' | 'EUR'
}

function lignesAdresse(a: Adresse): string[] {
  const rue = [a.rue.trim(), a.numero.trim()].filter(Boolean).join(' ')
  const ville = [a.npa.trim(), a.localite.trim()].filter(Boolean).join(' ')
  const pays = a.pays.trim().toUpperCase()
  return [a.nom.trim(), rue, pays && pays !== 'CH' ? `${pays}-${ville}` : ville].filter(Boolean).map(normaliserTexte)
}

/** Coupe un texte (retours à la ligne compris) pour tenir dans `largeur`. */
function couper(texte: string, police: PDFFont, taille: number, largeur: number): string[] {
  const sortie: string[] = []
  for (const paragraphe of normaliserTexte(texte).split(/\r?\n/)) {
    let ligne = ''
    for (const mot of paragraphe.split(/\s+/).filter(Boolean)) {
      const essai = ligne ? `${ligne} ${mot}` : mot
      if (police.widthOfTextAtSize(essai, taille) <= largeur) {
        ligne = essai
        continue
      }
      if (ligne) sortie.push(ligne)
      // Mot plus long que la colonne : coupé à la lettre.
      let reste = mot
      while (police.widthOfTextAtSize(reste, taille) > largeur) {
        let n = reste.length - 1
        while (n > 1 && police.widthOfTextAtSize(reste.slice(0, n), taille) > largeur) n--
        sortie.push(reste.slice(0, n))
        reste = reste.slice(n)
      }
      ligne = reste
    }
    sortie.push(ligne)
  }
  return sortie
}

export async function creerFacture(
  f: DonneesFacture,
  qr: DonneesQrFacture,
  langue: LangueFacture,
  lignesDecoupe: boolean,
): Promise<Uint8Array> {
  const { PDFDocument, StandardFonts, rgb } = await chargerPdfLib()
  const doc = await PDFDocument.create()
  const t = TEXTES[langue]
  const normal = await doc.embedFont(StandardFonts.Helvetica)
  const gras = await doc.embedFont(StandardFonts.HelveticaBold)
  const encre = rgb(0.1, 0.1, 0.12)
  const gris = rgb(0.42, 0.42, 0.45)
  const filet = rgb(0.8, 0.8, 0.82)
  doc.setTitle(`${t.facture} ${f.numero.trim()}`)
  doc.setCreator('VellumPDF')
  doc.setProducer('VellumPDF')

  const G = 20 * MM // marge gauche
  const D = 190 * MM // bord droit du texte
  const HAUT_PAGE = 297 // mm
  const BAS_LIBRE = 20 // mm, page sans section paiement
  const BAS_QR = 105 + 8 // mm, page qui porte la section paiement

  let page: PDFPage = doc.addPage(A4)
  /** Position verticale courante, en mm depuis le haut. */
  let y = 0

  const ecrire = (s: string, x: number, yMm: number, taille: number, opts: { gras?: boolean; couleur?: ReturnType<typeof rgb>; droite?: boolean } = {}) => {
    const police = opts.gras ? gras : normal
    const largeur = police.widthOfTextAtSize(s, taille)
    page.drawText(s, {
      x: opts.droite ? x - largeur : x,
      y: (HAUT_PAGE - yMm) * MM - taille * 0.8,
      size: taille,
      font: police,
      color: opts.couleur ?? encre,
    })
  }

  /* ---------- Émetteur, en haut à gauche ---------- */
  const em = lignesAdresse(f.emetteur)
  ecrire(em[0] ?? '', G, 18, 12, { gras: true })
  em.slice(1).forEach((l, i) => ecrire(l, G, 24 + i * 4.5, 9, { couleur: gris }))
  let yEm = 24 + (em.length - 1) * 4.5
  if (f.assujetti && f.numeroTva.trim()) {
    ecrire(`${t.numeroTva} ${normaliserTexte(f.numeroTva.trim())}`, G, yEm, 9, { couleur: gris })
    yEm += 4.5
  }

  /* ---------- Client, fenêtre d'enveloppe C5 à droite ---------- */
  const xClient = 118 * MM
  lignesAdresse(f.client).forEach((l, i) => ecrire(l, xClient, 50 + i * 5, 10, { gras: i === 0 }))

  /* ---------- Titre et dates ---------- */
  const numero = normaliserTexte(f.numero.trim())
  ecrire(`${t.facture} ${numero}`, G, 78, 16, { gras: true })
  ecrire(`${t.date}${langue === 'fr' ? ' : ' : ': '}${dateSuisse(f.date)}`, G, 87, 9.5)
  ecrire(t.echeance(f.delaiJours), G, 92, 9.5)
  if (!f.assujetti) ecrire(t.nonAssujetti, D, 87, 9.5, { couleur: gris, droite: true })

  /* ---------- Tableau ---------- */
  const xQte = 128 * MM
  const xPrix = 153 * MM
  const xTva = 167 * MM
  const largeurDesc = (f.assujetti ? 88 : 98) * MM
  const enTete = (yMm: number) => {
    ecrire(t.description, G, yMm, 8.5, { gras: true })
    ecrire(t.quantite, xQte, yMm, 8.5, { gras: true, droite: true })
    ecrire(t.prix, xPrix, yMm, 8.5, { gras: true, droite: true })
    if (f.assujetti) ecrire(t.tva, xTva, yMm, 8.5, { gras: true, droite: true })
    ecrire(`${t.montant} ${f.monnaie}`, D, yMm, 8.5, { gras: true, droite: true })
    page.drawLine({ start: { x: G, y: (HAUT_PAGE - yMm - 5) * MM }, end: { x: D, y: (HAUT_PAGE - yMm - 5) * MM }, thickness: 0.6, color: encre })
    return yMm + 8
  }
  const nouvellePage = () => {
    page = doc.addPage(A4)
    ecrire(`${t.facture} ${numero} — ${t.suite}`, G, 18, 9, { couleur: gris })
    return 28
  }

  y = enTete(104)
  const pleines = f.lignes.filter((l) => !ligneVide(l))
  pleines.forEach((l, i) => {
    const calc = f.totaux.lignes[i]
    const desc = couper(l.description.trim() || '—', normal, 9.5, largeurDesc)
    const hauteur = desc.length * 4.6 + 2.4
    if (y + hauteur > HAUT_PAGE - BAS_LIBRE) y = enTete(nouvellePage())
    desc.forEach((d, k) => ecrire(d, G, y + k * 4.6, 9.5))
    const qte = Number.isInteger(calc.quantite) ? String(calc.quantite) : String(calc.quantite).replace('.', langue === 'en' ? '.' : ',')
    ecrire(qte, xQte, y, 9.5, { droite: true })
    ecrire(formaterChf(calc.prix), xPrix, y, 9.5, { droite: true })
    if (f.assujetti) ecrire(formaterTaux(l.tva), xTva, y, 9.5, { droite: true })
    ecrire(formaterChf(calc.montant), D, y, 9.5, { droite: true })
    y += hauteur
    page.drawLine({ start: { x: G, y: (HAUT_PAGE - y + 1.2) * MM }, end: { x: D, y: (HAUT_PAGE - y + 1.2) * MM }, thickness: 0.3, color: filet })
  })

  /* ---------- Totaux ---------- */
  const lignesTotaux: [string, string, boolean][] = [[t.sousTotal, formaterChf(f.totaux.sousTotal), false]]
  for (const v of f.totaux.tva) {
    lignesTotaux.push([t.tvaSur(formaterTaux(v.taux), formaterChf(v.base)), formaterChf(v.montant), false])
  }
  if (f.totaux.arrondi !== 0) lignesTotaux.push([t.arrondi, (f.totaux.arrondi < 0 ? '-' : '') + formaterChf(Math.abs(f.totaux.arrondi)), false])
  lignesTotaux.push([`${t.total} ${f.monnaie}`, formaterChf(f.totaux.total), true])
  const hauteurTotaux = lignesTotaux.length * 5.5 + 6
  if (y + 4 + hauteurTotaux > HAUT_PAGE - BAS_LIBRE) y = nouvellePage()
  y += 4
  const xLibelle = 120 * MM
  lignesTotaux.forEach(([libelle, valeur, fort], i) => {
    if (fort) {
      page.drawLine({ start: { x: xLibelle, y: (HAUT_PAGE - y + 1) * MM }, end: { x: D, y: (HAUT_PAGE - y + 1) * MM }, thickness: 0.6, color: encre })
      y += 1.5
    }
    ecrire(libelle, xLibelle, y, fort ? 10.5 : 9.5, { gras: fort })
    ecrire(valeur, D, y, fort ? 10.5 : 9.5, { gras: fort, droite: true })
    y += i === lignesTotaux.length - 1 ? 7 : 5.5
  })

  /* ---------- Notes ---------- */
  if (f.notes.trim()) {
    const notes = couper(f.notes.trim(), normal, 9, D - G)
    for (const n of notes) {
      if (y + 4.5 > HAUT_PAGE - BAS_LIBRE) y = nouvellePage()
      ecrire(n, G, y + 2, 9, { couleur: gris })
      y += 4.5
    }
  }

  /* ---------- Section paiement ---------- */
  if (y > HAUT_PAGE - BAS_QR) page = doc.addPage(A4)
  await dessinerJustificatif(doc, page, qr, langue, lignesDecoupe)
  return doc.save()
}
