import type { PersonaId } from '@/content/personas'
import { PERSONA_CONTENT } from '@/content/personas-content'
import { DEFAULT_SECTIONS, type Section } from '@/content/section-defaults'
import { computeAreas, getDayMetas } from '@/lib/content'

export { DEFAULT_SECTIONS, type Section }

// Each persona content module owns its own sections; this just routes to them.
const PERSONA_SECTIONS: Record<PersonaId, readonly Section[]> = {
  developer: PERSONA_CONTENT.developer.sections,
  'product-manager': PERSONA_CONTENT['product-manager'].sections,
  'product-designer': PERSONA_CONTENT['product-designer'].sections,
  qa: PERSONA_CONTENT.qa.sections,
}

export function getSections(personaId: PersonaId): readonly Section[] {
  return PERSONA_SECTIONS[personaId]
}

export function getSectionByIndex(personaId: PersonaId, weekNum: number): Section | null {
  const sections = getSections(personaId)
  return sections[weekNum] ?? null
}

export function getSectionCount(personaId: PersonaId): number {
  return getSections(personaId).length
}

// Auto-derived from `focus` tags. Same shape as `getSections` so downstream
// components don't care which axis they're rendering. `getDayMetas` caches
// the underlying metadata read.
export async function getAreas(personaId: PersonaId): Promise<readonly Section[]> {
  const metas = await getDayMetas(personaId)
  return computeAreas(metas)
}
