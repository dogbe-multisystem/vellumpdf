/**
 * Chaîne de traitement : une recette (liste ordonnée d'étapes) appliquée à
 * plusieurs fichiers d'un seul geste. Les six premières étapes viennent de
 * batch.ts (un seul geste, une seule opération) ; les six suivantes sont le
 * minimum extrait des outils correspondants dans chaine-etapes.ts, pour ne
 * pas dupliquer OCR, pdf.js et le reste de l'application.
 *
 * Ce module ne dépend d'aucune API navigateur à son propre niveau (les
 * dépendances DOM restent dans batch.ts / chaine-etapes.ts, à l'intérieur
 * des fonctions), donc il est testable directement par Node — voir le
 * harnais de test de ce chantier.
 *
 * Extensions .ts explicites sur les imports relatifs : comme pdf.ts et
 * pdfa.ts, ce fichier est chargé directement par Node pour ses tests, qui —
 * contrairement à Vite — ne résout pas les spécificateurs sans extension.
 */
import type { BatchOpId, BatchOptions } from './batch.ts'
import { applyBatchOp, batchOps } from './batch.ts'
import {
  grisChaine,
  metadonneesChaine,
  nettoyerChaine,
  pagesBlanchesChaine,
  pdfaChaine,
  redresserChaine,
} from './chaine-etapes.ts'
import { baseName } from './pdf.ts'

/** Identifiants des six opérations de batch.ts, plus les six étapes propres à la chaîne. */
export type EtapeId =
  | BatchOpId
  | 'niveaux-de-gris'
  | 'nettoyer'
  | 'metadonnees'
  | 'pdf-a'
  | 'pages-blanches'
  | 'redresser'

/** Options de toutes les étapes réunies (chacune n'en lit que les siennes). */
export interface ChaineEtapeOptions extends BatchOptions {
  /** Niveaux de gris : définition visée, en points par pouce. */
  dpi?: number
  /** Métadonnées : titre fixé sur chaque fichier. */
  titre?: string
  /** Métadonnées : auteur fixé sur chaque fichier. */
  auteur?: string
  /** Pages blanches : sensibilité de détection. */
  sensibilite?: number
}

export interface EtapeChaine {
  id: EtapeId
  options?: ChaineEtapeOptions
}

/** Version du schéma des fichiers `.vellum-chaine.json` exportés/importés. */
export const SCHEMA_VERSION = 1

export interface Recette {
  id: string
  nom: string
  etapes: EtapeChaine[]
  /** Motif de nom de sortie, ex. « {nom}-{chaine} ». */
  motif: string
}

/** Toutes les étapes reconnues, dans l'ordre proposé à l'interface. */
export const ETAPES_CHAINE: EtapeId[] = [
  ...batchOps.map((o) => o.id),
  'niveaux-de-gris',
  'nettoyer',
  'metadonnees',
  'pdf-a',
  'pages-blanches',
  'redresser',
]
const ETAPES_VALIDES: ReadonlySet<string> = new Set(ETAPES_CHAINE)

export const MOTIF_DEFAUT = '{nom}-{chaine}'

/* ------------------------------------------------------------------ */
/* Règles d'ordre : « protéger » en dernier, PDF/A et protéger exclusifs */
/* ------------------------------------------------------------------ */

export type ErreurOrdreRecette = 'PROTEGER_PAS_DERNIER' | 'PDFA_PROTEGER_INCOMPATIBLES'

/**
 * Vérifie les deux règles de bon sens de la chaîne : un PDF chiffré ne se
 * traite plus, donc « protéger » ne peut être qu'en dernier ; et PDF/A
 * interdit le chiffrement, donc les deux étapes sont incompatibles dans une
 * même recette. Renvoie le motif du refus, ou `null` si la recette est
 * exécutable.
 */
export function verifierOrdreRecette(etapes: EtapeChaine[]): ErreurOrdreRecette | null {
  const indexProteger = etapes.findIndex((e) => e.id === 'proteger')
  if (indexProteger !== -1 && indexProteger !== etapes.length - 1) {
    return 'PROTEGER_PAS_DERNIER'
  }
  if (indexProteger !== -1 && etapes.some((e) => e.id === 'pdf-a')) {
    return 'PDFA_PROTEGER_INCOMPATIBLES'
  }
  return null
}

/* ------------------------------------------------------------------ */
/* Validation d'une recette importée (fichier .vellum-chaine.json)      */
/* ------------------------------------------------------------------ */

export type ResultatValidationRecette =
  | { ok: true; recette: Recette }
  | { ok: false; erreur: string }

function estObjet(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null
}

/**
 * Valide un objet quelconque (JSON importé, `localStorage`…) comme recette
 * de chaîne. Aucune exception n'est levée : toute anomalie rend un message
 * clair plutôt qu'un plantage, pour que la page affiche l'erreur exacte
 * plutôt qu'un fichier importé silencieusement ignoré.
 */
export function validerRecette(donnees: unknown): ResultatValidationRecette {
  if (!estObjet(donnees)) {
    return { ok: false, erreur: 'RECETTE_FORMAT: le fichier ne contient pas une recette valide.' }
  }
  if (donnees.schemaVersion !== SCHEMA_VERSION) {
    return {
      ok: false,
      erreur: 'RECETTE_VERSION: version de fichier non reconnue par cette version de VellumPDF.',
    }
  }
  if (typeof donnees.nom !== 'string' || donnees.nom.trim() === '') {
    return { ok: false, erreur: 'RECETTE_NOM: la recette n’a pas de nom.' }
  }
  if (!Array.isArray(donnees.etapes) || donnees.etapes.length === 0) {
    return { ok: false, erreur: 'RECETTE_ETAPES: la recette ne contient aucune étape.' }
  }

  const etapes: EtapeChaine[] = []
  for (const brute of donnees.etapes) {
    if (!estObjet(brute) || typeof brute.id !== 'string' || !ETAPES_VALIDES.has(brute.id)) {
      return {
        ok: false,
        erreur: `RECETTE_ETAPE: opération inconnue dans la recette (${estObjet(brute) ? String(brute.id) : typeof brute}).`,
      }
    }
    const options = estObjet(brute.options) ? (brute.options as ChaineEtapeOptions) : undefined
    etapes.push({ id: brute.id as EtapeId, options })
  }

  const erreurOrdre = verifierOrdreRecette(etapes)
  if (erreurOrdre === 'PROTEGER_PAS_DERNIER') {
    return {
      ok: false,
      erreur: 'RECETTE_ORDRE: « protéger » doit être la dernière étape de la recette.',
    }
  }
  if (erreurOrdre === 'PDFA_PROTEGER_INCOMPATIBLES') {
    return {
      ok: false,
      erreur: 'RECETTE_ORDRE: PDF/A et « protéger » ne peuvent pas figurer dans la même recette.',
    }
  }

  const motif = typeof donnees.motif === 'string' && donnees.motif.trim() ? donnees.motif : MOTIF_DEFAUT
  const id =
    typeof donnees.id === 'string' && donnees.id.trim() ? donnees.id : creerIdRecette()

  return { ok: true, recette: { id, nom: donnees.nom, etapes, motif } }
}

/** Identifiant local d'une recette (clé de rangement, jamais affiché). */
export function creerIdRecette(): string {
  try {
    return globalThis.crypto.randomUUID()
  } catch {
    // Contexte sans crypto.randomUUID (très vieux navigateur) : un
    // identifiant suffisant pour distinguer deux recettes dans une session.
    return `recette-${Date.now()}-${Math.random().toString(36).slice(2)}`
  }
}

/* ------------------------------------------------------------------ */
/* Nom de sortie à motif                                                */
/* ------------------------------------------------------------------ */

export interface ContexteNommage {
  /** Nom d'origine, sans extension. */
  nom: string
  /** Rang du fichier dans le lot, 1-based. */
  n: number
  /** Date du jour, au format AAAA-MM-JJ. */
  date: string
  /** Nom de la recette. */
  chaine: string
}

/** Remplace les jetons {nom} {n} {date} {chaine} et ajoute l'extension .pdf. */
export function nommerSortie(motif: string, ctx: ContexteNommage): string {
  const rendu = (motif.trim() || MOTIF_DEFAUT)
    .replaceAll('{nom}', ctx.nom)
    .replaceAll('{n}', String(ctx.n))
    .replaceAll('{date}', ctx.date)
    .replaceAll('{chaine}', ctx.chaine)
    .trim()
  return `${rendu || ctx.nom}.pdf`
}

/* ------------------------------------------------------------------ */
/* Exécution                                                            */
/* ------------------------------------------------------------------ */

export interface FichierChaine {
  nom: string
  bytes: Uint8Array
}

export interface ProgressionChaine {
  fichier: number
  totalFichiers: number
  etape: number
  totalEtapes: number
  nomFichier: string
}

export interface ResultatFichierOk {
  ok: true
  nomOrigine: string
  nomSortie: string
  data: Uint8Array
}

export interface ResultatFichierEchec {
  ok: false
  nomOrigine: string
  /** Étape qui a fait échouer le fichier, jamais rangé parmi les réussites. */
  etape: EtapeId
  raison: string
}

export type ResultatFichier = ResultatFichierOk | ResultatFichierEchec

/**
 * Date du jour au format AAAA-MM-JJ, en heure locale (pas d'UTC : le motif
 * « aujourd'hui » doit correspondre à l'horloge de l'utilisateur). Exportée
 * pour que l'aperçu du motif de nommage, dans la page, calcule exactement la
 * même date que l'exécution réelle.
 */
export function dateDuJour(): string {
  const d = new Date()
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
}

async function appliquerEtape(
  id: EtapeId,
  bytes: Uint8Array,
  options: ChaineEtapeOptions,
): Promise<Uint8Array> {
  switch (id) {
    case 'niveaux-de-gris':
      return grisChaine(bytes, options)
    case 'nettoyer':
      return nettoyerChaine(bytes)
    case 'metadonnees':
      return metadonneesChaine(bytes, options)
    case 'pdf-a':
      return pdfaChaine(bytes)
    case 'pages-blanches':
      return pagesBlanchesChaine(bytes, options)
    case 'redresser':
      return redresserChaine(bytes)
    default:
      return applyBatchOp(id, bytes, options)
  }
}

/**
 * Applique la recette à chaque fichier, étape après étape. Un fichier qui
 * échoue à une étape est arrêté là : il n'entre jamais dans les résultats
 * réussis (même règle que le traitement par lots), et l'échec nomme l'étape
 * fautive plutôt qu'un motif générique.
 */
export async function executerChaine(
  fichiers: FichierChaine[],
  recette: Recette,
  onProgress?: (p: ProgressionChaine) => void,
  signal?: AbortSignal,
): Promise<ResultatFichier[]> {
  const date = dateDuJour()
  const resultats: ResultatFichier[] = []

  for (let i = 0; i < fichiers.length; i++) {
    const fichier = fichiers[i]
    if (signal?.aborted) throw new Error('CHAINE_ANNULEE')

    let bytes = fichier.bytes
    let echec: ResultatFichierEchec | null = null

    for (let e = 0; e < recette.etapes.length; e++) {
      if (signal?.aborted) throw new Error('CHAINE_ANNULEE')
      const etape = recette.etapes[e]
      onProgress?.({
        fichier: i + 1,
        totalFichiers: fichiers.length,
        etape: e + 1,
        totalEtapes: recette.etapes.length,
        nomFichier: fichier.nom,
      })
      try {
        bytes = await appliquerEtape(etape.id, bytes, etape.options ?? {})
      } catch (err) {
        echec = {
          ok: false,
          nomOrigine: fichier.nom,
          etape: etape.id,
          raison: err instanceof Error ? err.message : String(err),
        }
        break
      }
    }

    if (echec) {
      resultats.push(echec)
    } else {
      const nomSortie = nommerSortie(recette.motif, {
        nom: baseName(fichier.nom),
        n: i + 1,
        date,
        chaine: recette.nom,
      })
      resultats.push({ ok: true, nomOrigine: fichier.nom, nomSortie, data: bytes })
    }
  }

  return resultats
}

/* ------------------------------------------------------------------ */
/* Recettes prêtes, proposées d'office sans rien enregistrer            */
/* ------------------------------------------------------------------ */

export interface RecettePrete {
  id: string
  /** Clé i18n courte ; la page fournit le nom affiché dans les 4 langues. */
  cle: 'archivage-annuel' | 'envoi-client' | 'nettoyage-publication'
  etapes: EtapeChaine[]
}

/** Trois recettes prêtes à l'emploi (voir le brief : archivage, envoi client, nettoyage). */
export const RECETTES_PRETES: RecettePrete[] = [
  {
    id: 'preset-archivage-annuel',
    cle: 'archivage-annuel',
    etapes: [
      { id: 'redresser' },
      { id: 'compresser' },
      { id: 'numeroter' },
      { id: 'pdf-a' },
    ],
  },
  {
    id: 'preset-envoi-client',
    cle: 'envoi-client',
    etapes: [{ id: 'compresser' }, { id: 'filigrane' }, { id: 'proteger' }],
  },
  {
    id: 'preset-nettoyage-publication',
    cle: 'nettoyage-publication',
    etapes: [{ id: 'nettoyer' }, { id: 'metadonnees' }, { id: 'aplatir' }],
  },
]
