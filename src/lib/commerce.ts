/**
 * Points d'encaissement.
 *
 * Les liens de paiement Stripe sont publics : ils vivent ici, en clair, et non
 * dans une variable d'environnement — il n'y a rien à protéger, et les avoir
 * sous les yeux évite qu'un lien mort traîne des semaines dans le site.
 *
 * Ils pointent vers le compte Stripe « VellumPDF ». Les trois paliers Cabinet sont
 * des abonnements annuels qui collectent le nom de l'entreprise : sans lui,
 * impossible de rédiger l'attestation au bon nom.
 *
 * Une chaîne vide désactive proprement le bouton correspondant côté interface :
 * mieux vaut un lien absent qu'un lien cassé.
 */

export interface OffreCabinet {
  /** Identifiant stable, utilisé comme clé de traduction et de rendu. */
  id: 'petit' | 'moyen' | 'grand'
  /** Montant annuel en francs, affiché tel quel. */
  prix: number
  /** Lien de paiement Stripe, ou '' tant qu'il n'existe pas. */
  lien: string
}

export const OFFRES_CABINET: OffreCabinet[] = [
  { id: 'petit', prix: 290, lien: 'https://buy.stripe.com/aFa7sLg6t9R8cDxfxP63K00' },
  { id: 'moyen', prix: 590, lien: 'https://buy.stripe.com/3cIdR9cUh7J032Xadv63K01' },
  { id: 'grand', prix: 1200, lien: 'https://buy.stripe.com/4gMdR94nL1kCbzt71j63K02' },
]

/** Versement libre, sans contrepartie. Affiché discrètement, jamais en interruption. */
export const LIEN_DON = 'https://buy.stripe.com/eVq4gz3jH2oG0UPclD63K03'

/** Adresse de contact affichée partout sur le site. */
export const EMAIL_CONTACT = 'contact@vellumpdf.ch'

/**
 * Identité légale de l'éditeur.
 *
 * Exigée par TWINT pour accepter le moyen de paiement : pour une entreprise
 * individuelle, le nom et le prénom complets du propriétaire, l'adresse
 * complète et au moins un moyen de contact doivent figurer sur le site.
 */
export const EDITEUR = {
  raisonSociale: 'DOGBE MULTISYSTEM',
  forme: 'entreprise individuelle',
  proprietaire: 'Edem Dogbe',
  rue: 'Route de Veyrier 46',
  codePostal: '1227',
  ville: 'Carouge',
  canton: 'Genève',
  pays: 'Suisse',
  email: EMAIL_CONTACT,
  /**
   * Numéro IDE. Pas encore attribué (demande AVS envoyée le 04.08.2026) :
   * la chaîne reste vide en attendant. Le jour venu, il suffit de coller ici
   * le numéro au format « CHE-xxx.xxx.xxx » — les mentions légales et les
   * conditions générales afficheront alors la ligne IDE automatiquement,
   * dans les quatre langues. Tant que la chaîne est vide, aucune ligne
   * n'apparaît sur le site.
   */
  ide: '' as string,
} as const
