import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'

import { resolveDefaultAreaSlug } from '@/composables/useDefaultArea'
import { getAreas } from '@/content/sections'
import { useProgressStore } from '@/stores/progress'

describe('resolveDefaultAreaSlug', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('returns the first area for a fresh user (no progress)', async () => {
    const slug = await resolveDefaultAreaSlug('developer')
    const areas = await getAreas('developer')
    expect(slug).toBe(areas[0]?.id)
  })

  it("picks the area containing the user's next-uncompleted day", async () => {
    const progress = useProgressStore()
    const areas = await getAreas('developer')
    const firstArea = areas[0]
    expect(firstArea).toBeDefined()
    if (!firstArea) return

    // Complete every day in the first area; default should advance.
    for (const day of firstArea.days) progress.toggle('developer', day)

    const slug = await resolveDefaultAreaSlug('developer')
    expect(slug).not.toBe(firstArea.id)
    expect(areas.some((a) => a.id === slug)).toBe(true)
  })

  it('returns the last area when every day is complete', async () => {
    const progress = useProgressStore()
    const areas = await getAreas('product-manager')
    for (const area of areas) {
      for (const day of area.days) progress.toggle('product-manager', day)
    }

    const slug = await resolveDefaultAreaSlug('product-manager')
    expect(slug).toBe(areas[areas.length - 1]?.id)
  })

  it('returns a real area slug for every persona', async () => {
    const personaIds = ['developer', 'product-manager', 'product-designer', 'qa'] as const
    const results = await Promise.all(
      personaIds.map(async (id) => ({
        id,
        slug: await resolveDefaultAreaSlug(id),
        areas: await getAreas(id),
      })),
    )
    for (const { slug, areas } of results) {
      expect(slug).not.toBeNull()
      expect(areas.some((a) => a.id === slug)).toBe(true)
    }
  })
})
