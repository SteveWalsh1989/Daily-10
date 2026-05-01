<script setup lang="ts">
import { Monitor, Moon, Sun } from 'lucide-vue-next'

import UiTooltip from '@/components/ui/UiTooltip.vue'
import { useThemeStore, type ThemePreference } from '@/stores/theme'

interface ThemeOption {
  readonly value: ThemePreference
  readonly label: string
  readonly hint: string
  readonly icon: typeof Sun
}

/**
 * Each button is icon-only, so the visible label lives in a `UiTooltip`
 * that explains both *what* the option is and *what it does*. The hint
 * adds a short clause beyond the label so first-time visitors learn the
 * "system" option follows their OS preference.
 */
const OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: 'Light', hint: 'Light theme', icon: Sun },
  { value: 'dark', label: 'Dark', hint: 'Dark theme', icon: Moon },
  {
    value: 'system',
    label: 'System',
    hint: 'Match your OS theme',
    icon: Monitor,
  },
] as const

const theme = useThemeStore()
</script>

<template>
  <div
    role="radiogroup"
    aria-label="Theme"
    class="border-border bg-surface grid w-full grid-cols-3 gap-1 rounded-lg border p-1 text-xs"
  >
    <UiTooltip v-for="option in OPTIONS" :key="option.value" :text="option.hint">
      <button
        type="button"
        role="radio"
        :aria-checked="theme.preference === option.value"
        :aria-label="option.label"
        class="text-fg-muted hover:text-fg aria-checked:bg-surface-2 aria-checked:text-fg focus-visible:ring-border-strong inline-flex min-w-0 cursor-pointer items-center justify-center gap-1.5 rounded-md px-2.5 py-1.5 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none aria-checked:shadow-sm"
        @click="theme.setPreference(option.value)"
      >
        <component :is="option.icon" :size="13" aria-hidden="true" />
        <span>{{ option.label }}</span>
      </button>
    </UiTooltip>
  </div>
</template>
