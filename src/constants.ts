/**
 * Named constants used across the app. Centralised here so search-by-string
 * works and there's one source of truth for storage keys / route names.
 *
 * Per docs/00-decisions.md: no magic strings. Anything that crosses module
 * boundaries (storage keys, route names, event names) lives here.
 */

const STORAGE_PREFIX = 'the-daily-10'

export const STORAGE_KEYS = {
  theme: `${STORAGE_PREFIX}:theme`,
  persona: `${STORAGE_PREFIX}:persona`,
  progress: `${STORAGE_PREFIX}:progress`,
} as const

export const ROUTE_NAMES = {
  home: 'home',
  program: 'program',
  programWeek: 'program-week',
} as const

export type RouteName = (typeof ROUTE_NAMES)[keyof typeof ROUTE_NAMES]
