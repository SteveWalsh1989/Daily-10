import { mount } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick, ref } from 'vue'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'

import { dayAccordionValue, useDayAccordion } from '@/composables/useAccordion'

beforeEach(() => {
  setActivePinia(createPinia())
})

// Mounts a probe component, returns router (for hash assertions) + composable result.
async function mountWithDays(
  initialPath: string,
  days: readonly number[],
  options?: { defaultOpen?: boolean; syncHash?: boolean; isCompleted?: (day: number) => boolean },
): Promise<{
  router: Router
  result: ReturnType<typeof useDayAccordion>
}> {
  const daysRef = ref(days)
  let captured!: ReturnType<typeof useDayAccordion>

  const Probe = defineComponent({
    setup() {
      captured = useDayAccordion(daysRef, options)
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

  it('can keep available days collapsed by default', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer', [1, 2, 3], { defaultOpen: false })
    expect(open.value).toBe('')
  })

  it('lets filtered lessons open without replacing the underlying lesson link', async () => {
    const { router, result } = await mountWithDays('/developer#day-5', [1, 2, 3], {
      defaultOpen: false,
      syncHash: false,
    })
    result.setOpen('day-2')
    await new Promise((resolve) => setTimeout(resolve, 0))

    expect(result.open.value).toBe('day-2')
    expect(router.currentRoute.value.hash).toBe('#day-5')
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

  it('stays closed after the user collapses — does not auto-reopen the first day', async () => {
    const {
      router,
      result: { open, setOpen },
    } = await mountWithDays('/developer#day-2', [1, 2, 3])
    expect(open.value).toBe('day-2')
    setOpen('')
    await router.isReady()
    await new Promise((resolve) => setTimeout(resolve, 0))
    expect(open.value).toBe('')
  })

  it('opens the next uncompleted day when isCompleted is provided', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer', [0, 1, 2, 3], {
      isCompleted: (day) => day < 2,
    })
    expect(open.value).toBe('day-2')
  })

  it('opens the first gap when progress is non-contiguous (1,2,3,6,12 example)', async () => {
    // User has completed days 1,2,3,6,12 across the whole program.
    // Active week is week 1 (days 1–7). The first day NOT completed in the
    // active week is day 4 — the gap right after the contiguous run of 1,2,3.
    const completedAcrossProgram = new Set([1, 2, 3, 6, 12])
    const {
      result: { open },
    } = await mountWithDays('/developer', [1, 2, 3, 4, 5, 6, 7], {
      isCompleted: (day) => completedAcrossProgram.has(day),
    })
    expect(open.value).toBe('day-4')
  })

  it('opens the first day when every day is complete', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer', [1, 2, 3], {
      isCompleted: () => true,
    })
    expect(open.value).toBe('day-1')
  })

  it('honours the URL hash even when an earlier day is uncompleted', async () => {
    const {
      result: { open },
    } = await mountWithDays('/developer#day-3', [1, 2, 3], {
      isCompleted: () => false,
    })
    expect(open.value).toBe('day-3')
  })

  it('strips a stale hash that points to a day not in the available list', async () => {
    const {
      router,
      result: { open },
    } = await mountWithDays('/developer#day-99', [1, 2, 3])

    // Allow the async router.replace inside the watcher to flush.
    await new Promise((resolve) => setTimeout(resolve, 0))

    expect(router.currentRoute.value.hash).toBe('')
    // Falls back to the first available day.
    expect(open.value).toBe('day-1')
  })

  it('leaves a valid hash untouched', async () => {
    const {
      router,
      result: { open },
    } = await mountWithDays('/developer#day-2', [1, 2, 3])
    await new Promise((resolve) => setTimeout(resolve, 0))

    expect(router.currentRoute.value.hash).toBe('#day-2')
    expect(open.value).toBe('day-2')
  })
})
