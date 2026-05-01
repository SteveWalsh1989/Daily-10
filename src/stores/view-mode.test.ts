import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { STORAGE_KEYS } from '@/constants'
import { useViewModeStore } from '@/stores/view-mode'

describe('useViewModeStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it("defaults to 'week' when nothing is stored", () => {
    const store = useViewModeStore()
    expect(store.mode).toBe('week')
  })

  it('persists mode to the documented storage key', async () => {
    const store = useViewModeStore()
    store.setMode('area')
    await nextTick()
    expect(localStorage.getItem(STORAGE_KEYS.viewMode)).toBe('area')
  })

  it("hydrates 'area' from a previously persisted value", () => {
    localStorage.setItem(STORAGE_KEYS.viewMode, 'area')
    const store = useViewModeStore()
    expect(store.mode).toBe('area')
  })

  it("falls back to 'week' when stored value is invalid", () => {
    localStorage.setItem(STORAGE_KEYS.viewMode, 'sideways')
    const store = useViewModeStore()
    expect(store.mode).toBe('week')
  })

  it('round-trips week → area → week', async () => {
    const store = useViewModeStore()
    store.setMode('area')
    await nextTick()
    expect(store.mode).toBe('area')
    store.setMode('week')
    await nextTick()
    expect(store.mode).toBe('week')
  })
})
