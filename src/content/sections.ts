import { sections as developerSections } from '@/content/developer/meta'
import type { PersonaId } from '@/content/personas'
import { sections as productDesignerSections } from '@/content/product-designer/meta'
import { sections as productManagerSections } from '@/content/product-manager/meta'
import { sections as qaSections } from '@/content/qa/meta'
import { DEFAULT_SECTIONS, type Section } from '@/content/section-defaults'
import { computeAreas, getDayMetas } from '@/lib/content'

export { DEFAULT_SECTIONS, type Section }

/**
 * Section grouping for the week pills.
 *
 * Each persona's `meta.ts` declares its own `sections` array. Today they
 * all reuse `DEFAULT_SECTIONS`, but a persona can diverge (different week
 * count, different titles, additional sections) without touching this
 * module or any consumer.
 */
const PERSONA_SECTIONS: Record<PersonaId, readonly Section[]> = {
  developer: developerSections,
  'product-manager': productManagerSections,
  'product-designer': productDesignerSections,
  qa: qaSections,
}

export function getSections(personaId: PersonaId): readonly Section[] {
  return PERSONA_SECTIONS[personaId]
}

export function getSectionByIndex(personaId: PersonaId, weekNum: number): Section | null {
  const sections = getSections(personaId)
  return sections[weekNum] ?? null
}

export function getSectionCount(personaId: PersonaId): number {
  return getSections(personaId).length
}

/**
 * Areas (auto-derived from each day's `focus` tag) for the area-view
 * pill nav. Mirrors `getSections` shape so downstream components stay
 * agnostic about which axis they're rendering.
 *
 * Async because day metadata lives in markdown frontmatter loaded via
 * Vite's `import.meta.glob`. The result is cached per persona inside
 * `getDayMetas`, so repeat calls during a session are cheap.
 */
export async function getAreas(personaId: PersonaId): Promise<readonly Section[]> {
  const metas = await getDayMetas(personaId)
  return computeAreas(metas)
}
