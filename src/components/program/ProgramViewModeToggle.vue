<script setup lang="ts">
import { CalendarDays, Layers } from 'lucide-vue-next'

import type { ViewMode } from '@/stores/view-mode'

interface Props {
  modelValue: ViewMode
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: ViewMode]
}>()

interface ToggleOption {
  readonly value: ViewMode
  readonly label: string
  readonly icon: typeof CalendarDays
}

const OPTIONS: readonly ToggleOption[] = [
  { value: 'week', label: 'Week', icon: CalendarDays },
  { value: 'area', label: 'Category', icon: Layers },
]

function select(value: ViewMode): void {
  emit('update:modelValue', value)
}

function onKeydown(event: KeyboardEvent, currentValue: ViewMode): void {
  if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
  event.preventDefault()
  const idx = OPTIONS.findIndex((opt) => opt.value === currentValue)
  if (idx === -1) return
  const offset = event.key === 'ArrowRight' ? 1 : -1
  const nextIdx = (idx + offset + OPTIONS.length) % OPTIONS.length
  const next = OPTIONS[nextIdx]
  if (next) select(next.value)
}
</script>

<template>
  <div
    role="tablist"
    aria-label="View mode"
    class="border-border bg-surface grid w-full grid-cols-2 gap-1 rounded-lg border p-1 text-sm"
  >
    <button
      v-for="option in OPTIONS"
      :key="option.value"
      type="button"
      role="tab"
      :aria-selected="option.value === modelValue"
      :tabindex="option.value === modelValue ? 0 : -1"
      class="text-fg-muted hover:text-fg focus-visible:ring-border-strong inline-flex min-w-0 items-center justify-center gap-1.5 rounded-md px-3 py-1.5 font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
      :class="option.value === modelValue ? 'bg-surface-2 text-fg shadow-sm' : undefined"
      @click="select(option.value)"
      @keydown="onKeydown($event, option.value)"
    >
      <component :is="option.icon" :size="14" aria-hidden="true" />
      <span>{{ option.label }}</span>
    </button>
  </div>
</template>
