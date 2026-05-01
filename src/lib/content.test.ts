import { describe, expect, it } from 'vitest'

import { computeAreas, parseDay, type DayMeta } from '@/lib/content'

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

function meta(day: number, focus: string): DayMeta {
  return { day, title: `Day ${day}`, estimatedMinutes: 10, focus }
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
