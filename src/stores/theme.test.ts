import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { STORAGE_KEYS } from '@/constants'
import { useThemeStore } from '@/stores/theme'

/**
 * Stubs `window.matchMedia` so the system-preference branch is testable
 * without a real browser. Returns the listener object so we can flip it.
 */
function stubMatchMedia(initial: boolean): {
  setMatches: (next: boolean) => void
} {
  let matches = initial
  // eslint-disable-next-line @typescript-eslint/no-explicit-any -- justified: minimal MediaQueryList stub for tests
  const listeners = new Set<(event: any) => void>()
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches,
    media: query,
    onchange: null,
    addEventListener: (_type: string, fn: (event: unknown) => void) => listeners.add(fn),
    removeEventListener: (_type: string, fn: (event: unknown) => void) => listeners.delete(fn),
    dispatchEvent: () => true,
  }))
  return {
    setMatches(next) {
      matches = next
      for (const fn of listeners) fn({ matches: next })
    },
  }
}

describe('useThemeStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('defaults preference to system when nothing is stored', () => {
    stubMatchMedia(false)
    const theme = useThemeStore()
    expect(theme.preference).toBe('system')
  })

  it('resolves to dark when preference is system and OS prefers dark', () => {
    stubMatchMedia(true)
    const theme = useThemeStore()
    expect(theme.resolved).toBe('dark')
  })

  it('resolves to light when preference is system and OS prefers light', () => {
    stubMatchMedia(false)
    const theme = useThemeStore()
    expect(theme.resolved).toBe('light')
  })

  it('honours an explicit dark preference regardless of OS', () => {
    stubMatchMedia(false)
    const theme = useThemeStore()
    theme.setPreference('dark')
    expect(theme.resolved).toBe('dark')
  })

  it('toggles the dark class on <html> when resolved changes', async () => {
    stubMatchMedia(false)
    const theme = useThemeStore()
    expect(document.documentElement.classList.contains('dark')).toBe(false)

    theme.setPreference('dark')
    await nextTick()
    expect(document.documentElement.classList.contains('dark')).toBe(true)

    theme.setPreference('light')
    await nextTick()
    expect(document.documentElement.classList.contains('dark')).toBe(false)
  })

  it('persists preference to the documented storage key', async () => {
    stubMatchMedia(false)
    const theme = useThemeStore()
    theme.setPreference('dark')
    // useStorage flushes on the next tick — wait before asserting.
    await nextTick()
    expect(localStorage.getItem(STORAGE_KEYS.theme)).toBe('dark')
  })

  it('cycles through light → dark → system', () => {
    stubMatchMedia(false)
    const theme = useThemeStore()
    theme.setPreference('light')
    theme.cyclePreference()
    expect(theme.preference).toBe('dark')
    theme.cyclePreference()
    expect(theme.preference).toBe('system')
    theme.cyclePreference()
    expect(theme.preference).toBe('light')
  })
})
