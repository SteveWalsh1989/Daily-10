import { CLAUDE_MODELS as CONTENT_VARIABLES } from '@/content/claude-models'

type ContentVariableName = keyof typeof CONTENT_VARIABLES

const CONTENT_VARIABLE_RE = /\{\{([A-Z0-9_]+)\}\}/g

function isContentVariableName(value: string): value is ContentVariableName {
  return value in CONTENT_VARIABLES
}

export function applyContentVariables(source: string): string {
  return source.replace(CONTENT_VARIABLE_RE, (match, rawName: string) =>
    isContentVariableName(rawName) ? CONTENT_VARIABLES[rawName] : match,
  )
}
