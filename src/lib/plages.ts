/**
 * Conversions entre sélection de pages et texte de plages (« 1-3, 5 »),
 * pour garder synchronisés le champ de numéros et SelecteurPages.
 */

/** Indices 0-based triés → « 1-3, 5, 8-10 ». */
export function formaterPlages(indices: number[]): string {
  const tries = [...new Set(indices)].sort((a, b) => a - b)
  const morceaux: string[] = []
  for (let i = 0; i < tries.length; i++) {
    const debut = tries[i]
    while (i + 1 < tries.length && tries[i + 1] === tries[i] + 1) i++
    morceaux.push(debut === tries[i] ? `${debut + 1}` : `${debut + 1}-${tries[i] + 1}`)
  }
  return morceaux.join(', ')
}

/** Coupes (index des pages après lesquelles on coupe) → « 1-3, 4-7, 8-10 ». */
export function plagesDepuisCoupes(coupes: number[], pageCount: number): string {
  const bornes = [...new Set(coupes)].filter((c) => c >= 0 && c < pageCount - 1).sort((a, b) => a - b)
  const morceaux: string[] = []
  let debut = 0
  for (const fin of [...bornes, pageCount - 1]) {
    morceaux.push(debut === fin ? `${debut + 1}` : `${debut + 1}-${fin + 1}`)
    debut = fin + 1
  }
  return morceaux.join(', ')
}

/** Groupes de pages → coupes : la dernière page de chaque groupe, sauf la dernière du document. */
export function coupesDepuisGroupes(groupes: number[][], pageCount: number): number[] {
  return groupes.map((g) => Math.max(...g)).filter((c) => c < pageCount - 1)
}
