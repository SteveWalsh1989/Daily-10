import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { defineComponent, h, nextTick } from 'vue'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'

import ProgramSettingsPopover from '@/components/program/ProgramSettingsPopover.vue'
import { REPEATABLE_PROMPT_PLACEHOLDERS } from '@/lib/prompt-placeholders'
import { usePromptPlaceholderStore } from '@/stores/promptPlaceholders'
import { useThemeStore } from '@/stores/theme'

let currentWrapper: VueWrapper | null = null

/**
 * The popover renders `AppShellThemeToggle` inside its body, which uses
 * `UiTooltip` and therefore requires `TooltipProvider` context. Stubbing
 * UiTooltip out at test boundary is simpler than wrapping the mount in
 * a real provider.
 */
const UiTooltipStub = defineComponent({
  name: 'UiTooltip',
  setup(_, { slots }) {
    return () => h('span', {}, slots.default ? slots.default() : [])
  },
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

/**
 * Reka-ui's `DialogPortal` teleports content into `document.body`, so
 * after the trigger fires we have to query the body — not the wrapper —
 * for everything inside the dialog.
 */
async function openDialog(wrapper: VueWrapper): Promise<void> {
  await wrapper.find('button').trigger('click')
  await nextTick()
}

function dialogContent(): HTMLElement {
  const content = document.querySelector<HTMLElement>('[role="dialog"]')
  if (!content) throw new Error('Dialog content not found in document.')
  return content
}

function dialogText(): string {
  return dialogContent().textContent ?? ''
}

function findRowByLabel(label: string): HTMLLabelElement {
  const labels = dialogContent().querySelectorAll<HTMLLabelElement>('label')
  for (const candidate of labels) {
    if ((candidate.textContent ?? '').includes(label)) return candidate
  }
  throw new Error(`Could not find repeatable placeholder row for ${label}.`)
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

    await openDialog(wrapper)
    expect(dialogText()).toContain('Prompt placeholders')
    expect(dialogText()).toContain('Save repeated details once')

    const jobTitleRow = findRowByLabel('[your job title]')
    const input = jobTitleRow.querySelector<HTMLInputElement>('input')
    if (!input) throw new Error('Input not found in row.')

    input.value = 'Senior frontend developer'
    input.dispatchEvent(new Event('input', { bubbles: true }))
    await nextTick()
    expect(placeholders.getValue('your job title')).toBe('Senior frontend developer')

    const clearButton = jobTitleRow.querySelector<HTMLButtonElement>('button[aria-label^="Clear"]')
    if (!clearButton) throw new Error('Clear button not found.')
    clearButton.click()
    await nextTick()
    expect(placeholders.getValue('your job title')).toBe('')
  })

  it('emits view-mode changes from inside settings', async () => {
    const wrapper = mountSettings()
    await openDialog(wrapper)

    const buttons = Array.from(dialogContent().querySelectorAll<HTMLButtonElement>('button'))
    const categoryButton = buttons.find((button) => button.textContent?.trim() === 'Category')
    if (!categoryButton) throw new Error('Could not find Category view-mode button.')

    categoryButton.click()
    await nextTick()

    expect(wrapper.emitted('update:modelValue')).toEqual([['area']])
  })

  it('changes theme from inside settings', async () => {
    const wrapper = mountSettings()
    const theme = useThemeStore()
    await openDialog(wrapper)

    const darkButton = dialogContent().querySelector<HTMLButtonElement>('button[aria-label="Dark"]')
    if (!darkButton) throw new Error('Dark theme button not found.')

    darkButton.click()
    await nextTick()

    expect(theme.preference).toBe('dark')
  })

  it('only lists curated repeatable placeholders', async () => {
    const wrapper = mountSettings()
    await openDialog(wrapper)

    expect(
      REPEATABLE_PROMPT_PLACEHOLDERS.some((placeholder) => placeholder.label === 'feature'),
    ).toBe(true)
    expect(dialogText()).toContain('[feature]')
    expect(dialogText()).not.toContain('[paste notes]')
  })

  it('renders the dialog with role="dialog" once opened', async () => {
    const wrapper = mountSettings()
    expect(document.querySelector('[role="dialog"]')).toBeNull()

    await openDialog(wrapper)
    expect(document.querySelector('[role="dialog"]')).not.toBeNull()
  })
})
