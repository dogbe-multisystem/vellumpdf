import { createContext } from 'react'

/**
 * Description de la page rendue, fournie par entry-server.tsx au prérendu
 * (voir components/EnBref.tsx). Dans un fichier à part pour que EnBref.tsx
 * n'exporte que des composants (rechargement à chaud de Vite).
 */
export const DescriptionPrerendue = createContext<string | null>(null)
