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
import { listDays, searchDayMetas, type DayMeta } from '@/lib/content'
import { accentStyle } from '@/lib/persona-style'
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

// URL wins when explicit; store steers the default.
const currentMode = computed<ViewMode>(() => {
  if (route.name === ROUTE_NAMES.programArea) return 'area'
  if (route.name === ROUTE_NAMES.programWeek) return 'week'
  return viewModeStore.mode
})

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

// In practice the route guard always normalises bare `/:persona` to an
// explicit `weekNum`, so the resolveDefaultWeek branch is defensive only.
const activeWeekIndex = computed<number>(() => {
  const param = route.params['weekNum']
  if (typeof param === 'string' && /^\d+$/.test(param)) {
    return Number.parseInt(param, 10)
  }
  return personaId.value ? resolveDefaultWeek(personaId.value) : 0
})

const activeAreaSlug = ref<string | null>(null)

// Mirrors `activeWeekIndex` but async — area derivation reads lesson metadata.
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

const dayMetas = ref<readonly DayMeta[]>([])
const searchQuery = ref('')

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
    if (meta) return meta

    return {
      day,
      source: `day-${day}`,
      title: day === 0 ? 'Setup' : `Day ${day}`,
      estimatedMinutes: 10,
      focus: section.title,
    }
  })
})

const trimmedSearchQuery = computed<string>(() => searchQuery.value.trim())

const isSearching = computed<boolean>(() => trimmedSearchQuery.value.length > 0)

const searchDays = computed<readonly DayMeta[]>(() =>
  searchDayMetas(dayMetas.value, {
    query: trimmedSearchQuery.value,
  }),
)

const visibleDays = computed<readonly DayMeta[]>(() =>
  isSearching.value ? searchDays.value : accordionDays.value,
)

const accordionKey = computed<string>(() =>
  isSearching.value
    ? `search-${trimmedSearchQuery.value}`
    : `${currentMode.value}-${activeGroupIndex.value}`,
)

const searchResultLabel = computed<string>(() => {
  const count = searchDays.value.length
  return `${count} ${count === 1 ? 'lesson' : 'lessons'} found`
})

const searchPlaceholder = computed<string>(() => {
  if (personaId.value === 'developer') return 'Try risk, model, review, test...'
  if (personaId.value === 'product-manager') return 'Try risk, stakeholder, update, calendar...'
  if (personaId.value === 'product-designer') return 'Try risk, figma, stakeholder, critique...'
  if (personaId.value === 'qa') return 'Try risk, playwright, bug, accessibility...'
  return 'Search this track...'
})

function clearSearch(): void {
  searchQuery.value = ''
}

// Record explicit week/area routes per persona for the switcher to restore.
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

async function onViewModeChange(next: ViewMode): Promise<void> {
  // Router guard normalises `/:persona` upstream, so the route is always
  // an explicit week or area by the time we get here.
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
  <section v-if="persona" class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-12">
    <div class="flex flex-wrap items-center gap-3">
      <span aria-hidden="true" class="size-3 rounded-full" :style="accentStyle(persona)" />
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

    <section class="border-border bg-surface mt-6 rounded-xl border p-4">
      <div class="grid gap-3" role="search">
        <label class="grid gap-1" for="program-discovery-search">
          <span class="text-fg text-sm font-semibold">Find a lesson</span>
          <span class="text-fg-subtle text-xs">
            Search this track by lesson title, topic, or tag.
          </span>
          <span class="relative mt-1 block">
            <input
              id="program-discovery-search"
              v-model="searchQuery"
              type="search"
              class="border-border bg-page text-fg placeholder:text-fg-subtle focus:border-border-strong focus:ring-border-strong/20 w-full rounded-lg border px-3 py-2 pr-10 text-sm transition-colors focus:ring-2 focus:outline-none"
              :placeholder="searchPlaceholder"
            />
            <button
              v-if="searchQuery.length > 0 || isSearching"
              type="button"
              class="focus-visible:ring-border-strong absolute top-1/2 right-2 grid size-7 -translate-y-1/2 place-items-center rounded-md text-lg leading-none font-semibold transition-opacity hover:opacity-75 focus-visible:ring-2 focus-visible:outline-none"
              :style="{ color: `var(${persona.accentVar})` }"
              aria-label="Clear search"
              @click="clearSearch"
            >
              x
            </button>
          </span>
        </label>
      </div>
      <p v-if="isSearching" class="text-fg-muted mt-3 text-sm">
        {{ searchResultLabel }}
      </p>
    </section>

    <ProgramWeekNav
      v-if="!isSearching && currentMode === 'week'"
      class="mt-3"
      :persona="persona"
      :sections="sections"
      :active-index="activeWeekIndex"
    />
    <ProgramAreaNav
      v-else-if="!isSearching"
      class="mt-3"
      :persona="persona"
      :areas="areas"
      :active-id="activeAreaSlug"
    />

    <p
      v-if="!isSearching && currentMode === 'week' && activeSection?.theme"
      class="border-border text-fg-muted mt-4 border-l-2 pl-3 text-sm leading-6"
    >
      <span class="text-fg font-medium">Week focus:</span>
      {{ activeSection.theme }}
    </p>

    <ProgramDayAccordion
      v-if="visibleDays.length > 0"
      :key="accordionKey"
      class="mt-6"
      :persona="persona"
      :days="visibleDays"
      :default-open="!isSearching"
    />
    <p v-else class="text-fg-subtle mt-6 text-sm">
      {{ isSearching ? 'No lessons match this search.' : 'No days in this group yet.' }}
    </p>
  </section>
</template>
