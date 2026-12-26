import type { Lang } from './i18n'
import type { StepsParOutil, ToolHowTo } from './toolsteps-types'
import { toolSteps1 } from './toolsteps-1'
import { toolSteps2 } from './toolsteps-2'
import { toolSteps3 } from './toolsteps-3'
import { toolSteps4 } from './toolsteps-4'
import { toolSteps5 } from './toolsteps-5'
import { toolSteps6 } from './toolsteps-6'
import { toolSteps7 } from './toolsteps-7'
import { toolSteps8 } from './toolsteps-8'
import { toolSteps9 } from './toolsteps-9'
import { toolSteps10 } from './toolsteps-10'

export type { ToolHowTo, ToolStep } from './toolsteps-types'

const toutes: StepsParOutil = Object.assign({}, toolSteps1, toolSteps2, toolSteps3, toolSteps4, toolSteps5, toolSteps6, toolSteps7, toolSteps8, toolSteps9, toolSteps10)

/**
 * Mode d'emploi d'un outil dans `lang`. Contrairement à la FAQ, **pas de
 * repli sur le français** : un mode d'emploi français affiché sur une page
 * allemande serait pire que rien — c'est exactement le doublon inter-langues
 * qui fait qu'une page reste « explorée, non indexée ».
 */
export function toolSteps(slug: string, lang: Lang): ToolHowTo | null {
  return toutes[slug]?.[lang] ?? null
}
