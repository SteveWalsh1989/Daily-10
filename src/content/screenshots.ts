interface ContentScreenshot {
  readonly src: string
  readonly alt: string
  readonly caption: string
  readonly width: number
  readonly height: number
  readonly displayWidth: number
}

const SCREENSHOTS = {
  'developer/claude-code-version': {
    src: '/screenshots/developer/claude-code-version.png',
    alt: 'The claude --version command returns a version followed by Claude Code.',
    caption: 'Example from the practice run. A version number confirms the CLI can start.',
    width: 1440,
    height: 274,
    displayWidth: 720,
  },
  'developer/archived-task-failing-test': {
    src: '/screenshots/developer/archived-task-failing-test.png',
    alt: 'The archived-task test fails with actual count 2 and expected count 1. Two tests pass.',
    caption: 'Before the fix, the archived task raises the active count from one to two.',
    width: 1440,
    height: 382,
    displayWidth: 720,
  },
  'developer/archived-task-passing-test': {
    src: '/screenshots/developer/archived-task-passing-test.png',
    alt: 'The archived-task test and the two starter tests all pass after the filter change.',
    caption: 'After narrowing the filter, the same command reports three passing tests.',
    width: 1440,
    height: 328,
    displayWidth: 720,
  },
} as const satisfies Record<string, ContentScreenshot>

type ScreenshotId = keyof typeof SCREENSHOTS

function isScreenshotId(id: string): id is ScreenshotId {
  return Object.prototype.hasOwnProperty.call(SCREENSHOTS, id)
}

export function getScreenshot(id: string): ContentScreenshot | null {
  return isScreenshotId(id) ? SCREENSHOTS[id] : null
}
