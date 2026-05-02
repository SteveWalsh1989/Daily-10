import { sections as developerSections } from '@/content/developer/meta'
import type { PersonaId } from '@/content/personas'
import { sections as productDesignerSections } from '@/content/product-designer/meta'
import { sections as productManagerSections } from '@/content/product-manager/meta'
import { sections as qaSections } from '@/content/qa/meta'
import { DEFAULT_SECTIONS, type Section } from '@/content/section-defaults'
import { computeAreas, getDayMetas } from '@/lib/content'

export { DEFAULT_SECTIONS, type Section }

// Each persona's `meta.ts` owns its own sections; this just routes to them.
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

// Auto-derived from `focus` tags. Same shape as `getSections` so downstream
// components don't care which axis they're rendering. `getDayMetas` caches
// the underlying frontmatter parse.
export async function getAreas(personaId: PersonaId): Promise<readonly Section[]> {
  const metas = await getDayMetas(personaId)
  return computeAreas(metas)
}
