import { daySources as developerDaySources } from '@/content/developer/meta'
import type { PersonaId } from '@/content/personas'
import { DEFAULT_SECTIONS, type DaySource, type Section } from '@/content/section-defaults'

function sourceForNumericDay(day: number): string {
  return `day-${day.toString().padStart(2, '0')}`
}

function numericSourcesFor(sections: readonly Section[]): readonly DaySource[] {
  const days = sections.flatMap((section) => section.days).sort((left, right) => left - right)

  return days.map((day) => ({ day, source: sourceForNumericDay(day) }))
}

const DEFAULT_DAY_SOURCES = numericSourcesFor(DEFAULT_SECTIONS)

const PERSONA_DAY_SOURCES: Record<PersonaId, readonly DaySource[]> = {
  developer: developerDaySources,
  'product-manager': DEFAULT_DAY_SOURCES,
  'product-designer': DEFAULT_DAY_SOURCES,
  qa: DEFAULT_DAY_SOURCES,
}

export function getDaySources(personaId: PersonaId): readonly DaySource[] {
  return PERSONA_DAY_SOURCES[personaId]
}

export function getDaySource(personaId: PersonaId, day: number): DaySource | null {
  return getDaySources(personaId).find((source) => source.day === day) ?? null
}
