import type { PersonaId } from '@/content/personas'
import { personasContentDeveloper } from '@/content/personas-content-developer'
import { personasContentProductDesigner } from '@/content/personas-content-product-designer'
import { personasContentProductManager } from '@/content/personas-content-product-manager'
import { personasContentQa } from '@/content/personas-content-qa'
import type { PersonaContent } from '@/content/persona-content-types'

export const PERSONA_CONTENT = {
  developer: personasContentDeveloper,
  'product-manager': personasContentProductManager,
  'product-designer': personasContentProductDesigner,
  qa: personasContentQa,
} as const satisfies Record<PersonaId, PersonaContent>
