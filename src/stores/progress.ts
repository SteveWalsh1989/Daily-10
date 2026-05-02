import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed } from 'vue'

import { PERSONA_IDS, type PersonaId } from '@/content/personas'
import { STORAGE_KEYS } from '@/constants'

type ProgressMap = Record<PersonaId, readonly number[]>

function emptyProgress(): ProgressMap {
  const map = {} as Record<PersonaId, readonly number[]>
  for (const id of PERSONA_IDS) {
    map[id] = []
  }
  return map
}

// Defensive against schema drift — ensures every persona key exists.
function mergeProgress(stored: Partial<ProgressMap>): ProgressMap {
  const result = emptyProgress() as Record<PersonaId, number[]>
  for (const id of PERSONA_IDS) {
    const days = stored[id]
    if (Array.isArray(days)) {
      result[id] = days.filter(
        (d): d is number => typeof d === 'number' && Number.isInteger(d) && d >= 0,
      )
    }
  }
  return result
}

// Per-persona completion sets, persisted to localStorage. Selectors that
// need a specific persona's view live in components/composables.
export const useProgressStore = defineStore('progress', () => {
  const stored = useStorage<ProgressMap>(STORAGE_KEYS.progress, emptyProgress(), undefined, {
    mergeDefaults: (existing, defaults) => mergeProgress({ ...defaults, ...existing }),
  })

  function getDays(personaId: PersonaId): readonly number[] {
    return stored.value[personaId] ?? []
  }

  function isComplete(personaId: PersonaId, day: number): boolean {
    return getDays(personaId).includes(day)
  }

  function countComplete(personaId: PersonaId): number {
    return getDays(personaId).length
  }

  function toggle(personaId: PersonaId, day: number): void {
    const current = [...getDays(personaId)]
    const idx = current.indexOf(day)
    if (idx === -1) {
      current.push(day)
      current.sort((a, b) => a - b)
    } else {
      current.splice(idx, 1)
    }
    stored.value = { ...stored.value, [personaId]: current }
  }

  function reset(personaId: PersonaId): void {
    stored.value = { ...stored.value, [personaId]: [] }
  }

  // Returns the first day in `candidates` not in the completed set, or null.
  function nextUncompletedDay(personaId: PersonaId, candidates: readonly number[]): number | null {
    const done = new Set(getDays(personaId))
    for (const day of candidates) {
      if (!done.has(day)) return day
    }
    return null
  }

  const snapshot = computed(() => stored.value)

  return {
    snapshot,
    getDays,
    isComplete,
    countComplete,
    toggle,
    reset,
    nextUncompletedDay,
  }
})
