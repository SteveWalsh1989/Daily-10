import type { PersonaId } from '@/content/personas'
import { getAreas } from '@/content/sections'
import { useProgressStore } from '@/stores/progress'

// Picks the area containing the user's next-uncompleted day; falls back
// to the last area when everything is complete; null only if the persona
// has no areas at all.
export async function resolveDefaultAreaSlug(personaId: PersonaId): Promise<string | null> {
  const areas = await getAreas(personaId)
  if (areas.length === 0) return null

  const progress = useProgressStore()
  const completed = new Set(progress.getDays(personaId))

  for (const area of areas) {
    const hasUnfinished = area.days.some((day) => !completed.has(day))
    if (hasUnfinished) return area.id
  }

  return areas[areas.length - 1]?.id ?? null
}
