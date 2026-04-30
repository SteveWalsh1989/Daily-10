import { useMediaQuery, useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, watch } from 'vue'

import { STORAGE_KEYS } from '@/constants'

/**
 * User-selectable theme preference. `'system'` follows the OS setting via
 * `prefers-color-scheme`.
 */
export type ThemePreference = 'light' | 'dark' | 'system'

/**
 * The actual theme applied to the DOM after resolving `'system'` against
 * the OS preference.
 */
export type ResolvedTheme = 'light' | 'dark'

const DEFAULT_PREFERENCE: ThemePreference = 'system'

/**
 * Theme store.
 *
 * - `preference` is what the user chose (persisted).
 * - `resolved` is what's actually applied (`light` or `dark`).
 * - The store also keeps `<html>` in sync via the `dark` class so Tailwind v4
 *   dark variants work.
 *
 * Pre-mount FOUC is prevented by the inline `<script>` in `index.html` that
 * applies the `dark` class before Vue boots. Once mounted, this store takes
 * over and stays in sync via a `watch` on `resolved`.
 */
export const useThemeStore = defineStore('theme', () => {
  const preference = useStorage<ThemePreference>(STORAGE_KEYS.theme, DEFAULT_PREFERENCE)

  const systemPrefersDark = useMediaQuery('(prefers-color-scheme: dark)')

  const resolved = computed<ResolvedTheme>(() => {
    if (preference.value === 'system') {
      return systemPrefersDark.value ? 'dark' : 'light'
    }
    return preference.value
  })

  watch(
    resolved,
    (next) => {
      if (typeof document === 'undefined') return
      document.documentElement.classList.toggle('dark', next === 'dark')
    },
    { immediate: true },
  )

  function setPreference(next: ThemePreference): void {
    preference.value = next
  }

  function cyclePreference(): void {
    const order: readonly ThemePreference[] = ['light', 'dark', 'system']
    const currentIndex = order.indexOf(preference.value)
    const nextIndex = (currentIndex + 1) % order.length
    const next = order[nextIndex] ?? DEFAULT_PREFERENCE
    setPreference(next)
  }

  return {
    preference,
    resolved,
    setPreference,
    cyclePreference,
  }
})
