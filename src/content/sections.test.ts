import { describe, expect, it } from 'vitest'

import { getDaySources } from '@/content/day-sources'
import { PERSONA_IDS } from '@/content/personas'
import {
  DEFAULT_SECTIONS,
  getAreas,
  getSectionByIndex,
  getSectionCount,
  getSections,
} from '@/content/sections'

describe('sections', () => {
  it('default sections cover days 0–30 with no gaps or duplicates', () => {
    const allDays = DEFAULT_SECTIONS.flatMap((s) => s.days)
    const expected = Array.from({ length: 31 }, (_, i) => i)
    expect([...allDays].sort((a, b) => a - b)).toEqual(expected)
    expect(new Set(allDays).size).toBe(allDays.length)
  })

  it('keeps published week links when extending the default tracks', () => {
    for (const persona of ['product-manager', 'product-designer', 'qa'] as const) {
      const sections = getSections(persona)
      const originalWeeks = sections.slice(0, DEFAULT_SECTIONS.length)
      expect(originalWeeks.map(({ id, title, days }) => ({ id, title, days }))).toEqual(
        DEFAULT_SECTIONS,
      )
      expect(getSectionCount(persona)).toBeGreaterThan(DEFAULT_SECTIONS.length)
    }
  })

  it.each(PERSONA_IDS)('places every %s markdown lesson in the learning path once', (persona) => {
    const files = Object.keys(import.meta.glob('./*/*.md'))
      .filter((path) => path.startsWith(`./${persona}/`))
      .map((path) => path.slice(`./${persona}/`.length, -3))
    expect(
      getDaySources(persona)
        .map((lesson) => lesson.source)
        .sort(),
    ).toEqual(files.sort())
    expect(getSections(persona).flatMap((section) => section.days)).toEqual(
      Array.from({ length: files.length }, (_, day) => day),
    )
  })

  it('every persona maps days to semantic content sources', () => {
    for (const id of PERSONA_IDS) {
      const sectionDays = getSections(id)
        .flatMap((section) => section.days)
        .sort((left, right) => left - right)
      const daySources = getDaySources(id)

      expect(daySources.map((source) => source.day)).toEqual(sectionDays)
      expect(daySources.every((source) => !/^day-\d{2}$/.test(source.source))).toBe(true)
      expect(new Set(daySources.map((source) => source.source)).size).toBe(daySources.length)
    }
  })

  it('getSectionByIndex returns the right section or null', () => {
    expect(getSectionByIndex('developer', 0)?.id).toBe('setup')
    expect(getSectionByIndex('developer', 1)?.id).toBe('week-1')
    expect(getSectionByIndex('developer', 99)).toBeNull()
    expect(getSectionByIndex('developer', -1)).toBeNull()
  })
})

describe('areas', () => {
  it('every persona produces a non-empty area list with unique slugs', async () => {
    const allAreas = await Promise.all(PERSONA_IDS.map((id) => getAreas(id)))
    for (const areas of allAreas) {
      expect(areas.length).toBeGreaterThan(0)
      const slugs = areas.map((a) => a.id)
      expect(new Set(slugs).size).toBe(slugs.length)
    }
  })

  it('areas cover every day in the persona exactly once', async () => {
    const pairs = await Promise.all(
      PERSONA_IDS.map(async (id) => ({ id, areas: await getAreas(id) })),
    )
    for (const { id, areas } of pairs) {
      const sectionDays = getSections(id)
        .flatMap((s) => s.days)
        .sort((a, b) => a - b)
      const areaDays = areas.flatMap((a) => a.days).sort((a, b) => a - b)
      expect(areaDays).toEqual(sectionDays)
    }
  })

  it('every area has at least one day', async () => {
    const allAreas = await Promise.all(PERSONA_IDS.map((id) => getAreas(id)))
    for (const areas of allAreas) {
      for (const area of areas) {
        expect(area.days.length).toBeGreaterThan(0)
      }
    }
  })
})
