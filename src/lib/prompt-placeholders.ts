export type PromptPlaceholderValues = Record<string, string>

export function normalizePromptPlaceholderKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function normalizePromptPlaceholderValue(value: string): string {
  return value.replace(/\r\n?/g, '\n')
}
