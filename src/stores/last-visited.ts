import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'

import { isPersonaId, type PersonaId } from '@/content/personas'
import { ROUTE_NAMES, STORAGE_KEYS } from '@/constants'

// Bare `/:persona` and `/` aren't worth remembering — they just redirect.
type RememberedRouteName = typeof ROUTE_NAMES.programWeek | typeof ROUTE_NAMES.programArea

const REMEMBERED_ROUTE_NAMES: readonly RememberedRouteName[] = [
  ROUTE_NAMES.programWeek,
  ROUTE_NAMES.programArea,
]

interface PersistedRoute {
  readonly name: RememberedRouteName
  readonly params: Readonly<Record<string, string>>
}

type LastVisitedMap = Partial<Record<PersonaId, PersistedRoute>>

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isRememberedName(value: unknown): value is RememberedRouteName {
  return typeof value === 'string' && (REMEMBERED_ROUTE_NAMES as readonly string[]).includes(value)
}

// Returns null on any anomaly so callers drop the whole entry — a half-formed
// route would crash `router.push`.
function sanitiseParams(value: unknown): Record<string, string> | null {
  if (!isRecord(value)) return null
  const out: Record<string, string> = {}
  for (const [key, raw] of Object.entries(value)) {
    if (typeof key !== 'string' || key.length === 0) return null
    if (typeof raw !== 'string') return null
    out[key] = raw
  }
  return out
}

function sanitiseRoute(value: unknown): PersistedRoute | null {
  if (!isRecord(value)) return null
  if (!isRememberedName(value['name'])) return null
  const params = sanitiseParams(value['params'])
  if (params === null) return null
  return { name: value['name'], params }
}

// Drops entries with unknown personas, unknown route names, or non-string params.
function mergeLastVisited(stored: unknown): LastVisitedMap {
  if (!isRecord(stored)) return {}
  const result: LastVisitedMap = {}
  for (const [personaKey, raw] of Object.entries(stored)) {
    if (!isPersonaId(personaKey)) continue
    const route = sanitiseRoute(raw)
    if (route !== null) result[personaKey] = route
  }
  return result
}

// Remembers each persona's last explicit route so the persona switcher
// can return you where you left off instead of the resolver default.
export const useLastVisitedStore = defineStore('last-visited', () => {
  const stored = useStorage<LastVisitedMap>(STORAGE_KEYS.lastVisited, {}, undefined, {
    mergeDefaults: (existing) => mergeLastVisited(existing),
  })

  function recordVisit(persona: PersonaId, route: PersistedRoute): void {
    stored.value = { ...stored.value, [persona]: route }
  }

  function getLastVisit(persona: PersonaId): PersistedRoute | null {
    return stored.value[persona] ?? null
  }

  return { recordVisit, getLastVisit }
})
