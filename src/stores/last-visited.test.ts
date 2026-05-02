import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { ROUTE_NAMES, STORAGE_KEYS } from '@/constants'
import { useLastVisitedStore } from '@/stores/last-visited'

describe('useLastVisitedStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('returns null for personas with no recorded visit', () => {
    const store = useLastVisitedStore()
    expect(store.getLastVisit('developer')).toBeNull()
  })

  it('records and retrieves a programWeek visit', () => {
    const store = useLastVisitedStore()

    store.recordVisit('developer', {
      name: ROUTE_NAMES.programWeek,
      params: { persona: 'developer', weekNum: '3' },
    })

    expect(store.getLastVisit('developer')).toEqual({
      name: 'program-week',
      params: { persona: 'developer', weekNum: '3' },
    })
  })

  it('records and retrieves a programArea visit', () => {
    const store = useLastVisitedStore()

    store.recordVisit('qa', {
      name: ROUTE_NAMES.programArea,
      params: { persona: 'qa', areaSlug: 'testing-debugging' },
    })

    expect(store.getLastVisit('qa')).toEqual({
      name: 'program-area',
      params: { persona: 'qa', areaSlug: 'testing-debugging' },
    })
  })

  it('persists visits to the documented storage key', async () => {
    const store = useLastVisitedStore()

    store.recordVisit('developer', {
      name: ROUTE_NAMES.programWeek,
      params: { persona: 'developer', weekNum: '5' },
    })
    await nextTick()

    const raw = localStorage.getItem(STORAGE_KEYS.lastVisited)
    expect(raw).not.toBeNull()
    const parsed = JSON.parse(raw ?? '{}') as Record<string, unknown>
    expect(parsed['developer']).toEqual({
      name: 'program-week',
      params: { persona: 'developer', weekNum: '5' },
    })
  })

  it('keeps independent visits per persona', () => {
    const store = useLastVisitedStore()

    store.recordVisit('developer', {
      name: ROUTE_NAMES.programWeek,
      params: { persona: 'developer', weekNum: '2' },
    })
    store.recordVisit('qa', {
      name: ROUTE_NAMES.programArea,
      params: { persona: 'qa', areaSlug: 'foundations' },
    })

    expect(store.getLastVisit('developer')?.name).toBe('program-week')
    expect(store.getLastVisit('qa')?.name).toBe('program-area')
  })

  it('overwrites a prior visit for the same persona', () => {
    const store = useLastVisitedStore()

    store.recordVisit('developer', {
      name: ROUTE_NAMES.programWeek,
      params: { persona: 'developer', weekNum: '1' },
    })
    store.recordVisit('developer', {
      name: ROUTE_NAMES.programArea,
      params: { persona: 'developer', areaSlug: 'tools' },
    })

    expect(store.getLastVisit('developer')).toEqual({
      name: 'program-area',
      params: { persona: 'developer', areaSlug: 'tools' },
    })
  })

  describe('hydration', () => {
    it('drops entries with unknown persona ids', () => {
      localStorage.setItem(
        STORAGE_KEYS.lastVisited,
        JSON.stringify({
          developer: {
            name: ROUTE_NAMES.programWeek,
            params: { persona: 'developer', weekNum: '3' },
          },
          'not-a-real-persona': {
            name: ROUTE_NAMES.programWeek,
            params: { persona: 'not-a-real-persona', weekNum: '0' },
          },
        }),
      )

      const store = useLastVisitedStore()
      expect(store.getLastVisit('developer')?.params['weekNum']).toBe('3')
    })

    it('drops entries with unknown route names', () => {
      localStorage.setItem(
        STORAGE_KEYS.lastVisited,
        JSON.stringify({
          developer: {
            name: 'home',
            params: { persona: 'developer' },
          },
        }),
      )

      const store = useLastVisitedStore()
      expect(store.getLastVisit('developer')).toBeNull()
    })

    it('drops the whole entry when any param value is non-string', () => {
      localStorage.setItem(
        STORAGE_KEYS.lastVisited,
        JSON.stringify({
          developer: {
            name: ROUTE_NAMES.programWeek,
            params: { persona: 'developer', weekNum: 3 },
          },
        }),
      )

      const store = useLastVisitedStore()
      // The entry is dropped wholesale rather than persisted half-formed —
      // a route with missing params would crash `router.push`.
      expect(store.getLastVisit('developer')).toBeNull()
    })

    it('handles malformed JSON shape gracefully (not an object)', () => {
      localStorage.setItem(STORAGE_KEYS.lastVisited, JSON.stringify(['array', 'value']))
      const store = useLastVisitedStore()
      expect(store.getLastVisit('developer')).toBeNull()
    })
  })
})
