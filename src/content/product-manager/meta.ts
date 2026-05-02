import { DEFAULT_SECTIONS, type DaySource, type Section } from '@/content/section-defaults'

export const daySources = [
  { day: 0, source: 'set-up-your-claude-workbench' },
  { day: 1, source: 'define-good-before-drafting' },
  { day: 2, source: 'ground-advice-in-your-actual-week' },
  { day: 3, source: 'research-before-recommending' },
  { day: 4, source: 'run-a-decision-risk-check' },
  { day: 5, source: 'teach-your-product-standards' },
  { day: 6, source: 'set-up-your-local-claude-workspace' },
  { day: 7, source: 'create-your-first-working-note' },
  { day: 8, source: 'create-your-pm-operating-folder' },
  { day: 9, source: 'capture-context-by-talking' },
  { day: 10, source: 'track-open-loops' },
  { day: 11, source: 'use-calendar-context' },
  { day: 12, source: 'teach-claude-to-plan-your-day' },
  { day: 13, source: 'create-an-end-of-day-sweep' },
  { day: 14, source: 'add-inbox-review-to-the-sweep' },
  { day: 15, source: 'profile-a-key-stakeholder' },
  { day: 16, source: 'profile-your-decision-maker' },
  { day: 17, source: 'build-your-weekly-update-flow' },
  { day: 18, source: 'improve-the-update-with-your-edits' },
  { day: 19, source: 'disclose-claude-use-responsibly' },
  { day: 20, source: 'find-patterns-in-your-pm-work' },
  { day: 21, source: 'choose-pm-automations-and-coaching-tools' },
  { day: 22, source: 'scope-a-pm-workflow-tool' },
  { day: 23, source: 'build-the-pm-workflow' },
  { day: 24, source: 'improve-it-from-real-use' },
  { day: 25, source: 'draft-feedback-in-your-pm-voice' },
  { day: 26, source: 'build-a-small-pm-utility' },
  { day: 27, source: 'add-a-weekly-improvement-loop' },
  { day: 28, source: 'teach-a-teammate-your-system' },
  { day: 29, source: 'prepare-a-safe-demo' },
  { day: 30, source: 'map-your-next-30-days' },
] as const satisfies readonly DaySource[]

export const sections: readonly Section[] = DEFAULT_SECTIONS

export const intro =
  'Claude for the parts of PM work that benefit most from a thoughtful collaborator.'
