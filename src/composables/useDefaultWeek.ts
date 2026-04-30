import type { PersonaId } from '@/content/personas'
import { getSections } from '@/content/sections'

/**
 * Resolves the week index a user should land on when visiting `/:persona`
 * without an explicit `:weekNum`.
 *
 * In Phase C the default is the first section (typically `setup`). Once the
 * progress store lands in Phase E, this should be replaced with logic that
 * returns the section containing the user's next-uncompleted day.
 *
 * Kept as a pure function (not a Vue composable) for now — Phase E will
 * convert it to one if it needs to read reactive store state.
 */
export function resolveDefaultWeek(personaId: PersonaId): number {
  // TODO(Phase E): once `useProgressStore` exists, return the section
  // containing the next-uncompleted day.
  const sections = getSections(personaId)
  return sections.length > 0 ? 0 : 0
}
