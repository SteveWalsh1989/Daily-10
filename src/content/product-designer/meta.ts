import { DEFAULT_SECTIONS, type DaySource, type Section } from '@/content/section-defaults'

export const daySources = [
  { day: 0, source: 'set-up-your-design-claude-workspace' },
  { day: 1, source: 'define-good-before-critiquing' },
  { day: 2, source: 'give-claude-the-right-design-context' },
  { day: 3, source: 'research-before-choosing-a-direction' },
  { day: 4, source: 'run-a-design-risk-check' },
  { day: 5, source: 'teach-your-design-standards' },
  { day: 6, source: 'connect-figma-to-your-claude-workflow' },
  { day: 7, source: 'create-your-first-design-working-note' },
  { day: 8, source: 'create-a-designer-operating-folder' },
  { day: 9, source: 'capture-context-by-talking' },
  { day: 10, source: 'turn-research-into-insight-themes' },
  { day: 11, source: 'find-gaps-in-a-user-journey' },
  { day: 12, source: 'plan-a-focused-design-day' },
  { day: 13, source: 'create-an-end-of-day-design-sweep' },
  { day: 14, source: 'audit-the-inbox-for-design-signals' },
  { day: 15, source: 'profile-a-key-stakeholder' },
  { day: 16, source: 'profile-the-user-behind-the-screen' },
  { day: 17, source: 'build-your-weekly-design-update-flow' },
  { day: 18, source: 'improve-the-update-with-your-edits' },
  { day: 19, source: 'disclose-claude-use-responsibly' },
  { day: 20, source: 'find-patterns-in-your-design-work' },
  { day: 21, source: 'choose-designer-automations-and-coaching-tools' },
  { day: 22, source: 'scope-a-design-workflow-tool' },
  { day: 23, source: 'build-the-design-workflow' },
  { day: 24, source: 'improve-it-from-real-use' },
  { day: 25, source: 'draft-design-feedback-in-your-voice' },
  { day: 26, source: 'build-a-small-design-utility' },
  { day: 27, source: 'add-a-weekly-improvement-loop' },
  { day: 28, source: 'teach-a-teammate-your-system' },
  { day: 29, source: 'prepare-a-safe-design-demo' },
  { day: 30, source: 'map-your-next-30-days' },
] as const satisfies readonly DaySource[]

export const sections: readonly Section[] = DEFAULT_SECTIONS

export const intro = 'Claude for research, critique, prototypes, and handoff in product design.'
