<script setup lang="ts">
import { Check, RotateCcw } from 'lucide-vue-next'
import { computed } from 'vue'

import type { Persona } from '@/content/personas'

interface Props {
  persona: Persona
  day: number
  isComplete: boolean
}

interface Emits {
  (e: 'toggle'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const filledStyle = computed(() => ({
  backgroundColor: `var(${props.persona.accentVar})`,
  borderColor: `var(${props.persona.accentVar})`,
}))

/**
 * Day 0 is the prerequisite, so it's labelled "setup" rather than
 * "day 0". Day 1+ uses lowercase "day N" — reads as a normal sentence.
 */
const dayLabel = computed<string>(() => (props.day === 0 ? 'setup' : `day ${props.day}`))

const buttonText = computed<string>(() =>
  props.isComplete ? `Mark ${dayLabel.value} as incomplete` : `Mark ${dayLabel.value} as complete`,
)

function onClick(): void {
  emit('toggle')
}
</script>

<template>
  <button
    type="button"
    class="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors"
    :class="isComplete ? 'border-border text-fg-muted hover:text-fg' : 'text-page'"
    :style="isComplete ? undefined : filledStyle"
    @click="onClick"
  >
    <component :is="isComplete ? RotateCcw : Check" :size="14" aria-hidden="true" />
    <span>{{ buttonText }}</span>
  </button>
</template>
