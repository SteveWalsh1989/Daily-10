<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute } from 'vue-router'

import ProgramDayAccordion from '@/components/program/ProgramDayAccordion.vue'
import ProgramProgressBar from '@/components/program/ProgramProgressBar.vue'
import ProgramWeekNav from '@/components/program/ProgramWeekNav.vue'
import { resolveDefaultWeek } from '@/composables/useDefaultWeek'
import { getPersona, isPersonaId, type PersonaId } from '@/content/personas'
import { getSections } from '@/content/sections'
import { listDays, type DayMeta } from '@/lib/content'
import { useProgressStore } from '@/stores/progress'

/**
 * Phase E: real ProgramView.
 *
 * - Reads `:persona` and optional `:weekNum` from the route.
 * - Renders `ProgramWeekNav` + `ProgramProgressBar` + `ProgramDayAccordion`.
 * - Day content is loaded on demand by the accordion.
 *
 * In Phase E, `src/content/<persona>/day-NN.md` files do not exist yet;
 * `DayContent` shows a "Coming soon" panel for each day. Phase F populates
 * the files and the same UI lights up automatically.
 */

const route = useRoute()
const progress = useProgressStore()

const personaId = computed<PersonaId | null>(() => {
  const param = route.params['persona']
  const value = typeof param === 'string' ? param : null
  return value !== null && isPersonaId(value) ? value : null
})

const persona = computed(() => (personaId.value ? getPersona(personaId.value) : null))

const sections = computed(() => (personaId.value ? getSections(personaId.value) : []))

const totalDays = computed<number>(() =>
  sections.value.reduce((sum, section) => sum + section.days.length, 0),
)

const completedTotal = computed<number>(() =>
  personaId.value ? progress.countComplete(personaId.value) : 0,
)

const activeWeekIndex = computed<number>(() => {
  const param = route.params['weekNum']
  if (typeof param === 'string' && /^\d+$/.test(param)) {
    return Number.parseInt(param, 10)
  }
  return personaId.value ? resolveDefaultWeek(personaId.value) : 0
})

const activeSection = computed(() => sections.value[activeWeekIndex.value] ?? null)

/**
 * The ProgramDayAccordion expects a list of placeholder metadata. Until Phase D's
 * `meta.ts` per persona exists, we synthesise minimal metadata from the
 * day numbers in the active week. The accordion lazy-loads the real
 * frontmatter from `loadDay()` and falls back to "Coming soon" if the
 * file doesn't exist yet.
 */
/*
 * Real day metadata (title, focus, estimatedMinutes) loaded from each
 * persona's frontmatter via `listDays`. Without this, the accordion
 * falls back to "Day N" stubs — which is fine on first paint but means
 * the user never sees the actual catchy titles ("Define good before
 * asking for code", "Profile a key stakeholder", etc.).
 *
 * Bodies still load lazily inside the accordion on first open (Phase E).
 * This only fetches frontmatter — small + cheap.
 */
const dayMetas = ref<readonly DayMeta[]>([])

watch(
  personaId,
  async (id) => {
    if (id === null) {
      dayMetas.value = []
      return
    }
    dayMetas.value = await listDays(id)
  },
  { immediate: true },
)

const dayMetaIndex = computed<ReadonlyMap<number, DayMeta>>(() => {
  const map = new Map<number, DayMeta>()
  for (const meta of dayMetas.value) map.set(meta.day, meta)
  return map
})

const accordionDays = computed(() => {
  const section = activeSection.value
  if (!section) return []
  return section.days.map((day) => {
    const meta = dayMetaIndex.value.get(day)
    if (meta) {
      return {
        day: meta.day,
        title: meta.title,
        estimatedMinutes: meta.estimatedMinutes,
        focus: meta.focus,
      }
    }
    // Pre-load fallback — flashes briefly until listDays resolves.
    return {
      day,
      title: day === 0 ? 'Setup' : `Day ${day}`,
      estimatedMinutes: 10,
      focus: section.title,
    }
  })
})

function resetPersonaProgress(): void {
  if (!personaId.value) return
  progress.reset(personaId.value)
}
</script>

<template>
  <section v-if="persona" class="mx-auto w-full max-w-3xl px-4 py-10 sm:px-6 sm:py-12">
    <div class="flex flex-wrap items-center gap-3">
      <span
        aria-hidden="true"
        class="size-3 rounded-full"
        :style="{ backgroundColor: `var(${persona.accentVar})` }"
      />
      <h1 class="text-2xl font-semibold tracking-tight">
        {{ persona.label }}
      </h1>
    </div>
    <p class="text-fg-muted mt-2">{{ persona.tagline }}</p>

    <ProgramProgressBar
      class="mt-6"
      :persona="persona"
      :completed="completedTotal"
      :total="totalDays"
      @reset="resetPersonaProgress"
    />

    <ProgramWeekNav
      class="mt-6"
      :persona="persona"
      :sections="sections"
      :active-index="activeWeekIndex"
    />

    <p
      v-if="activeSection?.theme"
      class="border-border text-fg-muted mt-4 border-l-2 pl-3 text-sm leading-6"
    >
      <span class="text-fg font-medium">Week focus:</span>
      {{ activeSection.theme }}
    </p>

    <ProgramDayAccordion
      v-if="accordionDays.length > 0"
      class="mt-6"
      :persona="persona"
      :days="accordionDays"
    />
    <p v-else class="text-fg-subtle mt-6 text-sm">No days in this week yet.</p>
  </section>
</template>
