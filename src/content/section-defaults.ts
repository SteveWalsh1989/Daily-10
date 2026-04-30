/**
 * Leaf module: section type + the launch default.
 *
 * Kept separate from `sections.ts` so per-persona `meta.ts` files can
 * import the default without participating in a circular module graph.
 *
 *   meta.ts ──> section-defaults.ts        (clean leaf)
 *   sections.ts ──> meta.ts                (registry of personas)
 *   sections.ts ──> section-defaults.ts    (re-exports for callers)
 */

export interface Section {
  readonly id: string
  readonly title: string
  readonly theme?: string
  readonly days: readonly number[]
}

export const DEFAULT_SECTIONS: readonly Section[] = [
  { id: 'setup', title: 'Setup', days: [0] },
  { id: 'week-1', title: 'Week 1', days: [1, 2, 3, 4, 5, 6, 7] },
  { id: 'week-2', title: 'Week 2', days: [8, 9, 10, 11, 12, 13, 14] },
  { id: 'week-3', title: 'Week 3', days: [15, 16, 17, 18, 19, 20, 21] },
  { id: 'week-4', title: 'Week 4', days: [22, 23, 24, 25, 26, 27, 28] },
  { id: 'week-5', title: 'Week 5', days: [29, 30] },
] as const
