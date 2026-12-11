/// <reference types="node" />

import { readFileSync, statSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'

import { CLAUDE_MODELS } from '@/content/claude-models'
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

const PRACTICE_DOWNLOADS = {
  developer: 'developer-task-list',
  'product-manager': 'product-manager-prd',
  'product-designer': 'designer-studio-booking',
  qa: 'qa-quality-bot',
} satisfies Record<PersonaId, string>

function expectedDaysFor(personaId: PersonaId): number[] {
  return getSections(personaId)
    .flatMap((section) => section.days)
    .sort((a, b) => a - b)
}

function publicAssetPath(url: string): string {
  return resolve(
    'public',
    decodeURIComponent(new URL(url, 'https://daily10.test').pathname).slice(1),
  )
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

      it('shows the practice download and walkthrough screenshot in the setup lesson', async () => {
        const content = await loadDay(personaId, 0)
        const page = document.createElement('section')
        page.innerHTML = content?.bodyHtml ?? ''

        const download = `/practice/${PRACTICE_DOWNLOADS[personaId]}.zip`
        expect(page.querySelector(`a[href="${download}"]`)).not.toBeNull()
        expect(page.querySelector(`figure[data-screenshot^="${personaId}/"] img`)).not.toBeNull()
      })

      it('renders every lesson with valid screenshots and public practice links', async () => {
        const days = expectedDaysFor(personaId)
        const lessons = await Promise.all(days.map((day) => loadDay(personaId, day)))
        for (const [index, content] of lessons.entries()) {
          const lesson = `${personaId} day ${days[index]}`
          expect(content?.bodyHtml, lesson).toBeTruthy()

          const page = document.createElement('section')
          page.innerHTML = content?.bodyHtml ?? ''
          const errors = Array.from(page.querySelectorAll('[data-error]'), (error) =>
            error.textContent.trim(),
          )
          expect(errors, lesson).toEqual([])

          for (const link of page.querySelectorAll('a[href^="/practice/"]')) {
            const href = link.getAttribute('href') ?? ''
            expect(
              statSync(publicAssetPath(href), { throwIfNoEntry: false })?.isFile(),
              `${lesson}: ${href}`,
            ).toBe(true)
          }

          for (const figure of page.querySelectorAll('figure[data-screenshot]')) {
            const image = figure.querySelector('img')
            const src = image?.getAttribute('src') ?? ''
            const screenshot = `${lesson}: ${figure.getAttribute('data-screenshot')}`
            expect(src, screenshot).toMatch(/^\/screenshots\/[a-z0-9/-]+\.png$/)
            expect(image?.getAttribute('alt')?.trim(), screenshot).toBeTruthy()
            expect(figure.querySelector('figcaption a')?.getAttribute('href'), screenshot).toBe(src)

            const png = readFileSync(publicAssetPath(src))
            expect(png.toString('hex', 0, 8), screenshot).toBe('89504e470d0a1a0a')
            expect(png.readUInt32BE(16), screenshot).toBe(Number(image?.getAttribute('width')))
            expect(png.readUInt32BE(20), screenshot).toBe(Number(image?.getAttribute('height')))
          }
        }
      })

      if (personaId === 'developer') {
        it('exposes day source tags when configured', async () => {
          const content = await loadDay('developer', 14)
          expect(content?.tags).toEqual(['skills', 'pr-review'])
        })

        it.each([
          [1, CLAUDE_MODELS.CLAUDE_MODEL_FAMILY_EXAMPLES],
          [35, CLAUDE_MODELS.CLAUDE_OPUS_API_ID],
        ] as const)('renders central Claude model labels on day %i', async (day, label) => {
          const content = await loadDay('developer', day)
          expect(content?.bodyHtml).toContain(label)
          expect(content?.bodyHtml).not.toMatch(/\{\{CLAUDE_/)
        })

        it.each([3, 4, 9, 14])('loads the walkthrough images for day %i', async (day) => {
          const content = await loadDay('developer', day)
          const page = document.createElement('section')
          page.innerHTML = content?.bodyHtml ?? ''
          expect(page.querySelector('figure[data-screenshot^="developer/"] img')).not.toBeNull()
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
    })
  }
})
