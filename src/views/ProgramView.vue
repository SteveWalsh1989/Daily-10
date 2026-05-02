<script setup lang="ts">
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import ProgramAreaNav from '@/components/program/ProgramAreaNav.vue'
import ProgramDayAccordion from '@/components/program/ProgramDayAccordion.vue'
import ProgramProgressBar from '@/components/program/ProgramProgressBar.vue'
import ProgramSettingsPopover from '@/components/program/ProgramSettingsPopover.vue'
import ProgramWeekNav from '@/components/program/ProgramWeekNav.vue'
import { resolveDefaultAreaSlug } from '@/composables/useDefaultArea'
import { resolveDefaultWeek } from '@/composables/useDefaultWeek'
import { getPersona, isPersonaId, type PersonaId } from '@/content/personas'
import { getAreas, getSections, type Section } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'
import { listDays, type DayMeta } from '@/lib/content'
import { useLastVisitedStore } from '@/stores/last-visited'
import { useProgressStore } from '@/stores/progress'
import { useViewModeStore, type ViewMode } from '@/stores/view-mode'

const route = useRoute()
const router = useRouter()
const progress = useProgressStore()
const viewModeStore = useViewModeStore()
const lastVisitedStore = useLastVisitedStore()

const personaId = computed<PersonaId | null>(() => {
  const param = route.params['persona']
  const value = typeof param === 'string' ? param : null
  return value !== null && isPersonaId(value) ? value : null
})

const persona = computed(() => (personaId.value ? getPersona(personaId.value) : null))

const sections = computed<readonly Section[]>(() =>
  personaId.value ? getSections(personaId.value) : [],
)

const completedDays = computed<readonly number[]>(() =>
  personaId.value ? progress.getDays(personaId.value) : [],
)

/**
 * Mode is URL-first, store-second. Explicit week / area routes pin the
 * mode for that view; the bare `/:persona` route falls back to the
 * user's persisted preference.
 */
const currentMode = computed<ViewMode>(() => {
  if (route.name === ROUTE_NAMES.programArea) return 'area'
  if (route.name === ROUTE_NAMES.programWeek) return 'week'
  return viewModeStore.mode
})

// --- Areas (async, derived from frontmatter) ---------------------------

const areas = ref<readonly Section[]>([])

watch(
  personaId,
  async (id) => {
    if (id === null) {
      areas.value = []
      return
    }
    areas.value = await getAreas(id)
  },
  { immediate: true },
)

// --- Active grouping resolution ---------------------------------------

const activeWeekIndex = computed<number>(() => {
  const param = route.params['weekNum']
  if (typeof param === 'string' && /^\d+$/.test(param)) {
    return Number.parseInt(param, 10)
  }
  return personaId.value ? resolveDefaultWeek(personaId.value) : 0
})

const activeAreaSlug = ref<string | null>(null)

/**
 * Area-slug resolution mirrors week-index resolution but is async:
 * if the URL specifies a slug we trust it (route guard already
 * validated); otherwise we resolve the default via the same
 * "next-uncompleted-day" rule weeks use.
 */
watch(
  [personaId, () => route.params['areaSlug'], areas, completedDays],
  async ([id, slugParam]) => {
    if (id === null) {
      activeAreaSlug.value = null
      return
    }
    if (typeof slugParam === 'string' && slugParam.length > 0) {
      activeAreaSlug.value = slugParam
      return
    }
    activeAreaSlug.value = await resolveDefaultAreaSlug(id)
  },
  { immediate: true },
)

const activeSection = computed<Section | null>(() => {
  if (currentMode.value === 'area') {
    if (activeAreaSlug.value === null) return null
    return areas.value.find((a) => a.id === activeAreaSlug.value) ?? null
  }
  return sections.value[activeWeekIndex.value] ?? null
})

const activeGroupings = computed<readonly Section[]>(() =>
  currentMode.value === 'area' ? areas.value : sections.value,
)

const activeGroupIndex = computed<number>(() => {
  if (currentMode.value === 'area') {
    if (activeAreaSlug.value === null) return 0
    const idx = areas.value.findIndex((a) => a.id === activeAreaSlug.value)
    return idx === -1 ? 0 : idx
  }
  return activeWeekIndex.value
})

// --- Day metadata for the accordion ----------------------------------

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
    return {
      day,
      title: day === 0 ? 'Setup' : `Day ${day}`,
      estimatedMinutes: 10,
      focus: section.title,
    }
  })
})

// --- Last-visited route persistence ----------------------------------

/**
 * Records the current explicit route (programWeek or programArea) per
 * persona so the persona switcher can restore it when the user comes
 * back to this track. Bare `/:persona` is never recorded — the route
 * guard normalises it before this view ever mounts.
 */
watch(
  [personaId, () => route.name, () => route.params],
  ([id, name, params]) => {
    if (id === null) return
    if (name !== ROUTE_NAMES.programWeek && name !== ROUTE_NAMES.programArea) return

    const stringParams: Record<string, string> = {}
    for (const [key, value] of Object.entries(params)) {
      if (typeof value === 'string') stringParams[key] = value
    }

    lastVisitedStore.recordVisit(id, {
      name,
      params: stringParams,
    })
  },
  { immediate: true },
)

// --- View-mode toggle handler ----------------------------------------

async function onViewModeChange(next: ViewMode): Promise<void> {
  // The router guard normalises `/:persona` to either `programWeek` or
  // `programArea` before this view ever mounts, so we don't have to special-case
  // the bare program route here — comparing modes is enough.
  if (next === currentMode.value) return
  if (!personaId.value) return
  viewModeStore.setMode(next)

  if (next === 'area') {
    const fallback = await resolveDefaultAreaSlug(personaId.value)
    if (fallback === null) return
    await router.push({
      name: ROUTE_NAMES.programArea,
      params: { persona: personaId.value, areaSlug: fallback },
    })
    return
  }

  await router.push({
    name: ROUTE_NAMES.programWeek,
    params: { persona: personaId.value, weekNum: String(resolveDefaultWeek(personaId.value)) },
  })
}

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
      :completed-days="completedDays"
      :sections="activeGroupings"
      :active-section-index="activeGroupIndex"
      :grouping-noun="currentMode === 'area' ? 'category' : 'week'"
      @reset="resetPersonaProgress"
    >
      <template #actions>
        <ProgramSettingsPopover :model-value="currentMode" @update:model-value="onViewModeChange" />
      </template>
    </ProgramProgressBar>

    <ProgramWeekNav
      v-if="currentMode === 'week'"
      class="mt-3"
      :persona="persona"
      :sections="sections"
      :active-index="activeWeekIndex"
    />
    <ProgramAreaNav
      v-else
      class="mt-3"
      :persona="persona"
      :areas="areas"
      :active-id="activeAreaSlug"
    />

    <p
      v-if="currentMode === 'week' && activeSection?.theme"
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
    <p v-else class="text-fg-subtle mt-6 text-sm">No days in this group yet.</p>
  </section>
</template>
