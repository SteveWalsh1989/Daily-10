import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'

import { isPersonaId, type PersonaId } from '@/content/personas'
import { ROUTE_NAMES, STORAGE_KEYS } from '@/constants'

/**
 * The two route names worth remembering — bare `/:persona` and `/` are not
 * useful destinations to "return to" because they redirect anyway.
 */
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

/**
 * Validates a params record. Returns null on any anomaly (not an object,
 * non-string value, empty key) — callers drop the whole entry rather than
 * persist a half-formed route that would crash `router.push`.
 */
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

/**
 * Defensive merge of whatever's in localStorage with the default empty
 * shape. Drops entries with unknown personas, unknown route names, or
 * non-string params.
 */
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

/**
 * Remembers each persona's last-visited explicit route (week or area),
 * persisted to `localStorage`. Used by the persona switcher so that
 * jumping between tracks lands you back where you left off rather than
 * always on the resolver's default.
 */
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
