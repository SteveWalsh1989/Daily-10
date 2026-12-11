import { describe, expect, it } from 'vitest'

import {
  computeAreas,
  loadDayPreview,
  parseDay,
  searchDayMetas,
  validateFocus,
  type DayMeta,
} from '@/lib/content'

describe('content — parseDay', () => {
  it('parses well-formed frontmatter and body', () => {
    const raw = [
      '---',
      'day: 1',
      'title: "Align on what good looks like"',
      'estimatedMinutes: 5',
      'focus: "Prompting"',
      '---',
      '',
      'This week is about prompting.',
    ].join('\n')

    const result = parseDay(raw)
    expect(result.day).toBe(1)
    expect(result.title).toBe('Align on what good looks like')
    expect(result.estimatedMinutes).toBe(5)
    expect(result.focus).toBe('Prompting')
    expect(result.reviewedAt).toBe('1970-01-01')
    expect(result.bodyHtml).toContain('<p>This week is about prompting.</p>')
  })

  it('accepts unquoted string values', () => {
    const raw = [
      '---',
      'day: 0',
      'title: Setup',
      'estimatedMinutes: 8',
      'focus: Setup',
      '---',
      '',
      'Hello.',
    ].join('\n')

    const result = parseDay(raw)
    expect(result.title).toBe('Setup')
    expect(result.focus).toBe('Setup')
  })

  it('renders body markdown including container directives', () => {
    const raw = [
      '---',
      'day: 1',
      'title: t',
      'estimatedMinutes: 5',
      'focus: f',
      '---',
      '',
      '::: prompt Paste this prompt and hit Enter',
      'I am a [your job title].',
      ':::',
    ].join('\n')

    const result = parseDay(raw)
    expect(result.bodyHtml).toContain('data-block="prompt"')
    expect(result.bodyHtml).toContain('class="placeholder"')
    expect(result.bodyHtml).toContain('data-placeholder-key="your job title"')
  })

  it('throws when frontmatter is missing', () => {
    expect(() => parseDay('No frontmatter here')).toThrow(/Missing frontmatter/)
  })

  it('throws when day is not a non-negative integer', () => {
    const raw = [
      '---',
      'day: -1',
      'title: t',
      'estimatedMinutes: 5',
      'focus: f',
      '---',
      'body',
    ].join('\n')
    expect(() => parseDay(raw)).toThrow(/non-negative integer/)
  })

  it('throws when title is missing', () => {
    const raw = ['---', 'day: 1', 'estimatedMinutes: 5', 'focus: f', '---', 'body'].join('\n')
    expect(() => parseDay(raw)).toThrow(/title/)
  })

  it('throws when parseDay is used without a day source or day frontmatter', () => {
    const raw = ['---', 'title: t', 'estimatedMinutes: 5', 'focus: f', '---', 'body'].join('\n')
    expect(() => parseDay(raw)).toThrow(/day/)
  })

  it('throws when estimatedMinutes is not a number', () => {
    const raw = [
      '---',
      'day: 1',
      'title: t',
      'estimatedMinutes: soon',
      'focus: f',
      '---',
      'body',
    ].join('\n')
    expect(() => parseDay(raw)).toThrow(/estimatedMinutes/)
  })

  it('handles day 0 (Setup) correctly', () => {
    const raw = [
      '---',
      'day: 0',
      'title: "Get a paid Claude account"',
      'estimatedMinutes: 5',
      'focus: "Setup"',
      '---',
      '',
      'You will need a paid plan.',
    ].join('\n')
    const result = parseDay(raw)
    expect(result.day).toBe(0)
  })
})

describe('content — loadDayPreview', () => {
  it('keeps the selected prompt, its line breaks, and its literal placeholders', async () => {
    const preview = await loadDayPreview(
      'product-designer',
      'define-good-before-critiquing',
      'prompt',
      1,
    )

    expect(preview?.takeaway).toBe(
      'Ask Claude to name the design standard before it critiques the design.',
    )
    expect(preview?.prompt).toContain('Before critiquing this screen')
    expect(preview?.prompt).toContain('\n- User: [target user]\n')
    expect(preview?.prompt).not.toContain(':::')
  })

  it('loads follow-up prompts and reports missing selections', async () => {
    const preview = await loadDayPreview('product-manager', 'track-open-loops', 'followup', 0)
    expect(preview?.prompt).toContain('add it to open-loops.md with a category and date')
    await expect(
      loadDayPreview('product-manager', 'track-open-loops', 'followup', 1),
    ).resolves.toBeNull()
  })

  it('previews lessons using their first available prompt, including follow-ups', async () => {
    const firstDesignerPrompt = await loadDayPreview(
      'product-designer',
      'define-good-before-critiquing',
      'prompt',
      0,
    )
    expect(firstDesignerPrompt?.prompt).toBeTruthy()
    await expect(
      loadDayPreview('product-designer', 'define-good-before-critiquing'),
    ).resolves.toEqual(firstDesignerPrompt)

    const qaPreview = await loadDayPreview('qa', 'improve-from-failure-evidence')
    expect(qaPreview?.takeaway).toContain('A rubric can catch a changed verdict or invented ID.')
    expect(qaPreview?.prompt).toBeTruthy()

    await expect(
      loadDayPreview('developer', 'use-branches-and-worktrees-safely'),
    ).resolves.toBeNull()
  })
})

function meta(day: number, focus: string): DayMeta {
  return {
    day,
    source: `day-${day}`,
    title: `Day ${day}`,
    estimatedMinutes: 10,
    focus,
    reviewedAt: '2026-05-03',
  }
}

describe('content — computeAreas', () => {
  it('returns an empty list when no metas are given', () => {
    expect(computeAreas([])).toEqual([])
  })

  it('groups days by focus and slugifies the area id', () => {
    const areas = computeAreas([meta(0, 'Setup'), meta(1, 'Tools'), meta(2, 'Tools')])
    expect(areas).toHaveLength(2)
    expect(areas[0]).toEqual({ id: 'setup', title: 'Setup', days: [0] })
    expect(areas[1]).toEqual({ id: 'tools', title: 'Tools', days: [1, 2] })
  })

  it('preserves order of first focus appearance', () => {
    const areas = computeAreas([
      meta(0, 'Setup'),
      meta(1, 'Tools'),
      meta(2, 'Context'),
      meta(3, 'Tools'),
    ])
    expect(areas.map((a) => a.title)).toEqual(['Setup', 'Tools', 'Context'])
  })

  it('sorts days within each area ascending', () => {
    const areas = computeAreas([meta(5, 'Tools'), meta(2, 'Tools'), meta(11, 'Tools')])
    expect(areas[0]?.days).toEqual([2, 5, 11])
  })

  it('slugifies multi-word focus values to kebab case', () => {
    const areas = computeAreas([meta(1, 'Code Review')])
    expect(areas[0]?.id).toBe('code-review')
  })
})

describe('content — validateFocus', () => {
  it("accepts a focus value that is in the persona's allowed list", () => {
    expect(() => validateFocus(meta(1, 'Foundations'), 'developer')).not.toThrow()
    expect(() => validateFocus(meta(1, 'Implementation'), 'developer')).not.toThrow()
  })

  it("throws when focus isn't in the persona's allowed list", () => {
    expect(() => validateFocus(meta(1, 'Refactoring'), 'developer')).toThrow(TypeError)
  })

  it("throws when a value belongs to a different persona's specialised bucket", () => {
    // 'Implementation' is dev-only; 'Planning' is PM/designer-only.
    expect(() => validateFocus(meta(1, 'Implementation'), 'product-manager')).toThrow(TypeError)
    expect(() => validateFocus(meta(1, 'Planning'), 'developer')).toThrow(TypeError)
    expect(() => validateFocus(meta(1, 'Testing & Debugging'), 'developer')).toThrow(TypeError)
  })

  it('error message names the persona, the bad value, and the allowed list', () => {
    try {
      validateFocus(meta(7, 'Verification'), 'qa')
      throw new Error('should have thrown')
    } catch (err) {
      expect(err).toBeInstanceOf(TypeError)
      const message = (err as Error).message
      expect(message).toContain("'Verification'")
      expect(message).toContain('day 7')
      expect(message).toContain("'qa'")
      expect(message).toContain('Foundations')
    }
  })

  it("accepts QA's specialised 'Testing & Debugging' bucket including the ampersand", () => {
    expect(() => validateFocus(meta(5, 'Testing & Debugging'), 'qa')).not.toThrow()
  })
})

describe('content — searchDayMetas', () => {
  const days: readonly DayMeta[] = [
    {
      day: 1,
      source: 'choose-the-right-model',
      title: 'Choose the right model',
      estimatedMinutes: 10,
      focus: 'Tools',
      reviewedAt: '2026-05-03',
      tags: ['models', 'CLAUDE.md'],
    },
    {
      day: 2,
      source: 'run-a-risk-check',
      title: 'Run a risk check',
      estimatedMinutes: 10,
      focus: 'Quality',
      reviewedAt: '2026-05-03',
      strands: ['responsible-use'],
    },
  ]

  it('matches title, source, focus, and tags', () => {
    expect(searchDayMetas(days, { query: 'model', strands: [] }).map((day) => day.day)).toEqual([1])
    expect(searchDayMetas(days, { query: 'quality', strands: [] }).map((day) => day.day)).toEqual([
      2,
    ])
    expect(searchDayMetas(days, { query: 'models', strands: [] }).map((day) => day.day)).toEqual([
      1,
    ])
  })

  it('filters by responsible-use strand', () => {
    expect(
      searchDayMetas(days, { query: '', strands: ['responsible-use'] }).map((day) => day.day),
    ).toEqual([2])
  })

  it('finds aliases with or without punctuation', () => {
    for (const query of ['claude.md', 'CLAUDE MD', 'claude-md']) {
      expect(searchDayMetas(days, { query }).map((day) => day.day)).toEqual([1])
    }
  })
})
