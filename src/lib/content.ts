import { getPersona, type PersonaId } from '@/content/personas'
import type { Section } from '@/content/section-defaults'
import { renderMarkdown } from '@/lib/markdown'

export interface DayMeta {
  readonly day: number
  readonly title: string
  readonly estimatedMinutes: number
  readonly focus: string
}

export interface DayContent extends DayMeta {
  readonly bodyHtml: string
}

interface RawDay {
  readonly meta: DayMeta
  readonly body: string
}

const sources = import.meta.glob<string>('@/content/*/day-*.md', {
  query: '?raw',
  import: 'default',
})

const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/
const DAY_FILE_RE = /\/content\/([^/]+)\/day-(\d{2})\.md$/

// Tiny YAML subset: `key: value` with optional quotes; numbers parsed as numbers.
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

// Persona-agnostic: only validates shape. Category-membership lives in
// `validateFocus` and is called by `loadDay` / `listDays`.
export function parseDay(raw: string): DayContent {
  const { meta, body } = parseFrontmatter(raw)
  return { ...meta, bodyHtml: renderMarkdown(body) }
}

// Throws on mismatch so typos or cross-persona copy-paste fail at load
// time rather than silently producing a phantom one-day area.
export function validateFocus(meta: DayMeta, personaId: PersonaId): void {
  const allowed = getPersona(personaId).categories
  if (!allowed.includes(meta.focus)) {
    throw new Error(
      `Invalid focus '${meta.focus}' on day ${meta.day} of '${personaId}'. ` +
        `Allowed values for this persona: ${allowed.join(', ')}.`,
    )
  }
}

export async function loadDay(personaId: PersonaId, day: number): Promise<DayContent | null> {
  const path = pathFor(personaId, day)
  const loader = sources[path]
  if (!loader) return null
  const raw = await loader()
  const content = parseDay(raw)
  validateFocus(content, personaId)
  return content
}

export async function listDays(personaId: PersonaId): Promise<DayMeta[]> {
  const entries = Object.entries(sources).filter(([path]) => isDayFileForPersona(path, personaId))
  const metas = await Promise.all(
    entries.map(async ([, loader]) => {
      const raw = await loader()
      const meta = parseFrontmatter(raw).meta
      validateFocus(meta, personaId)
      return meta
    }),
  )
  return metas.sort((a, b) => a.day - b.day)
}

// Memoised so router guards / area resolvers don't re-parse on every nav.
const dayMetasCache = new Map<PersonaId, Promise<readonly DayMeta[]>>()

export function getDayMetas(personaId: PersonaId): Promise<readonly DayMeta[]> {
  let cached = dayMetasCache.get(personaId)
  if (cached === undefined) {
    cached = listDays(personaId)
    dayMetasCache.set(personaId, cached)
  }
  return cached
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
}

// Areas are ordered by first focus appearance so foundational areas
// (Foundations, Context) surface near the start of the pill strip.
export function computeAreas(metas: readonly DayMeta[]): readonly Section[] {
  const order: string[] = []
  const groups = new Map<string, number[]>()
  for (const meta of metas) {
    const days = groups.get(meta.focus)
    if (days === undefined) {
      order.push(meta.focus)
      groups.set(meta.focus, [meta.day])
    } else {
      days.push(meta.day)
    }
  }
  return order.map<Section>((focus) => {
    const days = groups.get(focus) ?? []
    return {
      id: slugify(focus),
      title: focus,
      days: [...days].sort((a, b) => a - b),
    }
  })
}
