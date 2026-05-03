const STORAGE_PREFIX = 'the-daily-10'

export const STORAGE_KEYS = {
  theme: `${STORAGE_PREFIX}:theme`,
  persona: `${STORAGE_PREFIX}:persona`,
  progress: `${STORAGE_PREFIX}:progress`,
  promptPlaceholders: `${STORAGE_PREFIX}:prompt-placeholders`,
  promptLibrary: `${STORAGE_PREFIX}:prompt-library`,
  viewMode: `${STORAGE_PREFIX}:view-mode`,
  lastVisited: `${STORAGE_PREFIX}:last-visited`,
} as const

export const ROUTE_NAMES = {
  home: 'home',
  settings: 'settings',
  program: 'program',
  programWeek: 'program-week',
  programArea: 'program-area',
} as const
