import type { PersonaId } from '@/content/personas'
import { getSections } from '@/content/sections'
import { useProgressStore } from '@/stores/progress'

// Picks the section containing the next-uncompleted day; falls back
// to the last section when everything is complete. Must be called from
// within an active Pinia context (every call site already has one).
export function resolveDefaultWeek(personaId: PersonaId): number {
  const sections = getSections(personaId)
  if (sections.length === 0) return 0

  const progress = useProgressStore()
  const completed = new Set(progress.getDays(personaId))

  for (const [index, section] of sections.entries()) {
    const hasUnfinished = section.days.some((day) => !completed.has(day))
    if (hasUnfinished) return index
  }

  return sections.length - 1
}
