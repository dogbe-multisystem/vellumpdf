/**
 * Facture suisse avec QR-facture : calcul des montants et contrôles.
 *
 * Module pur (sans pdf-lib ni React) pour être testé seul. Les prix sont
 * saisis hors TVA ; la TVA est calculée par taux, sur la somme des lignes
 * du même taux, puis arrondie au centime. Le total peut être arrondi aux
 * 5 centimes, l'usage courant en Suisse pour un paiement en francs.
 */
import { caracteresRefuses, normaliserTexte } from './qrfacture.ts'

/** Taux de TVA suisses en vigueur depuis le 01.01.2024 (normal, hébergement, réduit), et 0. */
export const TAUX_TVA = [8.1, 3.8, 2.6, 0] as const

export interface LigneFacture {
  description: string
  /** Saisie libre : « 2 », « 1,5 », « 1'200 ». */
  quantite: string
  /** Prix unitaire hors TVA, saisie libre. */
  prix: string
  /** Taux en pour cent ; ignoré si l'émetteur n'est pas assujetti. */
  tva: number
}

export interface LigneCalculee {
  quantite: number
  prix: number
  montant: number
}

export interface Totaux {
  lignes: LigneCalculee[]
  /** Somme des lignes, hors TVA. */
  sousTotal: number
  /** Une entrée par taux non nul présent, triée par taux décroissant. */
  tva: { taux: number; base: number; montant: number }[]
  /** Écart d'arrondi aux 5 centimes (positif ou négatif), 0 sinon. */
  arrondi: number
  total: number
}

const centimes = (v: number) => Math.round(v * 100 + Number.EPSILON * Math.sign(v)) / 100

/**
 * Nombre saisi à la suisse ou à la française : apostrophes et espaces de
 * milliers ignorés, virgule ou point décimal. `null` si illisible ou négatif.
 */
export function lireNombre(saisie: string): number | null {
  const s = saisie.replace(/['’\s  ]/g, '').replace(',', '.')
  if (s === '' || !/^\d+(\.\d+)?$/.test(s)) return null
  const v = Number(s)
  return Number.isFinite(v) ? v : null
}

/**
 * Ligne vide : ni description ni prix. Elle est ignorée, même si la
 * quantité garde sa valeur de départ (« 1 »).
 */
export function ligneVide(l: LigneFacture): boolean {
  return l.description.trim() === '' && l.prix.trim() === ''
}

/**
 * Totaux de la facture, ou `null` si une ligne non vide est illisible.
 * `arrondi5` : total arrondi aux 5 centimes (francs suisses).
 */
export function calculerTotaux(lignes: LigneFacture[], assujetti: boolean, arrondi5: boolean): Totaux | null {
  const calculees: LigneCalculee[] = []
  const bases = new Map<number, number>()
  for (const l of lignes.filter((x) => !ligneVide(x))) {
    const quantite = lireNombre(l.quantite)
    const prix = lireNombre(l.prix)
    if (quantite === null || prix === null) return null
    const montant = centimes(quantite * prix)
    calculees.push({ quantite, prix, montant })
    const taux = assujetti ? l.tva : 0
    bases.set(taux, centimes((bases.get(taux) ?? 0) + montant))
  }
  const sousTotal = centimes(calculees.reduce((s, l) => s + l.montant, 0))
  const tva = [...bases.entries()]
    .filter(([taux]) => taux > 0)
    .sort((a, b) => b[0] - a[0])
    .map(([taux, base]) => ({ taux, base, montant: centimes((base * taux) / 100) }))
  const brut = centimes(sousTotal + tva.reduce((s, t) => s + t.montant, 0))
  const total = arrondi5 ? centimes(Math.round(brut * 20) / 20) : brut
  return { lignes: calculees, sousTotal, tva, arrondi: centimes(total - brut), total }
}

/** Montant imprimé : apostrophe suisse pour les milliers, « 1'949.75 ». */
export function formaterChf(v: number): string {
  const [ent, dec] = v.toFixed(2).split('.')
  return `${ent.replace(/\B(?=(\d{3})+(?!\d))/g, '’')}.${dec}`
}

/** Taux imprimé : « 8.1 % ». */
export function formaterTaux(t: number): string {
  return `${String(t)} %`
}

/** Date ISO (AAAA-MM-JJ) → « 09.12.2026 », le format suisse. */
export function dateSuisse(iso: string): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  return m ? `${m[3]}.${m[2]}.${m[1]}` : iso
}

/** Échéance : date ISO + n jours, en date ISO. */
export function ajouterJours(iso: string, jours: number): string {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso)
  if (!m) return iso
  const d = new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]) + jours))
  return d.toISOString().slice(0, 10)
}

export type CodeErreurFacture =
  | 'numero-manquant'
  | 'date-manquante'
  | 'client-manquant'
  | 'aucune-ligne'
  | 'ligne-illisible'
  | 'total-nul'
  | 'caracteres-facture'
  /** QR-IBAN : le numéro de facture doit contenir des chiffres (référence QR). */
  | 'numero-qr'

export interface ErreurFacture {
  code: CodeErreurFacture
  /** Numéro de ligne (à partir de 1) ou caractères refusés. */
  detail?: string
}

/**
 * Contrôles propres à la facture (les coordonnées et l'IBAN sont
 * contrôlés par validerQrFacture). Le texte doit tenir dans la police
 * Helvetica du PDF : mêmes caractères admis que la QR-facture, après
 * équivalence de la ponctuation typographique (normaliserTexte).
 */
export function validerFacture(f: {
  numero: string
  date: string
  clientNom: string
  lignes: LigneFacture[]
  notes: string
  assujetti: boolean
  arrondi5: boolean
  numeroTva: string
}): ErreurFacture[] {
  const erreurs: ErreurFacture[] = []
  if (f.numero.trim() === '') erreurs.push({ code: 'numero-manquant' })
  if (!/^\d{4}-\d{2}-\d{2}$/.test(f.date)) erreurs.push({ code: 'date-manquante' })
  if (f.clientNom.trim() === '') erreurs.push({ code: 'client-manquant' })
  const pleines = f.lignes.filter((l) => !ligneVide(l))
  if (pleines.length === 0) erreurs.push({ code: 'aucune-ligne' })
  f.lignes.forEach((l, i) => {
    if (ligneVide(l)) return
    if (lireNombre(l.quantite) === null || lireNombre(l.prix) === null) {
      erreurs.push({ code: 'ligne-illisible', detail: String(i + 1) })
    }
  })
  const totaux = calculerTotaux(f.lignes, f.assujetti, f.arrondi5)
  if (pleines.length > 0 && totaux && totaux.total < 0.01) erreurs.push({ code: 'total-nul' })
  const refuses = new Set<string>()
  for (const s of [f.numero, f.notes, f.numeroTva, ...pleines.map((l) => l.description)]) {
    for (const c of caracteresRefuses(normaliserTexte(s.replace(/\n/g, ' ')))) refuses.add(c)
  }
  if (refuses.size) erreurs.push({ code: 'caracteres-facture', detail: [...refuses].join(' ') })
  return erreurs
}
