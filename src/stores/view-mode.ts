import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'

import { STORAGE_KEYS } from '@/constants'

export type ViewMode = 'week' | 'area'

const VALID_MODES: readonly ViewMode[] = ['week', 'area']

function isViewMode(value: unknown): value is ViewMode {
  return typeof value === 'string' && (VALID_MODES as readonly string[]).includes(value)
}

/**
 * Persists the user's preferred grouping for the program view —
 * `'week'` (calendar-ordered sections) or `'area'` (focus-tag groups).
 *
 * The store is the single source of truth for "which axis am I
 * viewing" outside of the URL. The URL still wins when explicit
 * (`/:persona/week/3` forces week mode for that view); the store
 * only steers the default when the URL doesn't say.
 */
export const useViewModeStore = defineStore('view-mode', () => {
  const mode = useStorage<ViewMode>(STORAGE_KEYS.viewMode, 'week', undefined, {
    mergeDefaults: (existing) => (isViewMode(existing) ? existing : 'week'),
  })

  function setMode(next: ViewMode): void {
    mode.value = next
  }

  return { mode, setMode }
})
