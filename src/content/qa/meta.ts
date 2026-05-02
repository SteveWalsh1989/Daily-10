import { DEFAULT_SECTIONS, type DaySource, type Section } from '@/content/section-defaults'

export const daySources = [
  { day: 0, source: 'set-up-your-qa-claude-workspace' },
  { day: 1, source: 'define-good-testing-before-writing-tests' },
  { day: 2, source: 'give-claude-the-test-context' },
  { day: 3, source: 'research-common-failure-modes' },
  { day: 4, source: 'run-a-test-risk-check' },
  { day: 5, source: 'teach-your-bug-reporting-standard' },
  { day: 6, source: 'set-up-playwright-with-claude' },
  { day: 7, source: 'write-one-tiny-playwright-smoke-test' },
  { day: 8, source: 'create-a-qa-operating-folder' },
  { day: 9, source: 'create-an-exploratory-test-charter' },
  { day: 10, source: 'turn-findings-into-bug-reports' },
  { day: 11, source: 'use-playwright-traces-as-evidence' },
  { day: 12, source: 'choose-stable-playwright-locators' },
  { day: 13, source: 'plan-a-qa-day' },
  { day: 14, source: 'build-a-release-risk-tracker' },
  { day: 15, source: 'triage-bugs-with-evidence' },
  { day: 16, source: 'choose-the-right-regression-tests' },
  { day: 17, source: 'diagnose-a-failing-playwright-test' },
  { day: 18, source: 'design-better-test-data' },
  { day: 19, source: 'add-accessibility-to-your-qa-pass' },
  { day: 20, source: 'test-below-the-ui' },
  { day: 21, source: 'choose-what-qa-should-automate' },
  { day: 22, source: 'scope-a-qa-workflow' },
  { day: 23, source: 'build-the-first-qa-workflow' },
  { day: 24, source: 'improve-from-failure-evidence' },
  { day: 25, source: 'draft-qa-feedback-in-your-voice' },
  { day: 26, source: 'build-a-small-qa-utility' },
  { day: 27, source: 'add-a-qa-improvement-loop' },
  { day: 28, source: 'teach-your-qa-workflow' },
  { day: 29, source: 'prepare-a-qa-demo' },
  { day: 30, source: 'map-your-next-30-days' },
] as const satisfies readonly DaySource[]

export const sections: readonly Section[] = DEFAULT_SECTIONS

export const intro = 'Claude-augmented testing — verify, observe, automate.'
