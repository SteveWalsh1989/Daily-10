// Versions and availability reviewed in docs/model-and-visual-audit.md.
const haiku = 'Haiku 5.5'
const sonnet = 'Sonnet 5.5'
const opus = 'Opus 5.5'

export const CLAUDE_MODELS = {
  CLAUDE_MODEL_FAMILY_EXAMPLES: `${haiku}, ${sonnet}, and ${opus}`,
  CLAUDE_MODEL_COMPARISON_EXAMPLES: `${sonnet} and ${opus}`,
  CLAUDE_OPUS_EXAMPLE: opus,
  CLAUDE_OPUS_API_ID: 'claude-opus-5-5',
} as const
