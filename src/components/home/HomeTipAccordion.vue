<script setup lang="ts">
import { ChevronDown, ChevronLeft, ChevronRight, Lightbulb, MessageSquare } from 'lucide-vue-next'
import { computed, ref, shallowRef, useId, watch } from 'vue'

import UiTooltip from '@/components/ui/UiTooltip.vue'
import { getDaySources } from '@/content/day-sources'
import { PERSONAS, type PersonaId } from '@/content/personas'
import { loadDayPreview } from '@/lib/content'
import { accentStyle } from '@/lib/persona-style'

const tipSelections = {
  developer: {
    source: 'give-the-smallest-useful-context',
    summary: 'Get a concrete next step from one small bug example.',
    promptKind: 'prompt',
    promptIndex: 0,
  },
  'product-manager': {
    source: 'track-open-loops',
    summary: 'Keep decisions, risks, and follow-ups in one place.',
    promptKind: 'followup',
    promptIndex: 0,
  },
  'product-designer': {
    source: 'define-good-before-critiquing',
    summary: 'Get design feedback you can judge against clear criteria.',
    promptKind: 'prompt',
    promptIndex: 1,
  },
  qa: {
    source: 'choose-stable-playwright-locators',
    summary: 'Make browser tests less flaky with user-facing locators.',
    promptKind: 'followup',
    promptIndex: 0,
  },
} as const satisfies Record<
  PersonaId,
  { source: string; summary: string; promptKind: 'prompt' | 'followup'; promptIndex: number }
>

const tips = PERSONAS.flatMap((persona) => {
  const selection = tipSelections[persona.id]
  const lesson = getDaySources(persona.id).find(({ source }) => source === selection.source)
  if (!lesson) {
    console.error(`Missing homepage tip lesson '${selection.source}' in ${persona.id}`)
    return []
  }
  return [{ ...selection, persona, lesson }]
})

const tipControls = [
  { label: 'Previous tip', direction: -1, icon: ChevronLeft },
  { label: 'Next tip', direction: 1, icon: ChevronRight },
] as const

const headingId = useId()
const detailsId = useId()
const selectedIndex = ref(Math.floor(Math.random() * tips.length))
const activeTip = computed(() => tips[selectedIndex.value])
const expanded = ref(false)
const announcement = ref('')
const requestedTip = computed(() => (expanded.value ? activeTip.value : undefined))
const preview = shallowRef<Awaited<ReturnType<typeof loadDayPreview>>>(null)
const previewUnavailable = ref(false)

function moveTip(direction: number): void {
  selectedIndex.value = (selectedIndex.value + direction + tips.length) % tips.length
  const tip = activeTip.value
  if (tip) {
    announcement.value = `${tip.persona.label}, Day ${tip.lesson.day}. ${tip.lesson.title}. ${tip.summary}`
  }
}

watch(requestedTip, async (tip, _previousTip, onCleanup) => {
  preview.value = null
  previewUnavailable.value = false
  if (!tip) return

  // A slow lesson load must not replace the preview after the user browses to another tip.
  let current = true
  onCleanup(() => {
    current = false
  })

  try {
    const lessonPreview = await loadDayPreview(
      tip.persona.id,
      tip.source,
      tip.promptKind,
      tip.promptIndex,
    )
    if (current) {
      preview.value = lessonPreview
      previewUnavailable.value = lessonPreview === null
    }
  } catch (error) {
    console.error(`Failed to load homepage tip '${tip.source}':`, error)
    if (current) previewUnavailable.value = true
  }
})
</script>

<template>
  <section
    v-if="activeTip"
    :aria-labelledby="headingId"
    class="border-border bg-surface-2 rounded-xl border"
  >
    <div
      class="border-border flex flex-wrap items-center justify-between gap-2 border-b py-2 pr-3 pl-4"
    >
      <h2 :id="headingId" class="flex items-center gap-2 text-sm font-semibold">
        <Lightbulb :size="16" aria-hidden="true" />
        Tip from the tracks
      </h2>

      <div
        v-if="tips.length > 1"
        role="group"
        aria-label="Browse tips"
        class="border-border bg-page flex shrink-0 rounded-lg border"
      >
        <UiTooltip v-for="control in tipControls" :key="control.direction" :text="control.label">
          <button
            type="button"
            :aria-label="control.label"
            class="border-border hover:bg-surface relative inline-flex size-9.5 cursor-pointer items-center justify-center transition-colors not-first:border-l first:rounded-l-[7px] last:rounded-r-[7px] focus-visible:z-10 pointer-coarse:size-11"
            @click="moveTip(control.direction)"
          >
            <component :is="control.icon" :size="16" aria-hidden="true" />
          </button>
        </UiTooltip>
      </div>
    </div>

    <button
      type="button"
      :aria-expanded="expanded"
      :aria-controls="detailsId"
      class="hover:bg-surface flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left transition-colors focus-visible:outline-offset-[-3px]"
      :class="{ 'rounded-b-[11px]': !expanded }"
      @click="expanded = !expanded"
    >
      <span class="grid min-w-0 gap-1">
        <span class="text-lg leading-tight font-semibold tracking-tight">
          {{ activeTip.lesson.title }}
        </span>
        <span class="text-fg-muted text-sm leading-snug">{{ activeTip.summary }}</span>
        <span class="text-fg-muted flex items-center gap-1.5 text-xs">
          <span
            class="size-1.5 shrink-0 rounded-full"
            :style="accentStyle(activeTip.persona)"
            aria-hidden="true"
          />
          {{ activeTip.persona.label }} &middot; Day {{ activeTip.lesson.day }}
        </span>
      </span>
      <span class="flex shrink-0 items-center gap-1 text-sm font-medium whitespace-nowrap">
        {{ expanded ? 'Hide tip' : 'Show tip' }}
        <ChevronDown :size="14" :class="{ 'rotate-180': expanded }" aria-hidden="true" />
      </span>
    </button>

    <div v-show="expanded" :id="detailsId" class="px-4 pb-4 text-sm">
      <template v-if="preview">
        <p class="text-fg-muted max-w-prose">{{ preview.takeaway }}</p>
        <figure class="border-border bg-surface mt-3 rounded-lg border px-3 py-3 sm:px-4">
          <figcaption class="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
            <MessageSquare :size="14" aria-hidden="true" />
            Prompt from the lesson
          </figcaption>
          <blockquote class="max-w-prose wrap-anywhere whitespace-pre-wrap">
            {{ preview.prompt }}
          </blockquote>
        </figure>
      </template>
      <p v-else-if="previewUnavailable" role="status" class="text-fg-muted">
        This lesson preview is unavailable. Try another tip.
      </p>
      <p v-else role="status" class="text-fg-muted">Loading lesson preview...</p>
    </div>
    <p role="status" class="sr-only">{{ announcement }}</p>
  </section>
</template>
