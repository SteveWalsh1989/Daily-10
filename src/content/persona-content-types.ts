import type { DaySource, Section } from '@/content/section-defaults'

export interface PersonaContent {
  readonly intro: string
  readonly sections: readonly Section[]
  readonly days: readonly DaySource[]
}
