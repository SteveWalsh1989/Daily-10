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
    class="border-border bg-surface inline-flex items-center gap-0.5 rounded-full border p-0.5"
  >
    <UiTooltip v-for="option in OPTIONS" :key="option.value" :text="option.hint">
      <button
        type="button"
        role="radio"
        :aria-checked="theme.preference === option.value"
        :aria-label="option.label"
        class="text-fg-muted hover:text-fg aria-checked:bg-surface-2 aria-checked:text-fg grid size-7 cursor-pointer place-items-center rounded-full transition-colors aria-checked:shadow-sm"
        @click="theme.setPreference(option.value)"
      >
        <component :is="option.icon" :size="14" aria-hidden="true" />
      </button>
    </UiTooltip>
  </div>
</template>
