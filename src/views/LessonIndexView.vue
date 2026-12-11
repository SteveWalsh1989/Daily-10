<script setup lang="ts">
import { CalendarDays, Check, ChevronRight, Search } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import type { RouteLocationRaw } from 'vue-router'

import { resolveDefaultWeek } from '@/composables/useDefaultWeek'
import { ROUTE_NAMES } from '@/constants'
import { getDaySources } from '@/content/day-sources'
import { getPersona, type PersonaId } from '@/content/personas'
import type { DaySource } from '@/content/section-defaults'
import { getSections } from '@/content/sections'
import { computeAreas, searchDayMetas } from '@/lib/content'
import { useProgressStore } from '@/stores/progress'
import { useViewModeStore } from '@/stores/view-mode'

const props = defineProps<{ persona: PersonaId }>()
const progress = useProgressStore()
const grouping = useViewModeStore()
const search = ref('')
const category = ref('')
const pageSize = 6
const limit = ref(pageSize)

const track = computed(() => getPersona(props.persona))
const lessons = computed(() => getDaySources(props.persona))
const sections = computed(() => getSections(props.persona))
const areas = computed(() => computeAreas(lessons.value))
const categories = computed(() => [
  { id: '', title: 'All lessons', count: lessons.value.length },
  ...areas.value.map((area) => ({ id: area.id, title: area.title, count: area.days.length })),
])
const selectedArea = computed(() => areas.value.find((area) => area.id === category.value))
const results = computed(() => {
  const matches = searchDayMetas(lessons.value, { query: search.value })
  const area = selectedArea.value
  const filtered = area ? matches.filter((lesson) => lesson.focus === area.title) : matches
  return [...filtered].sort(
    (left, right) => Number(Boolean(right.featured)) - Number(Boolean(left.featured)),
  )
})

const nextWeek = computed(() => resolveDefaultWeek(props.persona))
const nextDay = computed(() =>
  progress.nextUncompletedDay(props.persona, sections.value[nextWeek.value]!.days),
)
const planLabel = computed(() => {
  if (nextDay.value === null) return 'Review weekly plan'
  if (progress.countComplete(props.persona) === 0) return 'Start weekly plan'
  return `Continue · ${sections.value[nextWeek.value]!.title}, Day ${nextDay.value}`
})

function weekLink(week: number, day: number | null): RouteLocationRaw {
  return {
    name: ROUTE_NAMES.programWeek,
    params: { persona: props.persona, weekNum: String(week) },
    hash: day === null ? '' : `#day-${day}`,
  }
}

function lessonLink(lesson: DaySource): RouteLocationRaw {
  const area =
    selectedArea.value ??
    (grouping.mode === 'area' ? areas.value.find((item) => item.title === lesson.focus) : undefined)
  if (area)
    return {
      name: ROUTE_NAMES.programArea,
      params: { persona: props.persona, areaSlug: area.id },
      hash: `#day-${lesson.day}`,
    }
  return weekLink(
    sections.value.findIndex((section) => section.days.includes(lesson.day)),
    lesson.day,
  )
}

watch([search, category], () => {
  limit.value = pageSize
})
</script>

<template>
  <section
    class="lesson-index mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12"
    :style="{ '--track-color': 'var(' + track.accentVar + ')' }"
  >
    <header class="mb-7 flex flex-wrap items-center justify-between gap-4 sm:mb-9">
      <div>
        <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">Lesson library</h1>
        <p class="text-fg-muted mt-2 text-sm">
          <span
            aria-hidden="true"
            class="mr-2 inline-block size-2 rounded-full bg-(--track-color)"
          />{{ track.label }} · {{ lessons.length }} lessons
        </p>
      </div>
      <RouterLink
        :to="weekLink(nextWeek, nextDay)"
        class="bg-fg text-page inline-flex min-h-10 items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium"
      >
        <CalendarDays :size="16" aria-hidden="true" />{{ planLabel }}
      </RouterLink>
    </header>

    <div class="grid items-start gap-4 sm:grid-cols-[11rem_minmax(0,1fr)] sm:gap-8">
      <div>
        <label class="flex items-center gap-3 text-sm sm:hidden">
          Category
          <select
            v-model="category"
            class="bg-page border-border min-h-10 max-w-full rounded-lg border px-3"
          >
            <option v-for="item in categories" :key="item.id" :value="item.id">
              {{ item.title }} ({{ item.count }})
            </option>
          </select>
        </label>
        <nav class="hidden sm:block" aria-label="Lesson categories">
          <h2 class="text-fg-muted mb-3 px-3 text-xs font-semibold tracking-wider uppercase">
            Categories
          </h2>
          <button
            v-for="item in categories"
            :key="item.id"
            type="button"
            :aria-pressed="item.id === category"
            class="category hover:bg-surface flex w-full items-center justify-between gap-2 rounded-md px-3 py-2 text-left text-sm"
            @click="category = item.id"
          >
            {{ item.title }}<span class="text-xs tabular-nums">{{ item.count }}</span>
          </button>
        </nav>
      </div>
      <div>
        <label
          class="border-border bg-surface-2 flex items-center gap-2 rounded-lg border px-3 focus-within:outline-2"
        >
          <Search :size="16" aria-hidden="true" class="text-fg-muted shrink-0" />
          <span class="sr-only">Search lessons, topics, or tags</span>
          <input
            v-model="search"
            type="search"
            placeholder="Search lessons, topics, or tags"
            class="min-h-10 w-full min-w-0 bg-transparent text-base outline-none sm:text-sm"
          />
        </label>
        <p role="status" class="text-fg-muted mt-4 text-xs">
          {{ results.length }} {{ results.length === 1 ? 'lesson' : 'lessons'
          }}<template v-if="selectedArea"> in {{ selectedArea.title }}</template>
        </p>
        <ul class="divide-border border-border divide-y border-b" v-if="results.length">
          <li v-for="lesson in results.slice(0, limit)" :key="lesson.day">
            <RouterLink
              :to="lessonLink(lesson)"
              class="group flex items-center justify-between gap-3 py-3.5"
            >
              <span>
                <span
                  class="text-fg block text-base font-semibold tracking-tight group-hover:underline"
                  >{{ lesson.title }}</span
                >
                <span class="text-fg-muted mt-0.5 block text-sm">{{ lesson.summary }}</span>
                <span
                  class="text-fg-muted mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs"
                >
                  <span class="focus-label font-medium">{{ lesson.focus }}</span>
                  <template v-if="lesson.tags?.length"
                    ><span aria-hidden="true">·</span>{{ lesson.tags[0] }}</template
                  >
                  <span aria-hidden="true">·</span>{{ lesson.estimatedMinutes }} min
                  <span
                    v-if="progress.isComplete(persona, lesson.day)"
                    class="inline-flex items-center gap-1"
                    ><Check :size="13" aria-hidden="true" />Completed</span
                  >
                </span>
              </span>
              <ChevronRight class="text-fg-muted shrink-0" :size="16" aria-hidden="true" />
            </RouterLink>
          </li>
        </ul>
        <p v-else class="text-fg-muted mt-4 text-sm">Try a different search or category.</p>
        <button
          v-if="results.length > limit"
          type="button"
          class="focus-label mt-2 min-h-10 text-sm font-semibold hover:underline"
          @click="limit += pageSize"
        >
          Show more lessons
        </button>
      </div>
    </div>
  </section>
</template>

<style scoped>
.lesson-index {
  --track-ink: color-mix(in oklch, var(--track-color) 45%, var(--color-fg));
}
.focus-label,
.category[aria-pressed='true'] {
  color: var(--track-ink);
}
.category[aria-pressed='true'] {
  background-color: color-mix(in oklch, var(--track-color) 13%, var(--color-page));
  font-weight: 600;
}
</style>
