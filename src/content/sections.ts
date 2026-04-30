import type { PersonaId } from '@/content/personas'

/**
 * Section grouping for the week pills.
 *
 * In Phase C this is shared across all personas. Phase D will move it into
 * each persona's `meta.ts` so a persona can declare its own arc — see
 * `docs/02-architecture.md` § Content pipeline.
 */
export interface Section {
  readonly id: string
  readonly title: string
  readonly days: readonly number[]
}

export const DEFAULT_SECTIONS: readonly Section[] = [
  { id: 'setup', title: 'Setup', days: [0] },
  { id: 'week-1', title: 'Week 1', days: [1, 2, 3, 4, 5, 6, 7] },
  { id: 'week-2', title: 'Week 2', days: [8, 9, 10, 11, 12, 13, 14] },
  { id: 'week-3', title: 'Week 3', days: [15, 16, 17, 18, 19, 20, 21] },
  { id: 'week-4', title: 'Week 4', days: [22, 23, 24, 25, 26, 27, 28] },
  { id: 'week-5', title: 'Week 5', days: [29, 30] },
] as const

/**
 * Returns the sections for a given persona. Until per-persona meta.ts
 * lands in Phase D, every persona uses `DEFAULT_SECTIONS`.
 */
export function getSections(_personaId: PersonaId): readonly Section[] {
  return DEFAULT_SECTIONS
}

/**
 * Index (0-based) of a section in `getSections(persona)`. Returns null if
 * `weekNum` is out of range. `weekNum` 0 maps to the first section
 * (typically `setup`), 1 to `week-1`, etc.
 */
export function getSectionByIndex(personaId: PersonaId, weekNum: number): Section | null {
  const sections = getSections(personaId)
  return sections[weekNum] ?? null
}

export function getSectionCount(personaId: PersonaId): number {
  return getSections(personaId).length
}
