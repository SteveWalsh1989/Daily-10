import { flushPromises, mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { defineComponent, h, nextTick } from 'vue'
import { createMemoryHistory, createRouter, type Router } from 'vue-router'

import SettingsView from '@/views/SettingsView.vue'
import { usePromptLibraryStore } from '@/stores/prompt-library'
import { usePromptPlaceholderStore } from '@/stores/prompt-placeholders'
import { useThemeStore } from '@/stores/theme'
import { useViewModeStore } from '@/stores/view-mode'

const BlankView = defineComponent({
  name: 'BlankView',
  template: '<div />',
})

const UiTooltipStub = defineComponent({
  name: 'UiTooltip',
  setup(_, { slots }) {
    return () => h('span', {}, slots.default ? slots.default() : [])
  },
})

let currentWrapper: VueWrapper | null = null

async function mountSettings(path: string): Promise<{ wrapper: VueWrapper; router: Router }> {
  const pinia = createPinia()
  setActivePinia(pinia)

  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: '/', name: 'home', component: BlankView },
      { path: '/settings', name: 'settings', component: SettingsView },
      { path: '/qa/week/2', name: 'program-week', component: BlankView },
    ],
  })

  await router.push(path)
  await router.isReady()

  const wrapper = mount(SettingsView, {
    attachTo: document.body,
    global: {
      plugins: [pinia, router],
      stubs: {
        UiTooltip: UiTooltipStub,
      },
    },
  })
  currentWrapper = wrapper
  await flushPromises()

  return { wrapper, router }
}

function buttonByText(wrapper: VueWrapper, label: string): HTMLElement {
  const buttons = wrapper.findAll('button')
  const button = buttons.find((candidate) => candidate.text().includes(label))
  if (!button) throw new Error(`Could not find button containing ${label}.`)
  return button.element
}

describe('SettingsView', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    currentWrapper?.unmount()
    currentWrapper = null
    document.body.innerHTML = ''
  })

  it('opens prompts filtered to the active persona from the route query', async () => {
    const { wrapper } = await mountSettings('/settings?section=prompts&persona=qa')
    const promptLibrary = usePromptLibraryStore()

    promptLibrary.savePrompt({
      personaId: 'developer',
      day: 1,
      lessonTitle: 'Developer prompt',
      blockLabel: 'Paste this',
      text: 'Developer-only saved prompt',
    })
    promptLibrary.savePrompt({
      personaId: 'qa',
      day: 4,
      lessonTitle: 'QA prompt',
      blockLabel: 'Follow up',
      text: 'QA-only saved prompt',
    })
    await nextTick()

    expect(wrapper.text()).toContain('Active track: QA')
    expect(wrapper.text()).toContain('QA-only saved prompt')
    expect(wrapper.text()).not.toContain('Developer-only saved prompt')

    buttonByText(wrapper, 'All tracks').click()
    await nextTick()

    expect(wrapper.text()).toContain('Developer-only saved prompt')
  })

  it('edits curated prompt placeholders from the prompts section', async () => {
    const { wrapper } = await mountSettings('/settings?section=prompts')
    const placeholders = usePromptPlaceholderStore()

    const input = wrapper.find<HTMLInputElement>(
      'input[aria-label="Replacement text for [your job title]"]',
    )
    expect(input.exists()).toBe(true)

    await input.setValue('Senior frontend developer')
    expect(placeholders.getValue('your job title')).toBe('Senior frontend developer')

    buttonByText(wrapper, 'x').click()
    await nextTick()
    expect(placeholders.getValue('your job title')).toBe('')
  })

  it('changes theme and program view mode from their sections', async () => {
    const { wrapper } = await mountSettings('/settings')
    const theme = useThemeStore()
    const viewMode = useViewModeStore()

    await wrapper.find('button[aria-label="Dark"]').trigger('click')
    expect(theme.preference).toBe('dark')

    buttonByText(wrapper, 'Program').click()
    await nextTick()
    buttonByText(wrapper, 'Category').click()
    await nextTick()

    expect(viewMode.mode).toBe('area')
  })

  it('returns to the provided safe path from the back button', async () => {
    const { wrapper, router } = await mountSettings('/settings?returnTo=/qa/week/2')

    buttonByText(wrapper, 'Back').click()
    await flushPromises()

    expect(router.currentRoute.value.fullPath).toBe('/qa/week/2')
  })
})
