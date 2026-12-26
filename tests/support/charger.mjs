/** À importer (dynamiquement) avant tout module de `src/lib/` : voir resolution.mjs. */
import { register } from 'node:module'

register('./resolution.mjs', import.meta.url)
