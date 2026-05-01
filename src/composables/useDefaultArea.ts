import type { PersonaId } from '@/content/personas'
import { getAreas } from '@/content/sections'
import { useProgressStore } from '@/stores/progress'

/**
 * Resolves the area slug a user should land on when visiting
 * `/:persona/area` without an explicit slug, or when toggling from
 * week-mode to area-mode without a current area target.
 *
 * - Picks the area containing the user's next-uncompleted day.
 * - Falls back to the first area when every day is complete.
 * - Returns `null` only if the persona has zero days/areas (defensive).
 *
 * Async because area derivation reads markdown frontmatter; the
 * underlying `getDayMetas` cache makes repeat calls cheap inside a
 * session.
 */
export async function resolveDefaultAreaSlug(personaId: PersonaId): Promise<string | null> {
  const areas = await getAreas(personaId)
  if (areas.length === 0) return null

  const progress = useProgressStore()
  const completed = new Set(progress.getDays(personaId))

  for (const area of areas) {
    const hasUnfinished = area.days.some((day) => !completed.has(day))
    if (hasUnfinished) return area.id
  }

  // Every day complete → land on the last area.
  return areas[areas.length - 1]?.id ?? null
}
