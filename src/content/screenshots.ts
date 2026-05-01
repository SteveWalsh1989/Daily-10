export interface ContentScreenshot {
  readonly id: string
  readonly src: string
  readonly alt: string
  readonly caption: string
}

const SCREENSHOTS = {
  'shared/claude-ai/empty-prompt': {
    id: 'shared/claude-ai/empty-prompt',
    src: '/screenshots/shared/claude-ai/empty-prompt.png',
    alt: 'Claude prompt screen with an empty message box.',
    caption: 'Start from a clean Claude prompt before adding the notes and context for the day.',
  },
  'shared/claude-ai/model-selector': {
    id: 'shared/claude-ai/model-selector',
    src: '/screenshots/shared/claude-ai/model-selector.png',
    alt: 'Claude model selector showing model and effort options.',
    caption:
      'Use the model selector to choose the smallest model and effort level that can reliably do the job.',
  },
  'shared/claude-ai/usage-limits': {
    id: 'shared/claude-ai/usage-limits',
    src: '/screenshots/shared/claude-ai/usage-limits.png',
    alt: 'Claude usage limits page showing current and weekly usage.',
    caption:
      'Check usage limits when Claude starts feeling like the bottleneck rather than the work itself.',
  },
  'shared/claude-code/slash-command-menu': {
    id: 'shared/claude-code/slash-command-menu',
    src: '/screenshots/shared/claude-code/slash-command-menu.png',
    alt: 'Claude Code slash command menu with PR-related commands.',
    caption:
      'Slash commands turn repeated Claude Code workflows into something you can run consistently.',
  },
} as const satisfies Record<string, ContentScreenshot>

export type ScreenshotId = keyof typeof SCREENSHOTS

export function isScreenshotId(id: string): id is ScreenshotId {
  return Object.prototype.hasOwnProperty.call(SCREENSHOTS, id)
}

export function getScreenshot(id: string): ContentScreenshot | null {
  return isScreenshotId(id) ? SCREENSHOTS[id] : null
}

export function listScreenshots(): readonly ContentScreenshot[] {
  return Object.values(SCREENSHOTS)
}
