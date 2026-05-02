import type { DaySource, Section } from '@/content/section-defaults'

export const daySources = [
  { day: 0, source: 'set-up-your-claude-coding-workspace' },
  { day: 1, source: 'choose-the-right-model-for-the-job' },
  { day: 2, source: 'choose-the-right-claude-surface' },
  { day: 3, source: 'define-good-before-asking-for-code' },
  { day: 4, source: 'give-the-smallest-useful-context' },
  { day: 5, source: 'research-before-choosing-an-approach' },
  { day: 6, source: 'run-a-code-risk-check' },
  { day: 7, source: 'teach-your-code-standards-with-examples' },
  { day: 8, source: 'install-claude-code' },
  { day: 9, source: 'set-permissions-and-boundaries' },
  { day: 10, source: 'review-commands-before-they-run' },
  { day: 11, source: 'use-branches-and-worktrees-safely' },
  {
    day: 12,
    source: 'set-up-useful-claude-instructions',
    tags: ['claude-instructions', 'memory'],
  },
  { day: 13, source: 'slice-the-task-and-make-one-tiny-edit' },
  { day: 14, source: 'use-your-first-developer-skill', tags: ['skills', 'pr-review'] },
  { day: 15, source: 'turn-an-issue-into-a-repro' },
  { day: 16, source: 'debug-with-hypotheses' },
  { day: 17, source: 'generate-edge-cases-before-tests' },
  { day: 18, source: 'write-the-failing-test-first' },
  { day: 19, source: 'make-the-narrow-fix' },
  { day: 20, source: 'refactor-with-guardrails' },
  { day: 21, source: 'turn-the-fix-into-a-note' },
  { day: 22, source: 'build-a-code-review-lens' },
  { day: 23, source: 'review-your-branch-before-others-do' },
  { day: 24, source: 'clean-up-a-claude-diff' },
  { day: 25, source: 'write-the-pr-before-opening-it' },
  {
    day: 26,
    source: 'turn-pr-readiness-into-a-reusable-skill',
    tags: ['skills', 'pr-readiness'],
  },
  { day: 27, source: 'write-a-tiny-decision-record' },
  { day: 28, source: 'choose-what-to-automate' },
  { day: 29, source: 'scope-a-developer-workflow-tool' },
  { day: 30, source: 'build-the-first-version' },
  { day: 31, source: 'improve-it-with-a-self-review' },
  { day: 32, source: 'draft-code-review-feedback-in-your-voice' },
  { day: 33, source: 'add-a-weekly-improvement-loop' },
  { day: 34, source: 'hand-off-context-between-sessions' },
  { day: 35, source: 'compare-models-without-vibes' },
  { day: 36, source: 'use-parallel-claude-sessions-carefully' },
  { day: 37, source: 'know-when-not-to-reach-for-claude' },
  { day: 38, source: 'teach-a-teammate-your-workflow' },
  { day: 39, source: 'triage-a-ci-failure-with-claude' },
  { day: 40, source: 'prepare-a-clean-demo' },
  { day: 41, source: 'map-your-next-30-days' },
] as const satisfies readonly DaySource[]

export const sections = [
  { id: 'setup', title: 'Setup', days: [0] },
  {
    id: 'week-1',
    title: 'Week 1',
    theme:
      'Choose models and tools deliberately, then improve prompt quality, context, risk checks, and coding standards.',
    days: [1, 2, 3, 4, 5, 6, 7],
  },
  {
    id: 'week-2',
    title: 'Week 2',
    theme:
      'Move into local coding agents with permissions, command review, isolated work, reusable instructions, tight scope, and a first skill.',
    days: [8, 9, 10, 11, 12, 13, 14],
  },
  {
    id: 'week-3',
    title: 'Week 3',
    theme:
      'Turn issues into tested changes with reproductions, evidence-led debugging, edge cases, failing tests, narrow fixes, and durable notes.',
    days: [15, 16, 17, 18, 19, 20, 21],
  },
  {
    id: 'week-4',
    title: 'Week 4',
    theme:
      'Use Claude for review lenses, branch self-review, diff hygiene, PR readiness, decision records, and choosing what deserves automation.',
    days: [22, 23, 24, 25, 26, 27, 28],
  },
  {
    id: 'week-5',
    title: 'Week 5',
    theme:
      'Build and improve a small workflow tool, draft review feedback in your voice, improve your system, and preserve context across sessions.',
    days: [29, 30, 31, 32, 33, 34, 35],
  },
  {
    id: 'week-6',
    title: 'Week 6',
    theme:
      'Compare models with evidence, use parallel agents carefully, define stop rules, teach the workflow, triage CI, demo safely, and plan what comes next.',
    days: [36, 37, 38, 39, 40, 41],
  },
] as const satisfies readonly Section[]

export const intro =
  'From chatting with Claude to shipping with Claude Code — for working developers.'
