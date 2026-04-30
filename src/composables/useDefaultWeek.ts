import type { PersonaId } from '@/content/personas'
import { getSections } from '@/content/sections'
import { useProgressStore } from '@/stores/progress'

/**
 * Resolves the week index a user should land on when visiting `/:persona`
 * without an explicit `:weekNum`.
 *
 * - For new visitors (no progress) → the first section (typically `setup`).
 * - For returning visitors → the section containing their next-uncompleted
 *   day. If every day is complete, returns the last section.
 *
 * Pure function — caller is responsible for being inside an active Pinia
 * context. We don't take a Pinia instance as a param because every call
 * site already has one (router guards run inside `app.use(router)`, which
 * runs after `app.use(createPinia())` in `main.ts`).
 */
export function resolveDefaultWeek(personaId: PersonaId): number {
  const sections = getSections(personaId)
  if (sections.length === 0) return 0

  const progress = useProgressStore()
  const completed = new Set(progress.getDays(personaId))

  for (const [index, section] of sections.entries()) {
    const hasUnfinished = section.days.some((day) => !completed.has(day))
    if (hasUnfinished) return index
  }

  // Every day complete → land on the last section.
  return sections.length - 1
}
