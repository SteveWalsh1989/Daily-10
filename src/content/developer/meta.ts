import type { Section } from '@/content/section-defaults'

/**
 * Developer track meta.
 *
 * `sections` is the source of truth for the horizontal section pills.
 * The developer track is longer than the launch default because local
 * coding-agent work needs extra foundations around models, tools,
 * permissions, worktrees, and diff hygiene.
 */
export const sections = [
  { id: 'setup', title: 'Setup', days: [0] },
  { id: 'foundations', title: 'Foundations', days: [1, 2, 3, 4, 5, 6, 7] },
  { id: 'local-agents', title: 'Local agents', days: [8, 9, 10, 11, 12, 13, 14] },
  { id: 'code-changes', title: 'Code changes', days: [15, 16, 17, 18, 19, 20, 21] },
  { id: 'review-debug', title: 'Review & debug', days: [22, 23, 24, 25, 26, 27, 28] },
  { id: 'workflow-systems', title: 'Workflow systems', days: [29, 30, 31, 32, 33, 34, 35] },
  { id: 'advanced-judgment', title: 'Advanced judgment', days: [36, 37, 38, 39, 40, 41] },
] as const satisfies readonly Section[]

export const intro = 'From chatting with AI to shipping with Claude Code — for working developers.'
