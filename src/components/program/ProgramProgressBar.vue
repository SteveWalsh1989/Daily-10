<script setup lang="ts">
import { RotateCcw } from 'lucide-vue-next'
import { computed } from 'vue'

import UiTooltip from '@/components/ui/UiTooltip.vue'
import type { Persona } from '@/content/personas'

interface Props {
  persona: Persona
  completed: number
  total: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  reset: []
}>()

const pct = computed<number>(() => {
  if (props.total <= 0) return 0
  return Math.min(100, Math.max(0, (props.completed / props.total) * 100))
})

const fillStyle = computed(() => ({
  width: `${pct.value}%`,
  backgroundColor: `var(${props.persona.accentVar})`,
}))

const progressMessage = computed<string>(() => {
  if (props.completed === 0) {
    return 'Start with Day 0. Ten minutes is enough.'
  }

  if (pct.value >= 100) {
    return 'Program complete. Now take the practice into your week.'
  }

  if (pct.value >= 75) {
    return 'Close now. Finish the run and keep the useful rituals.'
  }

  if (pct.value >= 50) {
    return 'Halfway momentum. Keep applying it to real work.'
  }

  if (pct.value >= 25) {
    return 'A few days in. The habit is the point.'
  }

  return 'You have started. Keep the next session small.'
})
</script>

<template>
  <div
    class="border-border bg-surface/70 rounded-lg border px-4 py-3"
    role="group"
    :aria-label="`Progress for ${persona.label}`"
  >
    <div class="flex items-start justify-between gap-4">
      <div>
        <p class="text-fg text-lg font-semibold tracking-tight">
          {{ completed }}
          <span class="text-fg-muted text-sm font-medium">/ {{ total }}</span>
          <span class="text-fg-muted text-sm font-medium">
            day{{ total === 1 ? '' : 's' }} complete
          </span>
        </p>
        <p class="text-fg-subtle mt-1 text-sm">{{ progressMessage }}</p>
      </div>

      <UiTooltip v-if="completed > 0" text="Reset progress for this track">
        <button
          class="border-border text-fg-muted hover:border-border-strong hover:text-fg focus-visible:ring-border-strong inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none"
          type="button"
          aria-label="Reset progress"
          @click="emit('reset')"
        >
          <RotateCcw :size="15" aria-hidden="true" />
        </button>
      </UiTooltip>
    </div>

    <div class="mt-3 flex items-center gap-3">
      <div
        class="bg-page h-3 flex-1 overflow-hidden rounded-full"
        role="progressbar"
        :aria-valuenow="completed"
        :aria-valuemin="0"
        :aria-valuemax="total"
      >
        <div class="h-full rounded-full transition-[width]" :style="fillStyle" />
      </div>
      <span class="text-fg-subtle w-11 text-right text-xs tabular-nums"
        >{{ Math.round(pct) }}%</span
      >
    </div>
  </div>
</template>
