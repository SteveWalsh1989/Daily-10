import { mount, type VueWrapper } from '@vue/test-utils'
import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import ProgramDayContent from '@/components/program/ProgramDayContent.vue'
import { usePromptLibraryStore } from '@/stores/prompt-library'
import { usePromptPlaceholderStore } from '@/stores/prompt-placeholders'

let currentWrapper: VueWrapper | null = null

function mountDayContent(
  source: string,
  props: Partial<InstanceType<typeof ProgramDayContent>['$props']> = {},
): VueWrapper {
  const pinia = createPinia()
  setActivePinia(pinia)
  const wrapper = mount(ProgramDayContent, {
    attachTo: document.body,
    global: {
      plugins: [pinia],
    },
    props: {
      source,
      ...props,
    },
  })
  currentWrapper = wrapper

  return wrapper
}

describe('ProgramDayContent placeholders', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  afterEach(() => {
    currentWrapper?.unmount()
    currentWrapper = null
    document.body.innerHTML = ''
    vi.unstubAllGlobals()
  })

  it('edits a placeholder and shows the original label when reopened', async () => {
    const wrapper = mountDayContent(
      ['::: prompt Paste this prompt and hit Enter', 'Build [feature] for [feature].', ':::'].join(
        '\n',
      ),
    )

    await nextTick()
    const firstPlaceholder = wrapper.find('button.placeholder')
    expect(firstPlaceholder.text()).toBe('[feature]')

    await firstPlaceholder.trigger('click')
    expect(wrapper.text()).toContain('Placeholder: [feature]')

    await wrapper.find('input').setValue('checkout redesign')
    await wrapper.find('form').trigger('submit')
    await nextTick()

    const labels = wrapper.findAll('button.placeholder').map((button) => button.text())
    expect(labels).toEqual(['checkout redesign', 'checkout redesign'])

    await wrapper.find('button.placeholder').trigger('click')
    expect(wrapper.text()).toContain('Placeholder: [feature]')
    expect((wrapper.find('input').element as HTMLInputElement).value).toBe('checkout redesign')
  })

  it('saves the placeholder when Enter is pressed in the text field', async () => {
    const wrapper = mountDayContent(
      ['::: prompt Paste this prompt and hit Enter', 'Build [feature].', ':::'].join('\n'),
    )

    await nextTick()
    await wrapper.find('button.placeholder').trigger('click')
    await wrapper.find('input').setValue('checkout redesign')
    await wrapper.find('input').trigger('keydown.enter')
    await nextTick()

    expect(wrapper.find('button.placeholder').text()).toBe('checkout redesign')
  })

  it('copies saved values and keeps empty placeholders as bracketed text', async () => {
    const wrapper = mountDayContent(
      ['::: prompt Paste this prompt and hit Enter', 'Build [feature] for [team].', ':::'].join(
        '\n',
      ),
    )
    const placeholders = usePromptPlaceholderStore()
    placeholders.setValue('feature', 'checkout redesign')
    await nextTick()

    const writeText = vi.fn<() => Promise<void>>().mockResolvedValue()
    vi.stubGlobal('navigator', {
      clipboard: {
        writeText,
      },
    })

    await wrapper.find('button.block-copy').trigger('click')

    expect(writeText).toHaveBeenCalledWith('Build checkout redesign for [team].')
  })

  it('saves rendered prompt text to the local prompt library', async () => {
    const wrapper = mountDayContent(
      ['::: prompt Paste this prompt and hit Enter', 'Build [feature].', ':::'].join('\n'),
      {
        personaId: 'developer',
        day: 3,
        lessonTitle: 'Define good before asking for code',
      },
    )
    const placeholders = usePromptPlaceholderStore()
    const promptLibrary = usePromptLibraryStore()
    placeholders.setValue('feature', 'checkout redesign')
    await nextTick()

    await wrapper.find('button.block-save').trigger('click')

    expect(promptLibrary.savedPrompts).toHaveLength(1)
    expect(promptLibrary.savedPrompts[0]).toMatchObject({
      personaId: 'developer',
      day: 3,
      lessonTitle: 'Define good before asking for code',
      blockLabel: 'Paste this prompt and hit Enter',
      text: 'Build checkout redesign.',
    })
  })
})
