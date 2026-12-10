import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'
import { createMemoryHistory, createRouter } from 'vue-router'

import ProgramDayAccordion from '@/components/program/ProgramDayAccordion.vue'
import { getPersona } from '@/content/personas'

// Mock the content loader so we can drive the success / null / error
// branches without needing real day files.
vi.mock('@/lib/content', () => ({
  loadDay: vi.fn(),
}))

// eslint-disable-next-line import/first -- import after vi.mock so the mock takes effect
import { loadDay } from '@/lib/content'

const loadDayMock = vi.mocked(loadDay)

let currentWrapper: VueWrapper | null = null

function mountAccordion(): VueWrapper {
  const pinia = createPinia()
  setActivePinia(pinia)
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [{ path: '/', component: { template: '<div />' } }],
  })

  const wrapper = mount(ProgramDayAccordion, {
    attachTo: document.body,
    global: {
      plugins: [pinia, router],
    },
    props: {
      persona: getPersona('developer'),
      days: [
        {
          day: 1,
          source: 'day-1',
          title: 'Day 1',
          estimatedMinutes: 5,
          focus: 'Foundations',
          reviewedAt: '2026-05-03',
        },
      ],
    },
  })
  currentWrapper = wrapper
  return wrapper
}

describe('ProgramDayAccordion error handling', () => {
  beforeEach(() => {
    localStorage.clear()
    loadDayMock.mockReset()
    // Silence the deliberate console.error from the catch branch.
    vi.spyOn(console, 'error').mockImplementation(() => {})
  })

  afterEach(() => {
    currentWrapper?.unmount()
    currentWrapper = null
    document.body.innerHTML = ''
    vi.restoreAllMocks()
  })

  it('renders an error panel when loadDay rejects', async () => {
    loadDayMock.mockRejectedValueOnce(
      new Error("Invalid focus 'Refactoring' on day 1 of 'developer'."),
    )

    const wrapper = mountAccordion()
    await flushPromises()
    await nextTick()

    const alert = wrapper.find('[role="alert"]')
    expect(alert.exists()).toBe(true)
    expect(alert.text()).toContain("Couldn't load this day")
    expect(alert.text()).toContain('Invalid focus')
  })

  it("doesn't render the 'Coming soon' panel when loadDay rejects", async () => {
    loadDayMock.mockRejectedValueOnce(new Error('boom'))

    const wrapper = mountAccordion()
    await flushPromises()
    await nextTick()

    expect(wrapper.text()).not.toContain('Coming soon')
  })

  it('renders body content on the success path', async () => {
    loadDayMock.mockResolvedValueOnce({
      day: 1,
      source: 'day-1',
      title: 'Day 1',
      estimatedMinutes: 5,
      focus: 'Foundations',
      reviewedAt: '2026-05-03',
      bodyHtml: '<p>Hello</p>',
    })

    const wrapper = mountAccordion()
    await flushPromises()
    await nextTick()

    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.html()).toContain('<p>Hello</p>')
    expect(wrapper.get('#day-1').get('button[aria-expanded="true"]').text()).toContain('Day 1')
  })

  it("renders the 'Coming soon' panel when loadDay returns null", async () => {
    loadDayMock.mockResolvedValueOnce(null)

    const wrapper = mountAccordion()
    await flushPromises()
    await nextTick()

    expect(wrapper.find('[role="alert"]').exists()).toBe(false)
    expect(wrapper.text()).toContain('Coming soon')
  })
})
