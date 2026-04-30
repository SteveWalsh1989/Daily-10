<script setup lang="ts">
import { Monitor, Moon, Sun } from 'lucide-vue-next'

import { useThemeStore, type ThemePreference } from '@/stores/theme'

interface ThemeOption {
  readonly value: ThemePreference
  readonly label: string
  readonly icon: typeof Sun
}

const OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
] as const

const theme = useThemeStore()
</script>

<template>
  <div
    role="radiogroup"
    aria-label="Theme"
    class="border-border bg-surface inline-flex items-center gap-0.5 rounded-full border p-0.5"
  >
    <button
      v-for="option in OPTIONS"
      :key="option.value"
      type="button"
      role="radio"
      :aria-checked="theme.preference === option.value"
      :aria-label="option.label"
      :title="option.label"
      class="text-fg-muted hover:text-fg aria-checked:bg-surface-2 aria-checked:text-fg grid size-7 cursor-pointer place-items-center rounded-full transition-colors aria-checked:shadow-sm"
      @click="theme.setPreference(option.value)"
    >
      <component :is="option.icon" :size="14" aria-hidden="true" />
    </button>
  </div>
</template>
