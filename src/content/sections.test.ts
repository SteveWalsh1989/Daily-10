import { describe, expect, it } from 'vitest'

import { PERSONA_IDS } from '@/content/personas'
import {
  DEFAULT_SECTIONS,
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

  it('getSectionByIndex returns the right section or null', () => {
    expect(getSectionByIndex('developer', 0)?.id).toBe('setup')
    expect(getSectionByIndex('developer', 1)?.id).toBe('foundations')
    expect(getSectionByIndex('developer', 99)).toBeNull()
    expect(getSectionByIndex('developer', -1)).toBeNull()
  })
})
