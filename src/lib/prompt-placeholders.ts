export type PromptPlaceholderValues = Record<string, string>

interface RepeatablePromptPlaceholder {
  readonly key: string
  readonly label: string
}

const REPEATABLE_PROMPT_PLACEHOLDER_LABELS = [
  'your job title',
  'your QA role',
  'where you work',
  'language and framework',
  'repo name',
  'product area',
  'feature',
  'product or flow',
  'page or flow',
  'type of product',
  'target user',
  'main task on the screen',
  'test command',
  'lint or typecheck command',
  'sensitive data boundaries',
  'sensitive files or areas',
] as const

export const REPEATABLE_PROMPT_PLACEHOLDERS: readonly RepeatablePromptPlaceholder[] =
  REPEATABLE_PROMPT_PLACEHOLDER_LABELS.map((label) => ({
    key: normalizePromptPlaceholderKey(label),
    label,
  }))

export function normalizePromptPlaceholderKey(value: string): string {
  return value.trim().toLowerCase().replace(/\s+/g, ' ')
}

export function normalizePromptPlaceholderValue(value: string): string {
  return value.replace(/\r\n?/g, '\n')
}
