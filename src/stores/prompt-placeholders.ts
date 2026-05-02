import { useStorage } from '@vueuse/core'
import { defineStore } from 'pinia'
import { computed } from 'vue'

import { STORAGE_KEYS } from '@/constants'
import {
  normalizePromptPlaceholderKey,
  normalizePromptPlaceholderValue,
  type PromptPlaceholderValues,
} from '@/lib/prompt-placeholders'

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function mergePlaceholderValues(stored: unknown): PromptPlaceholderValues {
  if (!isRecord(stored)) return {}

  const result: PromptPlaceholderValues = {}
  for (const [rawKey, rawValue] of Object.entries(stored)) {
    if (typeof rawValue !== 'string') continue
    const key = normalizePromptPlaceholderKey(rawKey)
    const value = normalizePromptPlaceholderValue(rawValue)
    if (key.length > 0 && value.trim().length > 0) {
      result[key] = value
    }
  }
  return result
}

export const usePromptPlaceholderStore = defineStore('promptPlaceholders', () => {
  const stored = useStorage<PromptPlaceholderValues>(
    STORAGE_KEYS.promptPlaceholders,
    {},
    undefined,
    {
      mergeDefaults: (existing) => mergePlaceholderValues(existing),
    },
  )

  function getValue(key: string): string {
    return stored.value[normalizePromptPlaceholderKey(key)] ?? ''
  }

  function setValue(key: string, value: string): void {
    const normalizedKey = normalizePromptPlaceholderKey(key)
    if (normalizedKey.length === 0) {
      throw new Error('Prompt placeholder key cannot be empty.')
    }

    const normalizedValue = normalizePromptPlaceholderValue(value)
    if (normalizedValue.trim().length === 0) {
      clearValue(normalizedKey)
      return
    }

    stored.value = { ...stored.value, [normalizedKey]: normalizedValue }
  }

  function clearValue(key: string): void {
    const normalizedKey = normalizePromptPlaceholderKey(key)
    if (normalizedKey.length === 0) {
      throw new Error('Prompt placeholder key cannot be empty.')
    }

    if (!(normalizedKey in stored.value)) return
    const next = { ...stored.value }
    delete next[normalizedKey]
    stored.value = next
  }

  const snapshot = computed(() => stored.value)

  return {
    snapshot,
    getValue,
    setValue,
    clearValue,
  }
})
