import { mount, type DOMWrapper, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { defineComponent } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import ProgramSettingsPopover from '@/components/program/ProgramSettingsPopover.vue'
import { REPEATABLE_PROMPT_PLACEHOLDERS } from '@/lib/prompt-placeholders'
import { usePromptPlaceholderStore } from '@/stores/promptPlaceholders'
import { useThemeStore } from '@/stores/theme'

let currentWrapper: VueWrapper | null = null

const UiTooltipStub = defineComponent({
  name: 'UiTooltip',
  template: '<span><slot /></span>',
})

function mountSettings(): VueWrapper {
  const pinia = createPinia()
  setActivePinia(pinia)
  const wrapper = mount(ProgramSettingsPopover, {
    attachTo: document.body,
    global: {
      plugins: [pinia],
      stubs: {
        UiTooltip: UiTooltipStub,
      },
    },
    props: {
      modelValue: 'week',
    },
  })
  currentWrapper = wrapper

  return wrapper
}

function repeatableRow(wrapper: VueWrapper, label: string): DOMWrapper<HTMLLabelElement> {
  const row = wrapper.findAll('label').find((candidate) => candidate.text().includes(label))
  if (!row) throw new Error(`Could not find repeatable placeholder row for ${label}.`)
  return row
}

describe('ProgramSettingsPopover', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    currentWrapper?.unmount()
    currentWrapper = null
    document.body.innerHTML = ''
  })

  it('edits and clears curated repeatable placeholders', async () => {
    const wrapper = mountSettings()
    const placeholders = usePromptPlaceholderStore()

    await wrapper.find('button').trigger('click')
    expect(wrapper.text()).toContain('Prompt placeholders')
    expect(wrapper.text()).toContain('Save repeated details once')

    const jobTitleRow = repeatableRow(wrapper, '[your job title]')
    await jobTitleRow.find('input').setValue('Senior frontend developer')
    expect(placeholders.getValue('your job title')).toBe('Senior frontend developer')

    await jobTitleRow.find('button').trigger('click')
    expect(placeholders.getValue('your job title')).toBe('')
  })

  it('emits view-mode changes from inside settings', async () => {
    const wrapper = mountSettings()

    await wrapper.find('button').trigger('click')
    const categoryButton = wrapper.findAll('button').find((button) => button.text() === 'Category')
    if (!categoryButton) throw new Error('Could not find Category view-mode button.')

    await categoryButton.trigger('click')

    expect(wrapper.emitted('update:modelValue')).toEqual([['area']])
  })

  it('changes theme from inside settings', async () => {
    const wrapper = mountSettings()
    const theme = useThemeStore()

    await wrapper.find('button').trigger('click')
    await wrapper.find('button[aria-label="Dark"]').trigger('click')

    expect(theme.preference).toBe('dark')
  })

  it('only lists curated repeatable placeholders', async () => {
    const wrapper = mountSettings()

    await wrapper.find('button').trigger('click')

    expect(
      REPEATABLE_PROMPT_PLACEHOLDERS.some((placeholder) => placeholder.label === 'feature'),
    ).toBe(true)
    expect(wrapper.text()).toContain('[feature]')
    expect(wrapper.text()).not.toContain('[paste notes]')
  })
})
