import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed } from 'vue'

import type { PersonaId } from '@/content/personas'
import { STORAGE_KEYS } from '@/constants'

interface SavedPrompt {
  readonly id: string
  readonly personaId: PersonaId
  readonly day: number
  readonly lessonTitle: string
  readonly blockLabel: string
  readonly text: string
  readonly savedAt: string
}

interface SavePromptInput {
  readonly personaId: PersonaId
  readonly day: number
  readonly lessonTitle: string
  readonly blockLabel: string
  readonly text: string
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isSavedPrompt(value: unknown): value is SavedPrompt {
  if (!isRecord(value)) return false
  return (
    typeof value['id'] === 'string' &&
    typeof value['personaId'] === 'string' &&
    typeof value['day'] === 'number' &&
    Number.isInteger(value['day']) &&
    value['day'] >= 0 &&
    typeof value['lessonTitle'] === 'string' &&
    typeof value['blockLabel'] === 'string' &&
    typeof value['text'] === 'string' &&
    typeof value['savedAt'] === 'string'
  )
}

function mergeSavedPrompts(stored: unknown): readonly SavedPrompt[] {
  if (!Array.isArray(stored)) return []
  return stored.filter(isSavedPrompt).filter((prompt) => prompt.text.trim().length > 0)
}

function createPromptId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }
  return `prompt-${Date.now()}-${Math.random().toString(36).slice(2)}`
}

export const usePromptLibraryStore = defineStore('promptLibrary', () => {
  const stored = useStorage<readonly SavedPrompt[]>(STORAGE_KEYS.promptLibrary, [], undefined, {
    mergeDefaults: (existing) => mergeSavedPrompts(existing),
  })

  function savePrompt(input: SavePromptInput): SavedPrompt {
    const text = input.text.trim()
    if (text.length === 0) {
      throw new Error('Saved prompt text cannot be empty.')
    }

    const prompt = {
      id: createPromptId(),
      personaId: input.personaId,
      day: input.day,
      lessonTitle: input.lessonTitle,
      blockLabel: input.blockLabel,
      text,
      savedAt: new Date().toISOString(),
    } satisfies SavedPrompt

    stored.value = [prompt, ...stored.value]
    return prompt
  }

  function deletePrompt(id: string): void {
    stored.value = stored.value.filter((prompt) => prompt.id !== id)
  }

  function clearAll(): void {
    stored.value = []
  }

  const savedPrompts = computed(() => stored.value)
  const count = computed(() => stored.value.length)

  return {
    savedPrompts,
    count,
    savePrompt,
    deletePrompt,
    clearAll,
  }
})
