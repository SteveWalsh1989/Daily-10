import {
  createRouter,
  createWebHistory,
  type RouteLocationNormalizedGeneric,
  type RouteRecordRaw,
} from 'vue-router'

import { resolveDefaultWeek } from '@/composables/useDefaultWeek'
import { isPersonaId, type PersonaId } from '@/content/personas'
import { getSectionCount } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'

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
 * Validates `:persona` and `:weekNum` params. Unknown persona → home.
 * Out-of-range week → redirect to that persona's default week.
 */
router.beforeEach((to: RouteLocationNormalizedGeneric) => {
  const personaParam = paramAsString(to.params['persona'])
  if (personaParam === null) return true

  if (!isPersonaId(personaParam)) {
    return { name: ROUTE_NAMES.home }
  }
  const persona: PersonaId = personaParam

  const weekParam = paramAsString(to.params['weekNum'])
  if (weekParam === null) return true

  const weekNum = parseWeekNum(weekParam)
  const sectionCount = getSectionCount(persona)
  if (weekNum === null || weekNum < 0 || weekNum >= sectionCount) {
    return {
      name: ROUTE_NAMES.programWeek,
      params: { persona, weekNum: String(resolveDefaultWeek(persona)) },
    }
  }

  return true
})
