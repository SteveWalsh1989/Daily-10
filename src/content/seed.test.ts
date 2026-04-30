import { describe, expect, it } from 'vitest'

import { PERSONA_IDS, type PersonaId } from '@/content/personas'
import { listDays, loadDay } from '@/lib/content'

const EXPECTED_DAYS_PER_PERSONA = 31 // Day 0 + Days 1–30

describe('seed content (Phase F)', () => {
  for (const personaId of PERSONA_IDS) {
    describe(personaId, () => {
      it('exposes a complete day-0 → day-30 listing', async () => {
        const days = await listDays(personaId)
        expect(days).toHaveLength(EXPECTED_DAYS_PER_PERSONA)
        expect(days.map((d) => d.day)).toEqual(
          Array.from({ length: EXPECTED_DAYS_PER_PERSONA }, (_, i) => i),
        )
      })

      it('every day has the four required frontmatter fields', async () => {
        const days = await listDays(personaId)
        for (const day of days) {
          expect(typeof day.day).toBe('number')
          expect(day.title.length).toBeGreaterThan(0)
          expect(day.estimatedMinutes).toBeGreaterThan(0)
          expect(day.focus.length).toBeGreaterThan(0)
        }
      })

      it('day 0 loads and renders without throwing', async () => {
        const content = await loadDay(personaId as PersonaId, 0)
        expect(content).not.toBeNull()
        expect(content?.bodyHtml.length).toBeGreaterThan(0)
      })

      it('day 30 loads and renders without throwing', async () => {
        const content = await loadDay(personaId as PersonaId, 30)
        expect(content).not.toBeNull()
        expect(content?.bodyHtml.length).toBeGreaterThan(0)
      })
    })
  }
})
