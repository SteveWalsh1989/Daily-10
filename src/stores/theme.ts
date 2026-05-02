import { useMediaQuery, useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed, watch } from 'vue'

import { STORAGE_KEYS } from '@/constants'

// `'system'` follows OS via `prefers-color-scheme`.
export type ThemePreference = 'light' | 'dark' | 'system'

type ResolvedTheme = 'light' | 'dark'

const DEFAULT_PREFERENCE: ThemePreference = 'system'

// `preference` is the user's choice; `resolved` is what's actually applied.
// Pre-mount FOUC is prevented by an inline `<script>` in `index.html`.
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
