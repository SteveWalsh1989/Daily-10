import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { STORAGE_KEYS } from '@/constants'
import { REPEATABLE_PROMPT_PLACEHOLDERS } from '@/lib/prompt-placeholders'
import { usePromptPlaceholderStore } from '@/stores/prompt-placeholders'

describe('usePromptPlaceholderStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts empty', () => {
    const placeholders = usePromptPlaceholderStore()
    expect(placeholders.snapshot).toEqual({})
    expect(placeholders.getValue('your job title')).toBe('')
  })

  it('saves, reads, and clears values by normalized key', () => {
    const placeholders = usePromptPlaceholderStore()
    placeholders.setValue('  Your   Job Title  ', 'Senior PM')

    expect(placeholders.getValue('your job title')).toBe('Senior PM')
    expect(placeholders.getValue('YOUR   JOB   TITLE')).toBe('Senior PM')

    placeholders.clearValue('your job title')
    expect(placeholders.getValue('your job title')).toBe('')
  })

  it('shares the same key globally', () => {
    const placeholders = usePromptPlaceholderStore()
    placeholders.setValue('feature', 'checkout redesign')

    expect(placeholders.getValue('feature')).toBe('checkout redesign')
    expect(placeholders.getValue(' Feature ')).toBe('checkout redesign')
  })

  it('normalizes line endings and clears whitespace-only values', () => {
    const placeholders = usePromptPlaceholderStore()
    placeholders.setValue('paste notes', 'line 1\r\nline 2')
    expect(placeholders.getValue('paste notes')).toBe('line 1\nline 2')

    placeholders.setValue('paste notes', '   \n  ')
    expect(placeholders.getValue('paste notes')).toBe('')
  })

  it('ignores invalid stored values', () => {
    localStorage.setItem(
      STORAGE_KEYS.promptPlaceholders,
      JSON.stringify({
        feature: 'checkout',
        empty: '',
        count: 1,
        nested: { value: 'bad' },
      }),
    )

    const placeholders = usePromptPlaceholderStore()
    expect(placeholders.snapshot).toEqual({ feature: 'checkout' })
  })

  it('persists to the documented storage key', async () => {
    const placeholders = usePromptPlaceholderStore()
    placeholders.setValue('feature', 'checkout redesign')
    await nextTick()

    const raw = localStorage.getItem(STORAGE_KEYS.promptPlaceholders)
    expect(raw).not.toBeNull()
    expect(raw).toContain('"feature"')
    expect(raw).toContain('checkout redesign')
  })

  it('keeps the central settings list limited to repeatable placeholders', () => {
    expect(
      REPEATABLE_PROMPT_PLACEHOLDERS.some((placeholder) => placeholder.label === 'feature'),
    ).toBe(true)
    expect(
      REPEATABLE_PROMPT_PLACEHOLDERS.some((placeholder) => placeholder.label.startsWith('paste ')),
    ).toBe(false)
  })
})
