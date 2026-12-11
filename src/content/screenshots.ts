import { designerScreenshots } from './designer-screenshots'
import { qaScreenshots } from './qa-screenshots'
import { pmScreenshots } from './pm-screenshots'
import { developerExtraScreenshots } from './developer-extra-screenshots'
interface ContentScreenshot {
  readonly src: string
  readonly alt: string
  readonly caption: string
  readonly width: number
  readonly height: number
  readonly displayWidth: number
}

const SCREENSHOTS = {
  ...designerScreenshots,
  ...qaScreenshots,
  ...pmScreenshots,
  ...developerExtraScreenshots,
  'developer/practice-project-files': {
    src: '/screenshots/developer/practice-project-files.png',
    alt: 'A terminal lists the practice folder and its files, including App.vue and task-count.test.mjs.',
    caption: 'Check the folder name and the two files you will use for the first exercise.',
    width: 795,
    height: 555,
    displayWidth: 398,
  },
  'developer/practice-baseline': {
    src: '/screenshots/developer/practice-baseline.png',
    alt: 'Node reports two passing starter tests and zero failures.',
    caption: 'Save this starting result so you can recognise a change in behaviour later.',
    width: 1341,
    height: 600,
    displayWidth: 670,
  },
  'developer/review-skill-file': {
    src: '/screenshots/developer/review-skill-file.png',
    alt: 'Vim shows the project skill file with its name, description, manual invocation setting, and review instructions.',
    caption: 'The filename in the editor status bar shows where the project skill belongs.',
    width: 1656,
    height: 645,
    displayWidth: 720,
  },
  'developer/first-run-theme': {
    src: '/screenshots/developer/first-run-theme.png',
    alt: 'Claude Code offers dark, light, and colour-friendly terminal themes.',
    caption: 'Choose a theme you can read comfortably in your own terminal.',
    width: 1051,
    height: 482,
    displayWidth: 526,
  },
  'developer/first-run-login': {
    src: '/screenshots/developer/first-run-login.png',
    alt: 'Claude Code offers sign-in through a subscription, Anthropic Console, or a third-party platform.',
    caption: 'Use the access route provided by your organisation or your own subscription.',
    width: 1374,
    height: 334,
    displayWidth: 687,
  },
  'developer/workspace-trust': {
    src: '/screenshots/developer/workspace-trust.png',
    alt: 'The Claude Code trust dialog identifies the practice folder and asks whether you trust it.',
    caption: 'Read the folder path before trusting the project.',
    width: 1374,
    height: 630,
    displayWidth: 687,
  },
  'developer/grill-me-menu': {
    src: '/screenshots/developer/grill-me-menu.png',
    alt: 'Claude Code lists grill-me and its interview description above the entered slash command.',
    caption:
      'Matt Pocock’s grill-me loaded from the project skill folder in this practice session.',
    width: 1374,
    height: 223,
    displayWidth: 687,
  },
  'developer/i-have-adhd-menu': {
    src: '/screenshots/developer/i-have-adhd-menu.png',
    alt: 'Claude Code suggests i-have-adhd as the matching command in the practice project.',
    caption:
      'The practice session loaded ayghri’s skill locally. The command menu shows when it is available.',
    width: 1374,
    height: 223,
    displayWidth: 687,
  },
  'developer/first-write-approval': {
    src: '/screenshots/developer/first-write-approval.png',
    alt: 'The create-file approval shows practice-note.txt, its one-line content, and No selected.',
    caption:
      'Claude Code in Manual mode with a local test provider. Declining the proposed write left the file absent.',
    width: 1374,
    height: 482,
    displayWidth: 687,
  },
  'developer/permission-rules': {
    src: '/screenshots/developer/permission-rules.png',
    alt: 'The Permissions dialog shows its Allow, Ask, Deny, and Auto mode tabs.',
    caption: 'Inspect existing rules to understand which actions will prompt.',
    width: 1170,
    height: 445,
    displayWidth: 585,
  },
  'developer/project-skill-menu': {
    src: '/screenshots/developer/project-skill-menu.png',
    alt: 'Claude Code’s slash menu shows the project-local pr-review skill and its description.',
    caption:
      'The project marker confirms that Claude loaded this skill from the practice repository.',
    width: 1374,
    height: 297,
    displayWidth: 687,
  },
  'developer/archive-acceptance-checks': {
    src: '/screenshots/developer/archive-acceptance-checks.png',
    alt: 'Two archive scenarios in an editor specify that archiving an open task takes the count from two to one, or from one to zero.',
    caption: 'A second example makes the last-open-task boundary explicit.',
    width: 984,
    height: 690,
    displayWidth: 492,
  },
  'developer/label-input-comparison': {
    src: '/screenshots/developer/label-input-comparison.png',
    alt: 'Node calls the starter formatter twice. It returns “1 open tasks” and “2 open tasks”.',
    caption: 'Two inputs isolate the wording error and show which existing behaviour should stay.',
    width: 1383,
    height: 510,
    displayWidth: 692,
  },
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
