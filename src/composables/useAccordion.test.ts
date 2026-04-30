import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'

import { dayAccordionValue, useDayAccordion } from '@/composables/useAccordion'

beforeEach(() => {
  setActivePinia(createPinia())
})

/**
 * Mounts a probe component that calls the composable, returning the
 * router (so tests can read/assert hash) and the composable's result.
 */
async function mountWithDays(
  initialPath: string,
  days: readonly number[],
): Promise<{
  router: Router
  result: ReturnType<typeof useDayAccordion>
}> {
  const daysRef = ref(days)
  let captured!: ReturnType<typeof useDayAccordion>

  const Probe = defineComponent({
    setup() {
      captured = useDayAccordion(daysRef)
      return () => h('div')
    },
  })

  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      {
        path: '/:persona',
        component: Probe,
      },
    ],
  })

  await router.push(initialPath)
  await router.isReady()

  mount(defineComponent({ template: '<router-view />' }), {
    global: { plugins: [router] },
  })
  // Allow setup + the immediate watch to fire.
  await nextTick()

  return { router, result: captured }
}

describe('dayAccordionValue', () => {
  it('formats day numbers consistently', () => {
    expect(dayAccordionValue(0)).toBe('day-0')
    expect(dayAccordionValue(15)).toBe('day-15')
  })
})

describe('useDayAccordion', () => {
  it('opens the first available day when no hash is present', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer', [3, 4, 5])
    expect(open.value).toBe('day-3')
  })

  it('opens the day matching the URL hash if it is in the available list', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer#day-5', [3, 4, 5])
    expect(open.value).toBe('day-5')
  })

  it('falls back to the first day when the hash points elsewhere', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer#day-99', [1, 2, 3])
    expect(open.value).toBe('day-1')
  })

  it('keeps the accordion collapsed when no days are available', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer', [])
    expect(open.value).toBe('')
  })

  it('updates the URL hash when setOpen is called', async () => {
    const {
      router,
      result: { setOpen },
    } = await mountWithDays('/developer', [1, 2, 3])
    setOpen('day-2')
    await router.isReady()
    // Allow the async router.replace to flush.
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(router.currentRoute.value.hash).toBe('#day-2')
  })

  it('clears the URL hash when collapsing', async () => {
    const {
      router,
      result: { setOpen },
    } = await mountWithDays('/developer#day-1', [1, 2, 3])
    setOpen('')
    await router.isReady()
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(router.currentRoute.value.hash).toBe('')
  })
})
