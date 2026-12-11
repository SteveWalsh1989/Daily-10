<script setup lang="ts">
import { ChevronDown, ChevronLeft, ChevronRight, Lightbulb, MessageSquare } from 'lucide-vue-next'
import { ref, shallowRef, useId } from 'vue'

import UiTooltip from '@/components/ui/UiTooltip.vue'
import { getDaySources } from '@/content/day-sources'
import { PERSONAS } from '@/content/personas'
import { loadDayPreview } from '@/lib/content'
import { accentStyle } from '@/lib/persona-style'

const tipOverrides: Partial<
  Record<string, { summary: string; promptKind: 'prompt' | 'followup'; promptIndex?: number }>
> = {
  'developer/give-the-smallest-useful-context': {
    summary: 'Get a concrete next step from one small bug example.',
    promptKind: 'prompt',
  },
  'product-manager/track-open-loops': {
    summary: 'Keep decisions, risks, and follow-ups in one place.',
    promptKind: 'followup',
  },
  'product-designer/define-good-before-critiquing': {
    summary: 'Get design feedback you can judge against clear criteria.',
    promptKind: 'prompt',
    promptIndex: 1,
  },
  'qa/choose-stable-playwright-locators': {
    summary: 'Make browser tests less flaky with user-facing locators.',
    promptKind: 'followup',
  },
}

// Set the order once so Previous always retraces what Next showed.
const tips = PERSONAS.flatMap((persona) =>
  getDaySources(persona.id).map((lesson) => ({ persona, lesson, order: Math.random() })),
).sort((left, right) => left.order - right.order)

type LessonPreview = NonNullable<Awaited<ReturnType<typeof loadDayPreview>>>

const tipControls = [
  { label: 'Previous tip', direction: -1, icon: ChevronLeft },
  { label: 'Next tip', direction: 1, icon: ChevronRight },
] as const

const headingId = useId()
const detailsId = useId()
const activeTip = shallowRef<
  (typeof tips)[number] & LessonPreview & { index: number; summary: string }
>()
const expanded = ref(false)
const announcement = ref('')
const loading = ref(false)
const loadFailed = ref(false)
const previewCache = new Map<number, LessonPreview | null>()

async function moveTip(direction: number): Promise<void> {
  if (loading.value || tips.length === 0) return
  loading.value = true
  loadFailed.value = false
  let index = activeTip.value?.index ?? -1
  try {
    for (let checked = 0; checked < tips.length; checked += 1) {
      index = (index + direction + tips.length) % tips.length
      const tip = tips[index]!
      const override = tipOverrides[`${tip.persona.id}/${tip.lesson.source}`]
      let preview = previewCache.get(index)
      if (preview === undefined) {
        // eslint-disable-next-line no-await-in-loop -- Stop loading as soon as a lesson can be shown.
        preview = await loadDayPreview(
          tip.persona.id,
          tip.lesson.source,
          override?.promptKind,
          override?.promptIndex,
        )
        previewCache.set(index, preview)
      }
      if (preview === null) continue

      const [takeawayLead = preview.takeaway] = preview.takeaway.split(/(?<=[.!?])\s+/, 1)
      const summary = override?.summary ?? takeawayLead
      activeTip.value = { ...tip, ...preview, index, summary }
      announcement.value = `${tip.persona.label}, Day ${tip.lesson.day}. ${tip.lesson.title}. ${summary}`
      return
    }
  } catch (error) {
    console.error(`Failed to load homepage tip '${tips[index]?.lesson.source}':`, error)
    previewCache.set(index, null)
    loadFailed.value = true
  } finally {
    loading.value = false
  }
}

void moveTip(1)
</script>

<template>
  <section
    v-if="activeTip || loading || loadFailed"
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
        v-if="activeTip && tips.length > 1"
        role="group"
        aria-label="Browse tips"
        class="border-border bg-page flex shrink-0 rounded-lg border"
      >
        <UiTooltip v-for="control in tipControls" :key="control.direction" :text="control.label">
          <button
            type="button"
            :aria-label="control.label"
            :aria-disabled="loading ? true : undefined"
            class="border-border hover:bg-surface relative inline-flex size-9.5 cursor-pointer items-center justify-center transition-colors not-first:border-l first:rounded-l-[7px] last:rounded-r-[7px] focus-visible:z-10 aria-disabled:cursor-wait pointer-coarse:size-11"
            @click="moveTip(control.direction)"
          >
            <component :is="control.icon" :size="16" aria-hidden="true" />
          </button>
        </UiTooltip>
      </div>
    </div>

    <button
      v-if="activeTip"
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

    <div v-if="activeTip" v-show="expanded" :id="detailsId" class="px-4 pb-4 text-sm">
      <p v-if="activeTip.takeaway !== activeTip.summary" class="text-fg-muted mb-3 max-w-prose">
        {{ activeTip.takeaway }}
      </p>
      <figure class="border-border bg-surface rounded-lg border px-3 py-3 sm:px-4">
        <figcaption class="mb-1.5 flex items-center gap-1.5 text-xs font-semibold">
          <MessageSquare :size="14" aria-hidden="true" />
          Prompt from the lesson
        </figcaption>
        <blockquote class="max-w-prose wrap-anywhere whitespace-pre-wrap">
          {{ activeTip.prompt }}
        </blockquote>
      </figure>
    </div>
    <p v-if="!activeTip && loading" class="text-fg-muted px-4 py-3 text-sm" role="status">
      Loading lesson tip...
    </p>
    <div
      v-if="loadFailed"
      class="text-fg-muted flex flex-wrap items-center gap-2 px-4 pb-3 text-sm"
      :class="{ 'pt-3': !activeTip }"
    >
      <p role="status">Could not load a lesson tip.</p>
      <button
        v-if="!activeTip"
        type="button"
        class="text-fg cursor-pointer font-medium underline"
        @click="moveTip(1)"
      >
        Try another tip
      </button>
    </div>
    <p role="status" class="sr-only">{{ announcement }}</p>
  </section>
</template>
