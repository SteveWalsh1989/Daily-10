import { daySources as developerDaySources } from '@/content/developer/meta'
import type { PersonaId } from '@/content/personas'
import { daySources as productDesignerDaySources } from '@/content/product-designer/meta'
import { daySources as productManagerDaySources } from '@/content/product-manager/meta'
import { daySources as qaDaySources } from '@/content/qa/meta'
import type { DaySource } from '@/content/section-defaults'

const PERSONA_DAY_SOURCES: Record<PersonaId, readonly DaySource[]> = {
  developer: developerDaySources,
  'product-manager': productManagerDaySources,
  'product-designer': productDesignerDaySources,
  qa: qaDaySources,
}

export function getDaySources(personaId: PersonaId): readonly DaySource[] {
  return PERSONA_DAY_SOURCES[personaId]
}

export function getDaySource(personaId: PersonaId, day: number): DaySource | null {
  return getDaySources(personaId).find((source) => source.day === day) ?? null
}
