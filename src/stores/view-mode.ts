import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'

import { STORAGE_KEYS } from '@/constants'

export type ViewMode = 'week' | 'area'

const VALID_MODES: readonly ViewMode[] = ['week', 'area']

function isViewMode(value: unknown): value is ViewMode {
  return typeof value === 'string' && (VALID_MODES as readonly string[]).includes(value)
}

// Persists 'week' / 'area' preference. The URL wins when explicit;
// the store only steers the default when the URL doesn't say.
export const useViewModeStore = defineStore('view-mode', () => {
  const mode = useStorage<ViewMode>(STORAGE_KEYS.viewMode, 'week', undefined, {
    mergeDefaults: (existing) => (isViewMode(existing) ? existing : 'week'),
  })

  function setMode(next: ViewMode): void {
    mode.value = next
  }

  return { mode, setMode }
})
