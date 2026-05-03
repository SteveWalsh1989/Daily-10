import type { PersonaId } from '@/content/personas'
import { PERSONA_CONTENT } from '@/content/personas-content'
import type { DaySource } from '@/content/section-defaults'

const PERSONA_DAY_SOURCES: Record<PersonaId, readonly DaySource[]> = {
  developer: PERSONA_CONTENT.developer.days,
  'product-manager': PERSONA_CONTENT['product-manager'].days,
  'product-designer': PERSONA_CONTENT['product-designer'].days,
  qa: PERSONA_CONTENT.qa.days,
}

export function getDaySources(personaId: PersonaId): readonly DaySource[] {
  return PERSONA_DAY_SOURCES[personaId]
}

export function getDaySource(personaId: PersonaId, day: number): DaySource | null {
  return getDaySources(personaId).find((source) => source.day === day) ?? null
}
