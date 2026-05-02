import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalizedGeneric,
  type RouteRecordRaw,
} from 'vue-router'

import { resolveDefaultAreaSlug } from '@/composables/useDefaultArea'
import { resolveDefaultWeek } from '@/composables/useDefaultWeek'
import { isPersonaId, type PersonaId } from '@/content/personas'
import { getAreas, getSectionCount } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'
import { useViewModeStore } from '@/stores/view-mode'

const HomeView = () => import('@/views/HomeView.vue')
const ProgramView = () => import('@/views/ProgramView.vue')

const routes: readonly RouteRecordRaw[] = [
  {
    path: '/',
    name: ROUTE_NAMES.home,
    component: HomeView,
  },
  {
    path: '/:persona',
    name: ROUTE_NAMES.program,
    component: ProgramView,
    props: true,
  },
  {
    path: '/:persona/week/:weekNum',
    name: ROUTE_NAMES.programWeek,
    component: ProgramView,
    props: true,
  },
  {
    path: '/:persona/area/:areaSlug',
    name: ROUTE_NAMES.programArea,
    component: ProgramView,
    props: true,
  },
  // Catch-all → home
  {
    path: '/:pathMatch(.*)*',
    redirect: { name: ROUTE_NAMES.home },
  },
] as const

export const router = createRouter({
  history: createWebHistory(),
  routes: [...routes],
  scrollBehavior(to, _from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, behavior: 'smooth' }
    return { top: 0 }
  },
})

function paramAsString(value: string | string[] | undefined): string | null {
  if (typeof value === 'string') return value
  if (Array.isArray(value) && typeof value[0] === 'string') return value[0]
  return null
}

function parseWeekNum(value: string): number | null {
  if (!/^\d+$/.test(value)) return null
  return Number.parseInt(value, 10)
}

/**
 * Validates `:persona`, `:weekNum`, and `:areaSlug` params.
 *
 * - Unknown persona → home.
 * - Out-of-range week → redirect to the persona's default week.
 * - Unknown area slug → redirect to the persona's default area.
 *
 * Area validation is async because the slug list is derived from
 * markdown frontmatter; the underlying `getDayMetas` cache makes
 * repeat lookups cheap.
 */
router.beforeEach(async (to: RouteLocationNormalizedGeneric) => {
  const personaParam = paramAsString(to.params['persona'])
  if (personaParam === null) return true

  if (!isPersonaId(personaParam)) {
    return { name: ROUTE_NAMES.home }
  }
  const persona: PersonaId = personaParam

  // Bare /:persona — normalise to an explicit week or area URL based on the
  // user's persisted view-mode preference. Stable URLs survive refresh and
  // prevent the "auto-advance under the user" surprise that the reactive
  // resolver caused (audit B-3).
  if (to.name === ROUTE_NAMES.program) {
    const viewMode = useViewModeStore().mode
    if (viewMode === 'area') {
      const slug = await resolveDefaultAreaSlug(persona)
      if (slug !== null) {
        return {
          name: ROUTE_NAMES.programArea,
          params: { persona, areaSlug: slug },
        }
      }
      // Persona has no areas (defensive) — fall through to week.
    }
    return {
      name: ROUTE_NAMES.programWeek,
      params: { persona, weekNum: String(resolveDefaultWeek(persona)) },
    }
  }

  const weekParam = paramAsString(to.params['weekNum'])
  if (weekParam !== null) {
    const weekNum = parseWeekNum(weekParam)
    const sectionCount = getSectionCount(persona)
    if (weekNum === null || weekNum < 0 || weekNum >= sectionCount) {
      return {
        name: ROUTE_NAMES.programWeek,
        params: { persona, weekNum: String(resolveDefaultWeek(persona)) },
      }
    }
    return true
  }

  const areaParam = paramAsString(to.params['areaSlug'])
  if (areaParam !== null) {
    const areas = await getAreas(persona)
    const exists = areas.some((area) => area.id === areaParam)
    if (!exists) {
      const fallback = await resolveDefaultAreaSlug(persona)
      if (fallback === null) {
        // Persona has no areas at all — bounce to default week.
        return {
          name: ROUTE_NAMES.programWeek,
          params: { persona, weekNum: String(resolveDefaultWeek(persona)) },
        }
      }
      return {
        name: ROUTE_NAMES.programArea,
        params: { persona, areaSlug: fallback },
      }
    }
  }

  return true
})
