import type { Section } from '@/content/section-defaults'

/**
 * Developer track meta.
 *
 * `sections` is the source of truth for week-pill grouping. The developer
 * track is longer than the launch default, but it still keeps the familiar
 * Setup + Week N navigation structure.
 */
export const sections = [
  { id: 'setup', title: 'Setup', days: [0] },
  {
    id: 'week-1',
    title: 'Week 1',
    theme:
      'Choose models and tools deliberately, then improve prompt quality, context, risk checks, and coding standards.',
    days: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 'week-2',
    title: 'Week 2',
    theme:
      'Move into local coding agents with safe permissions, isolated branches or worktrees, a tight agent loop, and repo context.',
    days: [8, 9, 10, 11, 12, 13, 14],
  },
  {
    id: 'week-3',
    title: 'Week 3',
    theme:
      'Turn issues into tested, reviewable changes with reproductions, failing tests, narrow fixes, refactors, command review, and PR framing.',
    days: [15, 16, 17, 18, 19, 20, 21],
  },
  {
    id: 'week-4',
    title: 'Week 4',
    theme:
      'Use Claude for pre-review, debugging, engineering notes, edge cases, decision records, and choosing what deserves automation.',
    days: [22, 23, 24, 25, 26, 27, 28],
  },
  {
    id: 'week-5',
    title: 'Week 5',
    theme:
      'Build and improve a small workflow tool, clean up Claude diffs, make PR readiness repeatable, and preserve context across sessions.',
    days: [29, 30, 31, 32, 33, 34, 35],
  },
  {
    id: 'week-6',
    title: 'Week 6',
    theme:
      'Compare models with evidence, use parallel agents carefully, define stop rules, teach the workflow, and plan what comes next.',
    days: [36, 37, 38, 39, 40, 41],
  },
] as const satisfies readonly Section[]

export const intro =
  'From chatting with Claude to shipping with Claude Code — for working developers.'
