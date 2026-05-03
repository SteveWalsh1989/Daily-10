import { createPinia, setActivePinia } from 'pinia'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { nextTick } from 'vue'

import { STORAGE_KEYS } from '@/constants'
import { usePromptLibraryStore } from '@/stores/prompt-library'

describe('usePromptLibraryStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
    vi.stubGlobal('crypto', {
      randomUUID: () => 'prompt-id',
    })
  })

  afterEach(() => {
    vi.unstubAllGlobals()
  })

  it('saves prompts newest first', () => {
    const library = usePromptLibraryStore()

    library.savePrompt({
      personaId: 'developer',
      day: 1,
      lessonTitle: 'Choose the right model',
      blockLabel: 'Paste this prompt',
      text: 'First prompt',
    })
    library.savePrompt({
      personaId: 'developer',
      day: 2,
      lessonTitle: 'Choose the right surface',
      blockLabel: 'Paste this prompt',
      text: 'Second prompt',
    })

    expect(library.savedPrompts).toHaveLength(2)
    expect(library.savedPrompts[0]?.text).toBe('Second prompt')
    expect(library.savedPrompts[1]?.text).toBe('First prompt')
  })

  it('rejects empty saved prompt text', () => {
    const library = usePromptLibraryStore()

    expect(() =>
      library.savePrompt({
        personaId: 'developer',
        day: 1,
        lessonTitle: 'Choose the right model',
        blockLabel: 'Paste this prompt',
        text: '   ',
      }),
    ).toThrow(/empty/)
  })

  it('deletes prompts by id', () => {
    const library = usePromptLibraryStore()
    const saved = library.savePrompt({
      personaId: 'developer',
      day: 1,
      lessonTitle: 'Choose the right model',
      blockLabel: 'Paste this prompt',
      text: 'Prompt text',
    })

    library.deletePrompt(saved.id)
    expect(library.savedPrompts).toEqual([])
  })

  it('persists to the documented storage key', async () => {
    const library = usePromptLibraryStore()
    library.savePrompt({
      personaId: 'developer',
      day: 1,
      lessonTitle: 'Choose the right model',
      blockLabel: 'Paste this prompt',
      text: 'Prompt text',
    })
    await nextTick()

    const raw = localStorage.getItem(STORAGE_KEYS.promptLibrary)
    expect(raw).not.toBeNull()
    expect(raw).toContain('Prompt text')
  })
})
