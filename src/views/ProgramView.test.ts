import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { TooltipProvider } from 'reka-ui'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { defineComponent } from 'vue'

import { router } from '@/router'

let wrapper: VueWrapper | undefined

async function openProgram(path: string): Promise<VueWrapper> {
  const pinia = createPinia()
  setActivePinia(pinia)
  await router.push(path)
  wrapper = mount(
    defineComponent({
      components: { TooltipProvider },
      template: '<TooltipProvider><RouterView /></TooltipProvider>',
    }),
    {
      attachTo: document.body,
      global: { plugins: [pinia, router] },
    },
  )
  await flushPromises()
  return wrapper
}

beforeEach(() => localStorage.clear())

afterEach(() => {
  wrapper?.unmount()
})

describe('ProgramView learner navigation', () => {
  it('keeps focus and the lesson link when clearing a search', async () => {
    const page = await openProgram('/developer/week/3#day-18')
    const search = page.get<HTMLInputElement>('input[type="search"]')
    expect(page.get('#day-18 button[aria-expanded="true"]').text()).toContain(
      'Write the failing test first',
    )

    await search.setValue('CLAUDE.md')
    expect(page.get('[role="status"]').text()).toBe('1 lesson found')
    const clear = page.get<HTMLButtonElement>('[aria-label="Clear search"]')
    clear.element.focus()
    await clear.trigger('click')

    expect(document.activeElement).toBe(search.element)
    expect(search.element.value).toBe('')
    expect(router.currentRoute.value.hash).toBe('#day-18')
  })

  it('links to Week 1 after the learner completes setup', async () => {
    const page = await openProgram('/developer/week/0')
    const complete = page
      .findAll('button')
      .find((button) => button.text() === 'Mark setup as complete')
    await complete?.trigger('click')

    const next = page.get('a[href="/developer/week/1#day-1"]')
    expect(next.text()).toBe('Next lesson')
  })
})
