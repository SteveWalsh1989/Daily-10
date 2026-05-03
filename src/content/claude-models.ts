const CLAUDE_MODEL_FAMILIES = {
  fast: 'Haiku',
  balanced: 'Sonnet',
  strongest: 'Opus',
} as const

export const CLAUDE_MODEL_FAMILY_EXAMPLES =
  `${CLAUDE_MODEL_FAMILIES.fast}, ${CLAUDE_MODEL_FAMILIES.balanced}, and — depending on plan — ${CLAUDE_MODEL_FAMILIES.strongest}` as const

export const CLAUDE_MODEL_COMPARISON_EXAMPLES =
  `${CLAUDE_MODEL_FAMILIES.balanced} vs ${CLAUDE_MODEL_FAMILIES.strongest} or ${CLAUDE_MODEL_FAMILIES.fast} vs ${CLAUDE_MODEL_FAMILIES.balanced}` as const
