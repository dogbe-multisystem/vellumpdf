import { createContext } from 'react'

/**
 * Slug de l'outil affiché, fourni par ToolShell. L'écran de résultat s'en
 * sert pour proposer les outils qui suivent le plus souvent celui-ci.
 */
export const OutilCourant = createContext<string | null>(null)
