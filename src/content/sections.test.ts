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

  it('non-developer personas use the default sections', () => {
    for (const id of PERSONA_IDS) {
      if (id === 'developer') continue
      expect(getSections(id)).toBe(DEFAULT_SECTIONS)
      expect(getSectionCount(id)).toBe(DEFAULT_SECTIONS.length)
    }
  })

  it('developer sections cover the expanded day 0–41 track with no gaps or duplicates', () => {
    const allDays = getSections('developer').flatMap((s) => s.days)
    const expected = Array.from({ length: 42 }, (_, i) => i)

    expect(getSections('developer')).not.toBe(DEFAULT_SECTIONS)
    expect([...allDays].sort((a, b) => a - b)).toEqual(expected)
    expect(new Set(allDays).size).toBe(allDays.length)
  })

  it('developer day sources are semantic and cover the expanded day 0–41 track', () => {
    const sources = getDaySources('developer')
    const expected = Array.from({ length: 42 }, (_, i) => i)

    expect(sources.map((source) => source.day)).toEqual(expected)
    expect(sources.every((source) => !/^day-\d{2}$/.test(source.source))).toBe(true)
    expect(new Set(sources.map((source) => source.source)).size).toBe(sources.length)
  })

  it('non-developer day sources keep the numeric fallback', () => {
    for (const id of PERSONA_IDS) {
      if (id === 'developer') continue

      const sources = getDaySources(id)
      expect(sources[0]).toEqual({ day: 0, source: 'day-00' })
      expect(sources.at(-1)).toEqual({ day: 30, source: 'day-30' })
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
