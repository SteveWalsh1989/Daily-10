<script setup lang="ts">
import { Check, RotateCcw } from 'lucide-vue-next'
import { computed } from 'vue'

interface Props {
  day: number
  isComplete: boolean
}

interface Emits {
  (e: 'toggle'): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

// Day 0 is the setup prerequisite; everything else reads as "day N".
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
    class="inline-flex min-h-10 items-center gap-2 rounded-md border px-4 py-2 text-sm font-medium transition-colors pointer-coarse:min-h-11"
    :class="isComplete ? 'border-border text-fg-muted hover:text-fg' : 'bg-fg border-fg text-page'"
    @click="onClick"
  >
    <component :is="isComplete ? RotateCcw : Check" :size="14" aria-hidden="true" />
    <span>{{ buttonText }}</span>
  </button>
</template>
