<script setup lang="ts">
import { RotateCcw } from 'lucide-vue-next'
import { computed } from 'vue'

import UiTooltip from '@/components/ui/UiTooltip.vue'
import type { Persona } from '@/content/personas'
import type { Section } from '@/content/sections'
import { getProgressMessage, type GroupingNoun } from '@/lib/progress-message'

interface Props {
  persona: Persona
  completedDays: readonly number[]
  sections: readonly Section[]
  activeSectionIndex: number
  /**
   * Whether `sections` represents calendar weeks or auto-derived focus
   * categories. Threaded into the progress message so "section complete"
   * copy uses the right noun. Defaults to `'week'`.
   */
  groupingNoun?: GroupingNoun
}

const props = withDefaults(defineProps<Props>(), {
  groupingNoun: 'week',
})

const emit = defineEmits<{
  reset: []
}>()

defineSlots<{
  actions?: () => unknown
}>()

const sectionDays = computed<readonly number[]>(() =>
  props.sections.flatMap((section) => section.days),
)

const completedSet = computed<ReadonlySet<number>>(() => new Set(props.completedDays))

const completed = computed<number>(() =>
  sectionDays.value.reduce((sum, day) => (completedSet.value.has(day) ? sum + 1 : sum), 0),
)

const total = computed<number>(() => sectionDays.value.length)

const pct = computed<number>(() => {
  if (total.value <= 0) return 0
  return Math.min(100, Math.max(0, (completed.value / total.value) * 100))
})

const fillStyle = computed(() => ({
  width: `${pct.value}%`,
  backgroundColor: `var(${props.persona.accentVar})`,
}))

const progressMessage = computed<string>(() =>
  getProgressMessage({
    persona: props.persona,
    sections: props.sections,
    completedDays: props.completedDays,
    activeSectionIndex: props.activeSectionIndex,
    groupingNoun: props.groupingNoun,
  }),
)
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

      <div class="flex shrink-0 items-center gap-2">
        <slot name="actions" />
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
