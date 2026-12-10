import { describe, expect, it } from 'vitest'

import { PERSONA_IDS, type PersonaId } from '@/content/personas'
import { PERSONA_CONTENT } from '@/content/personas-content'
import { getSections } from '@/content/sections'
import { listDays, loadDay } from '@/lib/content'

const PERSONA_INTROS = {
  developer: PERSONA_CONTENT.developer.intro,
  'product-manager': PERSONA_CONTENT['product-manager'].intro,
  'product-designer': PERSONA_CONTENT['product-designer'].intro,
  qa: PERSONA_CONTENT.qa.intro,
} satisfies Record<PersonaId, string>

function expectedDaysFor(personaId: PersonaId): number[] {
  return getSections(personaId)
    .flatMap((section) => section.days)
    .sort((a, b) => a - b)
}

describe('seed content (Phase F)', () => {
  for (const personaId of PERSONA_IDS) {
    describe(personaId, () => {
      it('exposes intro copy in the persona meta contract', () => {
        expect(PERSONA_INTROS[personaId].length).toBeGreaterThan(0)
      })

      it('exposes every day declared by the persona sections', async () => {
        const expectedDays = expectedDaysFor(personaId)
        const days = await listDays(personaId)
        expect(days).toHaveLength(expectedDays.length)
        expect(days.map((d) => d.day)).toEqual(expectedDays)
      })

      it('every day has the required display metadata', async () => {
        const days = await listDays(personaId)
        for (const day of days) {
          expect(typeof day.day).toBe('number')
          expect(day.title.length).toBeGreaterThan(0)
          expect(day.estimatedMinutes).toBeGreaterThan(0)
          expect(day.focus.length).toBeGreaterThan(0)
          expect(day.reviewedAt).toMatch(/^\d{4}-\d{2}-\d{2}$/)
        }
      })

      it('day 0 loads and renders without throwing', async () => {
        const content = await loadDay(personaId as PersonaId, 0)
        expect(content).not.toBeNull()
        expect(content?.bodyHtml.length).toBeGreaterThan(0)
      })

      if (personaId === 'developer') {
        it('exposes day source tags when configured', async () => {
          const content = await loadDay('developer', 14)
          expect(content?.tags).toEqual(['skills', 'pr-review'])
        })

        it('renders central Claude model labels into model lessons', async () => {
          const content = await loadDay('developer', 1)
          expect(content?.bodyHtml).toContain('Haiku, Sonnet, and')
          expect(content?.bodyHtml).not.toContain('{{CLAUDE_MODEL_FAMILY_EXAMPLES}}')
        })

        it.each([
          [8, 'claude-code-version'],
          [18, 'archived-task-failing-test'],
          [19, 'archived-task-passing-test'],
        ])('renders the practice download and screenshot on day %i', async (day, screenshot) => {
          const content = await loadDay('developer', day)

          expect(content?.bodyHtml).toContain('href="/practice/developer-task-list.zip"')
          expect(content?.bodyHtml).toContain(`src="/screenshots/developer/${screenshot}.png"`)
        })
      }

      it('the final declared day loads and renders without throwing', async () => {
        const expectedDays = expectedDaysFor(personaId)
        const finalDay = expectedDays.at(-1)
        expect(finalDay).toBeDefined()

        const content = await loadDay(personaId as PersonaId, finalDay ?? 0)
        expect(content).not.toBeNull()
        expect(content?.bodyHtml.length).toBeGreaterThan(0)
      })
    })
  }
})
