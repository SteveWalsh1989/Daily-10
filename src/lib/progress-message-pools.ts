import type { PersonaId } from '@/content/personas'

export interface MessageContext {
  personaLabel: string
  rolePhrase: string
  sectionTitle: string
  nextDay: number
}

type MessageFactory = (context: MessageContext) => string

export type MessagePool = readonly [MessageFactory, ...MessageFactory[]]

export const ROLE_PHRASES: Record<PersonaId, string> = {
  developer: 'software development',
  'product-manager': 'product management',
  'product-designer': 'product design',
  qa: 'QA',
}

export const NO_PROGRESS_MESSAGES: MessagePool = [
  ({ personaLabel }) => `Start with Day 0. Ten minutes is enough for your ${personaLabel} track.`,
  ({ personaLabel }) => `${personaLabel} starts with setup. Keep the first session small.`,
  ({ personaLabel }) => `Open Day 0 for ${personaLabel}. The first step should stay light.`,
]

export const STARTED_MESSAGES: MessagePool = [
  ({ personaLabel }) => `You have started ${personaLabel}. Keep the next session small.`,
  ({ rolePhrase }) => `Your ${rolePhrase} practice has started. One focused session at a time.`,
  ({ rolePhrase }) => `Started. Keep stacking small ${rolePhrase} reps.`,
]

export const QUARTER_MESSAGES: MessagePool = [
  ({ personaLabel }) =>
    `A quarter of the ${personaLabel} track is complete. The habit is doing its job.`,
  ({ personaLabel }) =>
    `You are past the first quarter of ${personaLabel}. Keep the sessions small.`,
  ({ rolePhrase }) => `Quarter mark reached. Your ${rolePhrase} practice is taking shape.`,
]

export const HALFWAY_MESSAGES: MessagePool = [
  ({ personaLabel }) => `Halfway through ${personaLabel}. Keep applying it to live work.`,
  ({ rolePhrase }) => `Halfway there. Your ${rolePhrase} habits have real reps now.`,
  ({ rolePhrase }) => `Halfway point reached. Keep the ${rolePhrase} practice practical.`,
]

export const CLOSE_MESSAGES: MessagePool = [
  ({ personaLabel }) => `Close now. Finish the ${personaLabel} track and keep the useful rituals.`,
  ({ rolePhrase }) => `Close now. Your ${rolePhrase} workflow has real reps behind it.`,
  ({ personaLabel }) => `Close now. Keep going until the ${personaLabel} track is complete.`,
]

export const PROGRAM_COMPLETE_MESSAGES: MessagePool = [
  ({ personaLabel }) =>
    `${personaLabel} track complete. Keep the useful rituals in your weekly workflow.`,
  ({ personaLabel, rolePhrase }) =>
    `${personaLabel} track complete. You now have a full ${rolePhrase} practice loop.`,
  ({ personaLabel }) =>
    `${personaLabel} track complete. Take the best routines into your next real project.`,
]

export const SETUP_COMPLETE_MESSAGES: MessagePool = [
  ({ personaLabel, nextDay }) =>
    `Setup is done. Your ${personaLabel} track is ready for Day ${nextDay}.`,
  ({ nextDay }) => `Setup complete. Day ${nextDay} is ready when you are.`,
  ({ rolePhrase, nextDay }) =>
    `Setup is behind you. Start Day ${nextDay} with one focused ${rolePhrase} session.`,
]

export const WEEK_COMPLETE_MESSAGES: MessagePool = [
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} complete. That is a full week of ${rolePhrase} practice behind you.`,
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} complete. Your ${rolePhrase} practice is getting more concrete.`,
  ({ sectionTitle, personaLabel }) =>
    `${sectionTitle} complete. Keep the next ${personaLabel} session small and useful.`,
]

export const CATEGORY_COMPLETE_MESSAGES: MessagePool = [
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} complete. A whole category of ${rolePhrase} practice now behind you.`,
  ({ sectionTitle, rolePhrase }) =>
    `${sectionTitle} done. Your ${rolePhrase} habits in this area are getting concrete.`,
  ({ sectionTitle, personaLabel }) =>
    `${sectionTitle} wrapped. Pick the next ${personaLabel} category and keep the sessions small.`,
]
