import { describe, expect, it } from 'vitest'

import { DEFAULT_SECTIONS, getSections, type Section } from '@/content/sections'
import { getPersona, type PersonaId } from '@/content/personas'
import { getProgressMessage, type GroupingNoun } from '@/lib/progress-message'

function allDays(sections = DEFAULT_SECTIONS): readonly number[] {
  return sections.flatMap((section) => section.days)
}

function progressMessage(
  personaId: PersonaId,
  completedDays: readonly number[],
  activeSectionIndex: number,
  sections: readonly Section[] = DEFAULT_SECTIONS,
  groupingNoun: GroupingNoun = 'week',
): string {
  return getProgressMessage({
    persona: getPersona(personaId),
    sections,
    completedDays,
    activeSectionIndex,
    groupingNoun,
  })
}

describe('getProgressMessage', () => {
  it('starts with a persona-aware Day 0 message when no progress exists', () => {
    const message = progressMessage('product-manager', [], 1)

    expect(message).toContain('Product Manager')
    expect(message).toMatch(/Day 0|setup/)
  })

  it('uses a started message before the first milestone', () => {
    const message = progressMessage('product-manager', [1], 1)

    expect(message).toMatch(/started/i)
    expect(message).toMatch(/Product Manager|product management/)
  })

  it('recognizes setup completion', () => {
    const message = progressMessage('product-manager', [0], 0)

    expect(message).toContain('Setup')
    expect(message).toContain('Day 1')
  })

  it('recognizes completion of the active week', () => {
    const message = progressMessage('qa', [8, 9, 10, 11, 12, 13, 14], 2)

    expect(message).toContain('Week 2 complete')
    expect(message).toContain('QA')
  })

  it('recognizes the latest completed prior week', () => {
    const message = progressMessage('qa', [8, 9, 10, 11, 12, 13, 14], 3)

    expect(message).toContain('Week 2 complete')
    expect(message).toContain('QA')
  })

  it('uses a quarter milestone message without a completed week', () => {
    const message = progressMessage('product-designer', [1, 2, 3, 4, 8, 9, 15, 16], 4)

    expect(message).toMatch(/quarter/i)
    expect(message).toMatch(/Product Designer|product design/)
  })

  it('uses a halfway milestone message without a completed week', () => {
    const message = progressMessage(
      'product-designer',
      [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 15, 16, 17, 18, 19],
      5,
    )

    expect(message).toMatch(/Halfway/i)
    expect(message).toMatch(/Product Designer|product design/)
  })

  it('uses a close milestone message without a completed week', () => {
    const message = progressMessage(
      'product-manager',
      [1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 15, 16, 17, 18, 19, 20, 22, 23, 24, 25, 26, 27],
      5,
    )

    expect(message).toContain('Close now')
    expect(message).toMatch(/Product Manager|product management/)
  })

  it('recognizes completion of the longer developer track', () => {
    const developerSections = getSections('developer')
    const message = progressMessage('developer', allDays(developerSections), 6, developerSections)

    expect(message).toContain('Software Developer track complete')
  })

  it('returns the same message for the same progress state', () => {
    const input = [1, 2, 3, 4, 8, 9, 15, 16]

    expect(progressMessage('product-designer', input, 4)).toBe(
      progressMessage('product-designer', input, 4),
    )
  })

  describe('with groupingNoun: category', () => {
    // Mirror the shape of an "areas" array — same Section type, different
    // ids/titles. Day numbers are arbitrary; only matters that the active
    // grouping is fully complete so the section-complete branch fires.
    const TOOLS_AREA: Section = { id: 'tools', title: 'Tools', days: [1, 2, 3] }
    const CONTEXT_AREA: Section = { id: 'context', title: 'Context', days: [4, 5] }
    const AREA_GROUPINGS: readonly Section[] = [TOOLS_AREA, CONTEXT_AREA]

    it('uses category-flavoured wording when an area is complete', () => {
      const message = progressMessage('developer', [1, 2, 3], 0, AREA_GROUPINGS, 'category')

      expect(message).toContain('Tools')
      // Should NOT mention "week" — that was the bug.
      expect(message).not.toMatch(/\bweek\b/i)
    })

    it('still uses week-mode wording when groupingNoun stays week', () => {
      const message = progressMessage('qa', [8, 9, 10, 11, 12, 13, 14], 2)

      // Default behaviour unchanged — message comes from the week pool, not the category one.
      expect(message).toContain('Week 2 complete')
      expect(message).not.toMatch(/category|whole category/i)
    })

    it('honours the latest-completed-prior-area branch in category mode', () => {
      const message = progressMessage('developer', [1, 2, 3], 1, AREA_GROUPINGS, 'category')

      expect(message).toContain('Tools')
      expect(message).not.toMatch(/\bweek\b/i)
    })
  })
})
