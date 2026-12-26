/**
 * Rédacteur des PDF que VellumPDF écrit lui-même : attestation de
 * confidentialité, fiche d'attestation, page de garde et sommaire du dossier.
 *
 * Titres, paragraphes, champs « libellé : valeur » et filets, posés par le
 * moteur de paragraphes d'officeToPdf : polices standard pour le latin de
 * l'Ouest, Noto pour le latin étendu, le grec et le cyrillique, Noto Sans CJK
 * pour le chinois, le japonais et le coréen, IBM Plex Sans Arabic et Noto pour
 * l'arabe, le devanagari et le thaï — avec le façonnage des lettres et
 * l'algorithme bidirectionnel (un paragraphe arabe s'aligne à droite). Une
 * police qui manque (réseau coupé) laisse « ? », jamais une erreur : c'est le
 * comportement d'`assainirTexte`.
 */
import type { PDFDocument, PDFPage } from 'pdf-lib'
import { chargerPdfLib } from './bibliotheques'
import { estRtl, type Lang } from './i18n'
import {
  A4_H,
  A4_L,
  fragmentDefaut,
  morceauTexte,
  paragrapheVide,
  preparerPolices,
  rendreParagraphe,
  reserver,
  type Cadre,
  type Contexte,
  type Couleur,
  type Fragment,
  type Paragraphe,
  type Polices,
} from './officeToPdf'

export const ENCRE: Couleur = { r: 0.05, g: 0.14, b: 0.1 }
/** Encre atténuée : remplace l'opacité des anciennes mentions discrètes. */
export const ENCRE_PALE: Couleur = { r: 0.42, g: 0.48, b: 0.45 }

export interface StyleTexte {
  taille?: number
  gras?: boolean
  couleur?: Couleur
  espaceAvant?: number
  espaceApres?: number
  interligne?: number
}

export class Redacteur {
  readonly ctx: Contexte
  readonly pol: Polices
  /** Langue écrite de droite à gauche : chaque paragraphe reçoit `direction: 'rtl'`. */
  readonly rtl: boolean

  constructor(ctx: Contexte, pol: Polices, rtl: boolean) {
    this.ctx = ctx
    this.pol = pol
    this.rtl = rtl
  }

  get page(): PDFPage {
    return this.ctx.page
  }

  private fragment(style: StyleTexte): Fragment {
    return { ...fragmentDefaut(style.taille ?? 10.5), gras: style.gras ?? false, couleur: style.couleur ?? ENCRE }
  }

  private nouveau(style: StyleTexte): Paragraphe {
    const p = paragrapheVide()
    p.espaceAvant = style.espaceAvant ?? 0
    p.espaceApres = style.espaceApres ?? 4
    p.interligne = style.interligne ?? 1.32
    if (this.rtl) p.direction = 'rtl'
    return p
  }

  paragraphe(texte: string, style: StyleTexte = {}): void {
    const p = this.nouveau(style)
    p.morceaux = [morceauTexte(this.pol, this.fragment(style), texte)]
    rendreParagraphe(this.ctx, p)
  }

  /** Titre du document. */
  titre(texte: string): void {
    this.paragraphe(texte, { taille: 19, gras: true, espaceApres: 2 })
  }

  /** Titre de rubrique. */
  rubrique(texte: string): void {
    this.paragraphe(texte, { taille: 11, gras: true, espaceAvant: 2, espaceApres: 3 })
  }

  /** Mention discrète (date de génération, référence, pied). */
  note(texte: string, style: StyleTexte = {}): void {
    this.paragraphe(texte, { taille: 8.5, couleur: ENCRE_PALE, ...style })
  }

  /** « Libellé : valeur », libellé en gras ; valeur vide → tiret. */
  champ(libelle: string, valeur: string): void {
    const p = this.nouveau({ espaceApres: 3 })
    p.morceaux = [
      morceauTexte(this.pol, this.fragment({ gras: true }), `${libelle} : `),
      morceauTexte(this.pol, this.fragment({}), valeur.trim() ? valeur : '—'),
    ]
    rendreParagraphe(this.ctx, p)
  }

  /** Filet horizontal entre deux rubriques. */
  filet(): void {
    const { ctx } = this
    reserver(ctx, 20)
    ctx.y -= 6
    ctx.page.drawLine({
      start: { x: ctx.cadre.margeG, y: ctx.y },
      end: { x: ctx.cadre.largeur - ctx.cadre.margeD, y: ctx.y },
      thickness: 0.75,
      color: ctx.rgb(ENCRE.r, ENCRE.g, ENCRE.b),
      opacity: 0.2,
    })
    ctx.y -= 14
  }

  espace(hauteur: number): void {
    this.ctx.y -= hauteur
  }
}

/**
 * Prépare un rédacteur sur une première page A4. `textes` : tout ce qui sera
 * écrit (les polices embarquées dépendent des écritures présentes) ; un
 * `JSON.stringify` du bloc de textes de la langue suffit, plus les valeurs
 * saisies par la personne.
 */
export async function creerRedacteur(
  doc: PDFDocument,
  lang: Lang,
  textes: string[],
  options: { marge?: number; page?: PDFPage } = {},
): Promise<Redacteur> {
  const { rgb } = await chargerPdfLib()
  const pol = await preparerPolices(doc, textes)
  const marge = options.marge ?? 56
  const cadre: Cadre = { largeur: A4_L, hauteur: A4_H, margeG: marge, margeD: marge, margeH: marge, margeB: marge }
  const page = options.page ?? doc.addPage([A4_L, A4_H])
  const ctx: Contexte = { doc, pol, cadre, page, y: A4_H - marge, rgb }
  return new Redacteur(ctx, pol, estRtl(lang))
}
