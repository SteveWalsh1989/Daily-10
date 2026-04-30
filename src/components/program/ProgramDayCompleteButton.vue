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
    <span v-if="isComplete">Mark Day {{ day }} incomplete</span>
    <span v-else>Mark Day {{ day }} complete</span>
  </button>
</template>
