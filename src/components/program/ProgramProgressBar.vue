<script setup lang="ts">
import { computed } from 'vue'

import type { Persona } from '@/content/personas'

interface Props {
  persona: Persona
  completed: number
  total: number
}

const props = defineProps<Props>()

const pct = computed<number>(() => {
  if (props.total <= 0) return 0
  return Math.min(100, Math.max(0, (props.completed / props.total) * 100))
})

const fillStyle = computed(() => ({
  width: `${pct.value}%`,
  backgroundColor: `var(${props.persona.accentVar})`,
}))
</script>

<template>
  <div class="flex items-center gap-3" role="group" :aria-label="`Progress for ${persona.label}`">
    <p class="text-fg-muted text-sm">
      <span class="text-fg font-medium">{{ completed }}</span>
      <span aria-hidden="true"> / </span>
      <span class="sr-only">of </span>
      <span>{{ total }}</span>
      <span> day{{ total === 1 ? '' : 's' }} complete</span>
    </p>
    <div
      class="bg-surface h-1.5 flex-1 overflow-hidden rounded-full"
      role="progressbar"
      :aria-valuenow="completed"
      :aria-valuemin="0"
      :aria-valuemax="total"
    >
      <div class="h-full rounded-full transition-[width]" :style="fillStyle" />
    </div>
  </div>
</template>
