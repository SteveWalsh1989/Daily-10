import type { Persona } from '@/content/personas'
import type { Section } from '@/content/section-defaults'
import {
  CATEGORY_COMPLETE_MESSAGES,
  CLOSE_MESSAGES,
  HALFWAY_MESSAGES,
  NO_PROGRESS_MESSAGES,
  PROGRAM_COMPLETE_MESSAGES,
  QUARTER_MESSAGES,
  ROLE_PHRASES,
  SETUP_COMPLETE_MESSAGES,
  STARTED_MESSAGES,
  WEEK_COMPLETE_MESSAGES,
  type MessageContext,
  type MessagePool,
} from '@/lib/progress-message-pools'

// Drives the section-complete copy ("week" vs "category").
export type GroupingNoun = 'week' | 'category'

interface ProgressMessageOptions {
  persona: Persona
  sections: readonly Section[]
  completedDays: readonly number[]
  activeSectionIndex: number
  groupingNoun?: GroupingNoun
}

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
