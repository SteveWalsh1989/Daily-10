import type { PersonaId } from '@/content/personas'
import { renderMarkdown } from '@/lib/markdown'

/**
 * Frontmatter that every day file must declare. Validated at load time;
 * a missing/wrongly-typed field fails loudly rather than silently
 * substituting a default.
 */
export interface DayMeta {
  readonly day: number
  readonly title: string
  readonly estimatedMinutes: number
  readonly focus: string
}

/** Full rendered day, ready to drop into `DayContent.vue`. */
export interface DayContent extends DayMeta {
  readonly bodyHtml: string
}

interface RawDay {
  readonly meta: DayMeta
  readonly body: string
}

/**
 * Vite resolves this glob at build time. Keys are absolute project paths.
 * Each value is a function returning the raw markdown source on demand.
 *
 * Phase D: this glob will be empty until Phase F lands real day files.
 * The loader returns `null` / empty arrays when no files match.
 */
const sources = import.meta.glob<string>('@/content/*/day-*.md', {
  query: '?raw',
  import: 'default',
})

const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/
const DAY_FILE_RE = /\/content\/([^/]+)\/day-(\d{2})\.md$/

/**
 * Tiny YAML-subset parser for our frontmatter shape: `key: value` pairs,
 * with optional double or single quotes around string values, and integer
 * values for numbers. We avoid `gray-matter` because the format we need is
 * trivial and pulling in a parser dependency for it isn't justified.
 */
function parseFrontmatter(raw: string): RawDay {
  const match = FRONTMATTER_RE.exec(raw)
  if (!match) {
    throw new Error('Missing frontmatter block (--- ... ---)')
  }
  const [, yaml, body] = match
  const fields: Record<string, string | number> = {}
  for (const line of (yaml ?? '').split('\n')) {
    const trimmed = line.trim()
    if (trimmed.length === 0 || trimmed.startsWith('#')) continue
    const colonIdx = trimmed.indexOf(':')
    if (colonIdx === -1) continue
    const key = trimmed.slice(0, colonIdx).trim()
    let value = trimmed.slice(colonIdx + 1).trim()
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }
    if (/^-?\d+(\.\d+)?$/.test(value)) {
      fields[key] = Number.parseFloat(value)
    } else {
      fields[key] = value
    }
  }
  return { meta: validateMeta(fields), body: (body ?? '').trimStart() }
}

function validateMeta(fields: Record<string, string | number>): DayMeta {
  const day = fields['day']
  const title = fields['title']
  const estimatedMinutes = fields['estimatedMinutes']
  const focus = fields['focus']
  if (typeof day !== 'number' || !Number.isInteger(day) || day < 0) {
    throw new TypeError(
      `Invalid frontmatter: 'day' must be a non-negative integer, got ${String(day)}`,
    )
  }
  if (typeof title !== 'string' || title.length === 0) {
    throw new TypeError(`Invalid frontmatter: 'title' must be a non-empty string`)
  }
  if (typeof estimatedMinutes !== 'number' || estimatedMinutes < 0) {
    throw new TypeError(
      `Invalid frontmatter: 'estimatedMinutes' must be a non-negative number, got ${String(estimatedMinutes)}`,
    )
  }
  if (typeof focus !== 'string' || focus.length === 0) {
    throw new TypeError(`Invalid frontmatter: 'focus' must be a non-empty string`)
  }
  return { day, title, estimatedMinutes, focus }
}

function pathFor(personaId: PersonaId, day: number): string {
  const padded = day.toString().padStart(2, '0')
  return `/src/content/${personaId}/day-${padded}.md`
}

function isDayFileForPersona(path: string, personaId: PersonaId): boolean {
  const match = DAY_FILE_RE.exec(path)
  return match !== null && match[1] === personaId
}

/**
 * Parses raw markdown source into a `DayContent`. Exported so tests (and
 * consumers without Vite glob context) can use the same parser end-to-end.
 */
export function parseDay(raw: string): DayContent {
  const { meta, body } = parseFrontmatter(raw)
  return { ...meta, bodyHtml: renderMarkdown(body) }
}

/**
 * Loads a single day for the given persona. Returns null if the file
 * does not exist (e.g. before Phase F lands real content).
 */
export async function loadDay(personaId: PersonaId, day: number): Promise<DayContent | null> {
  const path = pathFor(personaId, day)
  const loader = sources[path]
  if (!loader) return null
  const raw = await loader()
  return parseDay(raw)
}

/**
 * Lists every day registered for a persona, sorted by day number.
 * Returns metadata only — body is not parsed/rendered.
 */
export async function listDays(personaId: PersonaId): Promise<DayMeta[]> {
  const entries = Object.entries(sources).filter(([path]) => isDayFileForPersona(path, personaId))
  const metas = await Promise.all(
    entries.map(async ([, loader]) => {
      const raw = await loader()
      return parseFrontmatter(raw).meta
    }),
  )
  return metas.sort((a, b) => a.day - b.day)
}
