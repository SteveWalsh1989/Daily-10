<script setup lang="ts">
import { Check, ChevronDown } from 'lucide-vue-next'
import {
  AccordionContent,
  AccordionHeader,
  AccordionItem,
  AccordionRoot,
  AccordionTrigger,
} from 'reka-ui'
import { computed, ref, shallowRef, toRef, watch } from 'vue'

import ProgramDayCompleteButton from '@/components/program/ProgramDayCompleteButton.vue'
import ProgramDayContent from '@/components/program/ProgramDayContent.vue'
import { dayAccordionValue, useDayAccordion } from '@/composables/useAccordion'
import type { Persona } from '@/content/personas'
import { loadDay, type DayContent as DayContentType } from '@/lib/content'
import { useProgressStore } from '@/stores/progress'

interface DayPlaceholder {
  day: number
  title: string
  estimatedMinutes: number
  focus: string
}

interface Props {
  persona: Persona
  /** Days in the active week (small list — typically 1–7). */
  days: readonly DayPlaceholder[]
}

const props = defineProps<Props>()

const progress = useProgressStore()

const dayNumbers = computed<readonly number[]>(() => props.days.map((d) => d.day))
const { open, setOpen } = useDayAccordion(toRef(dayNumbers), {
  isCompleted: (day) => progress.isComplete(props.persona.id, day),
})

/**
 * Cache of loaded day content.
 *
 * - `null` — file does not exist (rendered as a "Coming soon" panel).
 * - `{ error }` — load failed (e.g. an invalid `focus` rejected by
 *   `validateFocus`). Rendered as an inline error panel so the failure is
 *   visible in dev rather than presenting as an empty accordion body.
 * - `DayContentType` — successfully loaded.
 */
type CacheEntry = DayContentType | null | { readonly error: string }

const cache = shallowRef<Map<string, CacheEntry>>(new Map())
const loading = ref<Set<string>>(new Set())

function cacheKey(day: number): string {
  return `${props.persona.id}:${day}`
}

function isLoadError(value: CacheEntry | undefined): value is { readonly error: string } {
  return typeof value === 'object' && value !== null && 'error' in value
}

async function ensureLoaded(day: number): Promise<void> {
  const key = cacheKey(day)
  if (cache.value.has(key) || loading.value.has(key)) return
  loading.value.add(key)
  try {
    const content = await loadDay(props.persona.id, day)
    const nextCache = new Map(cache.value)
    nextCache.set(key, content)
    cache.value = nextCache
  } catch (err) {
    // eslint-disable-next-line no-console -- intentional: surface the underlying error in dev.
    console.error(`[ProgramDayAccordion] Failed to load day ${day} for ${props.persona.id}:`, err)
    const message = err instanceof Error ? err.message : 'Unknown error'
    const nextCache = new Map(cache.value)
    nextCache.set(key, { error: message })
    cache.value = nextCache
  } finally {
    loading.value.delete(key)
  }
}

watch(
  open,
  (value) => {
    if (!value) return
    const match = /^day-(\d+)$/.exec(value)
    if (!match) return
    void ensureLoaded(Number.parseInt(match[1] ?? '0', 10))
  },
  { immediate: true },
)

function loadedContent(day: number): CacheEntry | undefined {
  return cache.value.get(cacheKey(day))
}

function loadedDayContent(day: number): DayContentType | null {
  const entry = cache.value.get(cacheKey(day))
  if (entry === undefined || isLoadError(entry)) return null
  return entry
}

function loadError(day: number): string | null {
  const entry = cache.value.get(cacheKey(day))
  return isLoadError(entry) ? entry.error : null
}

function isLoading(day: number): boolean {
  return loading.value.has(cacheKey(day))
}

function onValueChange(value: string | string[]): void {
  // type="single" + collapsible=true → reka-ui passes a string (or empty)
  setOpen(typeof value === 'string' ? value : '')
}
</script>

<template>
  <AccordionRoot
    type="single"
    collapsible
    :model-value="open"
    @update:model-value="onValueChange"
    class="flex flex-col gap-2"
  >
    <AccordionItem
      v-for="day in days"
      :key="day.day"
      :value="dayAccordionValue(day.day)"
      class="border-border bg-surface overflow-hidden rounded-xl border"
    >
      <AccordionHeader as-child>
        <h3 class="text-base font-medium">
          <AccordionTrigger
            class="group hover:bg-surface-2 [&[data-state=open]]:bg-surface-2 flex w-full items-center gap-3 px-5 py-4 text-left transition-colors"
          >
            <span
              class="border-border-strong text-fg-muted flex size-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold tracking-wide"
              :class="{
                'text-page border-transparent': progress.isComplete(persona.id, day.day),
              }"
              :style="
                progress.isComplete(persona.id, day.day)
                  ? {
                      backgroundColor: `var(${persona.accentVar})`,
                    }
                  : undefined
              "
              aria-hidden="true"
            >
              <Check v-if="progress.isComplete(persona.id, day.day)" :size="14" />
              <template v-else>{{ day.day }}</template>
            </span>
            <span class="flex-1">
              <span class="text-fg block truncate">{{ day.title }}</span>
              <span class="text-fg-subtle mt-0.5 block text-xs font-normal">
                {{ day.focus }} · ~{{ day.estimatedMinutes }} min
              </span>
            </span>
            <ChevronDown
              :size="20"
              aria-hidden="true"
              class="text-fg-muted shrink-0 transition-transform duration-200 group-[&[data-state=open]]:rotate-180"
            />
          </AccordionTrigger>
        </h3>
      </AccordionHeader>

      <AccordionContent
        class="data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down overflow-hidden"
      >
        <div class="border-border border-t px-5 py-5">
          <template v-if="isLoading(day.day)">
            <p class="text-fg-subtle text-sm">Loading…</p>
          </template>
          <template v-else-if="loadError(day.day)">
            <div
              class="border-border bg-page/50 text-fg-muted rounded-lg border border-dashed p-4 text-sm"
              role="alert"
            >
              <p class="text-fg font-medium">Couldn't load this day</p>
              <p class="mt-1">
                Day {{ day.day }} of {{ persona.label }} failed to load. Check the browser console
                for details.
              </p>
              <p class="text-fg-subtle mt-2 font-mono text-xs">{{ loadError(day.day) }}</p>
            </div>
          </template>
          <template v-else-if="loadedContent(day.day) === null">
            <div
              class="border-border bg-page/50 text-fg-muted rounded-lg border border-dashed p-4 text-sm"
            >
              <p class="text-fg font-medium">Coming soon</p>
              <p class="mt-1">
                Day {{ day.day }} content hasn't been promoted into the app yet. The metadata is
                here; the body lands in the next phase.
              </p>
            </div>
          </template>
          <template v-else>
            <ProgramDayContent
              v-if="loadedDayContent(day.day)"
              :html="loadedDayContent(day.day)?.bodyHtml ?? ''"
            />
          </template>

          <div class="mt-6 flex justify-end">
            <ProgramDayCompleteButton
              :persona="persona"
              :day="day.day"
              :is-complete="progress.isComplete(persona.id, day.day)"
              @toggle="progress.toggle(persona.id, day.day)"
            />
          </div>
        </div>
      </AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
