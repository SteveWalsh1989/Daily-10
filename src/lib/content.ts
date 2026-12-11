import { getDaySource, getDaySources } from '@/content/day-sources'
import { applyContentVariables } from '@/content/content-variables'
import { getPersona, type PersonaId } from '@/content/personas'
import type { DaySource, LessonStrand, Section } from '@/content/section-defaults'
import { extractLessonPreview, renderMarkdown } from '@/lib/markdown'

export interface DayMeta {
  readonly day: number
  readonly source: string
  readonly title: string
  readonly estimatedMinutes: number
  readonly focus: string
  readonly reviewedAt: string
  readonly tags?: readonly string[]
  readonly strands?: readonly LessonStrand[]
}

export interface DayContent extends DayMeta {
  readonly bodyHtml: string
}

interface RawDay {
  readonly meta: RawDayMeta
  readonly body: string
}

type RawDayMeta = Pick<DayMeta, 'title' | 'estimatedMinutes' | 'focus'> & {
  readonly day?: number
}

const sources = import.meta.glob<string>('@/content/*/*.md', {
  query: '?raw',
  import: 'default',
})

const FRONTMATTER_RE = /^---\n([\s\S]*?)\n---\n?([\s\S]*)$/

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
  return { meta: validateRawMeta(fields), body: (body ?? '').trimStart() }
}

function validateRawMeta(fields: Record<string, string | number>): RawDayMeta {
  const day = fields['day']
  const title = fields['title']
  const estimatedMinutes = fields['estimatedMinutes']
  const focus = fields['focus']
  if (day !== undefined && (typeof day !== 'number' || !Number.isInteger(day) || day < 0)) {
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
  const meta = { title, estimatedMinutes, focus }
  return typeof day === 'number' ? { ...meta, day } : meta
}

function pathFor(personaId: PersonaId, source: string): string {
  return `/src/content/${personaId}/${source}.md`
}

function dayMetaFromFrontmatter(meta: RawDayMeta): DayMeta {
  if (meta.day === undefined) {
    throw new TypeError(`Invalid frontmatter: 'day' must be a non-negative integer, got undefined`)
  }
  return { ...meta, day: meta.day, source: `day-${meta.day}`, reviewedAt: '1970-01-01' }
}

// Persona-agnostic: only validates shape. Category-membership lives in
// `validateFocus` and is called by `loadDay` / `listDays`.
export function parseDay(raw: string): DayContent {
  const { meta, body } = parseFrontmatter(raw)
  return { ...dayMetaFromFrontmatter(meta), bodyHtml: renderMarkdown(body) }
}

// Throws on mismatch so typos or cross-persona copy-paste fail at load
// time rather than silently producing a phantom one-day area.
export function validateFocus(meta: DayMeta, personaId: PersonaId): void {
  const allowed = getPersona(personaId).categories
  if (!allowed.includes(meta.focus)) {
    throw new TypeError(
      `Invalid lesson metadata: 'focus' must be one of ${allowed.join(', ')} for persona '${personaId}', got '${meta.focus}' on day ${meta.day}`,
    )
  }
}

function stripFrontmatter(raw: string): string {
  const match = FRONTMATTER_RE.exec(raw)
  return (match ? (match[2] ?? '') : raw).trimStart()
}

function dayMetaFromDaySource(daySource: DaySource): DayMeta {
  const meta = {
    day: daySource.day,
    source: daySource.source,
    title: daySource.title,
    estimatedMinutes: daySource.estimatedMinutes,
    focus: daySource.focus,
    reviewedAt: daySource.reviewedAt,
  }

  return {
    ...meta,
    ...(daySource.tags === undefined ? {} : { tags: daySource.tags }),
    ...(daySource.strands === undefined ? {} : { strands: daySource.strands }),
  }
}

async function loadDayBody(personaId: PersonaId, source: string): Promise<string | null> {
  const loader = sources[pathFor(personaId, source)]
  if (!loader) return null
  return applyContentVariables(stripFrontmatter(await loader()))
}

export async function loadDayPreview(
  personaId: PersonaId,
  source: string,
  promptKind?: 'prompt' | 'followup',
  promptIndex = 0,
): Promise<{ takeaway: string; prompt: string } | null> {
  const body = await loadDayBody(personaId, source)
  return body === null ? null : extractLessonPreview(body, promptKind, promptIndex)
}

export async function loadDay(personaId: PersonaId, day: number): Promise<DayContent | null> {
  const daySource = getDaySource(personaId, day)
  if (daySource === null) return null

  const body = await loadDayBody(personaId, daySource.source)
  if (body === null) return null
  const content = {
    ...dayMetaFromDaySource(daySource),
    bodyHtml: renderMarkdown(body),
  }
  validateFocus(content, personaId)
  return content
}

export async function listDays(personaId: PersonaId): Promise<DayMeta[]> {
  const entries = getDaySources(personaId)
  const metas = entries.map((daySource) => {
    const path = pathFor(personaId, daySource.source)
    const loader = sources[path]
    if (!loader) {
      throw new Error(`Missing content source: ${path}`)
    }
    const meta = dayMetaFromDaySource(daySource)
    validateFocus(meta, personaId)
    return meta
  })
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

interface DaySearchOptions {
  readonly query: string
  readonly strands?: readonly LessonStrand[]
}

function normalizeSearchValue(value: string): string {
  return value
    .toLowerCase()
    .replace(/[._-]+/g, ' ')
    .trim()
}

function includesEveryTerm(searchable: string, terms: readonly string[]): boolean {
  return terms.every((term) => searchable.includes(term))
}

export function searchDayMetas<Lesson extends DayMeta & { readonly summary?: string }>(
  metas: readonly Lesson[],
  { query, strands = [] }: DaySearchOptions,
): readonly Lesson[] {
  const terms = normalizeSearchValue(query).split(/\s+/).filter(Boolean)

  return metas.filter((meta) => {
    if (strands.length > 0) {
      const metaStrands = new Set(meta.strands ?? [])
      if (!strands.every((strand) => metaStrands.has(strand))) return false
    }

    if (terms.length === 0) return query.trim().length === 0

    const searchable = normalizeSearchValue(
      [
        meta.title,
        meta.summary ?? '',
        meta.focus,
        meta.source,
        meta.reviewedAt,
        ...(meta.tags ?? []),
        ...(meta.strands ?? []),
      ].join(' '),
    )
    return includesEveryTerm(searchable, terms)
  })
}
