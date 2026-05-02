import type { Persona, PersonaId } from '@/content/personas'
import type { Section } from '@/content/section-defaults'

/**
 * Whether the `sections` passed in represent calendar weeks or auto-derived
 * focus categories. Drives the section-complete copy ("week" vs
 * "category"). Defaults to `'week'` because every existing call site is
 * the week pill nav.
 */
export type GroupingNoun = 'week' | 'category'

interface ProgressMessageOptions {
  persona: Persona
  sections: readonly Section[]
  completedDays: readonly number[]
  activeSectionIndex: number
  groupingNoun?: GroupingNoun
}

interface MessageContext {
  personaLabel: string
  rolePhrase: string
  sectionTitle: string
  nextDay: number
}

type MessageFactory = (context: MessageContext) => string
type MessagePool = readonly [MessageFactory, ...MessageFactory[]]

const ROLE_PHRASES: Record<PersonaId, string> = {
  developer: 'software development',
  'product-manager': 'product management',
  'product-designer': 'product design',
  qa: 'QA',
}

const NO_PROGRESS_MESSAGES: MessagePool = [
  ({ personaLabel }) => `Start with Day 0. Ten minutes is enough for your ${personaLabel} track.`,
  ({ personaLabel }) => `${personaLabel} starts with setup. Keep the first session small.`,
  ({ personaLabel }) => `Open Day 0 for ${personaLabel}. The first step should stay light.`,
]

const STARTED_MESSAGES: MessagePool = [
  ({ personaLabel }) => `You have started ${personaLabel}. Keep the next session small.`,
  ({ rolePhrase }) => `Your ${rolePhrase} practice has started. One focused session at a time.`,
  ({ rolePhrase }) => `Started. Keep stacking small ${rolePhrase} reps.`,
]

const QUARTER_MESSAGES: MessagePool = [
  ({ personaLabel }) =>
    `A quarter of the ${personaLabel} track is complete. The habit is doing its job.`,
  ({ personaLabel }) =>
    `You are past the first quarter of ${personaLabel}. Keep the sessions small.`,
  ({ rolePhrase }) => `Quarter mark reached. Your ${rolePhrase} practice is taking shape.`,
]

const HALFWAY_MESSAGES: MessagePool = [
  ({ personaLabel }) => `Halfway through ${personaLabel}. Keep applying it to live work.`,
  ({ rolePhrase }) => `Halfway there. Your ${rolePhrase} habits have real reps now.`,
  ({ rolePhrase }) => `Halfway point reached. Keep the ${rolePhrase} practice practical.`,
]

const CLOSE_MESSAGES: MessagePool = [
  ({ personaLabel }) => `Close now. Finish the ${personaLabel} track and keep the useful rituals.`,
  ({ rolePhrase }) => `Close now. Your ${rolePhrase} workflow has real reps behind it.`,
  ({ personaLabel }) => `Close now. Keep going until the ${personaLabel} track is complete.`,
]

const PROGRAM_COMPLETE_MESSAGES: MessagePool = [
  ({ personaLabel }) =>
    `${personaLabel} track complete. Keep the useful rituals in your weekly workflow.`,
  ({ personaLabel, rolePhrase }) =>
    `${personaLabel} track complete. You now have a full ${rolePhrase} practice loop.`,
  ({ personaLabel }) =>
    `${personaLabel} track complete. Take the best routines into your next real project.`,
]

const SETUP_COMPLETE_MESSAGES: MessagePool = [
  ({ personaLabel, nextDay }) =>
    `Setup is done. Your ${personaLabel} track is ready for Day ${nextDay}.`,
  ({ nextDay }) => `Setup complete. Day ${nextDay} is ready when you are.`,
  ({ rolePhrase, nextDay }) =>
    `Setup is behind you. Start Day ${nextDay} with one focused ${rolePhrase} session.`,
]

const WEEK_COMPLETE_MESSAGES: MessagePool = [
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} complete. That is a full week of ${rolePhrase} practice behind you.`,
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} complete. Your ${rolePhrase} practice is getting more concrete.`,
  ({ sectionTitle, personaLabel }) =>
    `${sectionTitle} complete. Keep the next ${personaLabel} session small and useful.`,
]

const CATEGORY_COMPLETE_MESSAGES: MessagePool = [
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} complete. A whole category of ${rolePhrase} practice now behind you.`,
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} done. Your ${rolePhrase} habits in this area are getting concrete.`,
  ({ sectionTitle, personaLabel }) =>
    `${sectionTitle} wrapped. Pick the next ${personaLabel} category and keep the sessions small.`,
]

function positiveModulo(value: number, divisor: number): number {
  return ((value % divisor) + divisor) % divisor
}

function stringSeed(value: string): number {
  let seed = 0
  for (let index = 0; index < value.length; index += 1) {
    seed += value.charCodeAt(index)
  }
  return seed
}

function pickMessage(pool: MessagePool, seed: number, context: MessageContext): string {
  const index = positiveModulo(seed, pool.length)
  return (pool[index] ?? pool[0])(context)
}

function trackDaysFor(sections: readonly Section[]): readonly number[] {
  const seen = new Set<number>()
  const days: number[] = []

  for (const section of sections) {
    for (const day of section.days) {
      if (seen.has(day)) continue
      seen.add(day)
      days.push(day)
    }
  }

  return days
}

function countCompletedTrackDays(days: readonly number[], completed: ReadonlySet<number>): number {
  let count = 0
  for (const day of days) {
    if (completed.has(day)) count += 1
  }
  return count
}

function isSetupSection(section: Section): boolean {
  return section.id === 'setup' || section.title.toLowerCase() === 'setup'
}

function isSectionComplete(section: Section, completed: ReadonlySet<number>): boolean {
  return section.days.length > 0 && section.days.every((day) => completed.has(day))
}

function nextIncompleteDay(days: readonly number[], completed: ReadonlySet<number>): number | null {
  for (const day of days) {
    if (!completed.has(day)) return day
  }
  return null
}

function latestCompletedPriorSection(
  sections: readonly Section[],
  activeSectionIndex: number,
  completed: ReadonlySet<number>,
): { section: Section; index: number } | null {
  const upperBound = Math.min(Math.max(activeSectionIndex, 0), sections.length)

  for (let index = upperBound - 1; index >= 0; index -= 1) {
    const section = sections[index]
    if (section && isSectionComplete(section, completed)) return { section, index }
  }

  return null
}

function completedSectionMessage(
  section: Section,
  sectionIndex: number,
  seed: number,
  context: MessageContext,
  groupingNoun: GroupingNoun,
): string {
  const sectionSeed = seed + sectionIndex * 13 + section.days.length

  // Setup is week-only — there's no "Setup" focus category.
  if (isSetupSection(section)) {
    return pickMessage(SETUP_COMPLETE_MESSAGES, sectionSeed, context)
  }

  const pool = groupingNoun === 'category' ? CATEGORY_COMPLETE_MESSAGES : WEEK_COMPLETE_MESSAGES
  return pickMessage(pool, sectionSeed, {
    ...context,
    sectionTitle: section.title,
  })
}

export function getProgressMessage({
  persona,
  sections,
  completedDays,
  activeSectionIndex,
  groupingNoun = 'week',
}: ProgressMessageOptions): string {
  const completed = new Set(completedDays)
  const trackDays = trackDaysFor(sections)
  const completedCount = countCompletedTrackDays(trackDays, completed)
  const totalDays = trackDays.length
  const nextDay = nextIncompleteDay(trackDays, completed) ?? 1
  const context: MessageContext = {
    personaLabel: persona.label,
    rolePhrase: ROLE_PHRASES[persona.id],
    sectionTitle: '',
    nextDay,
  }
  const seed = stringSeed(persona.id) + completedCount + totalDays + activeSectionIndex

  if (completedCount === 0 || totalDays === 0) {
    return pickMessage(NO_PROGRESS_MESSAGES, seed, context)
  }

  if (completedCount >= totalDays) {
    return pickMessage(PROGRAM_COMPLETE_MESSAGES, seed, context)
  }

  const activeSection = sections[activeSectionIndex]
  if (activeSection && isSectionComplete(activeSection, completed)) {
    return completedSectionMessage(activeSection, activeSectionIndex, seed, context, groupingNoun)
  }

  const priorSection = latestCompletedPriorSection(sections, activeSectionIndex, completed)
  if (priorSection) {
    return completedSectionMessage(
      priorSection.section,
      priorSection.index,
      seed,
      context,
      groupingNoun,
    )
  }

  const percentComplete = completedCount / totalDays

  if (percentComplete >= 0.75) {
    return pickMessage(CLOSE_MESSAGES, seed, context)
  }

  if (percentComplete >= 0.5) {
    return pickMessage(HALFWAY_MESSAGES, seed, context)
  }

  if (percentComplete >= 0.25) {
    return pickMessage(QUARTER_MESSAGES, seed, context)
  }

  return pickMessage(STARTED_MESSAGES, seed, context)
}
