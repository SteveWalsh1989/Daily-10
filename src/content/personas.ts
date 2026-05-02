/**
 * Persona registry.
 *
 * Adding a new persona is a content task: add an entry here, create the
 * matching folder under `src/content/<id>/` (with `meta.ts` + `day-NN.md`
 * files), and the router/UI pick it up automatically.
 *
 * The accent values are CSS custom properties that resolve at runtime via
 * Tailwind v4's `@theme` block in `src/assets/main.css`.
 */

export const PERSONA_IDS = ['developer', 'product-manager', 'product-designer', 'qa'] as const

export type PersonaId = (typeof PERSONA_IDS)[number]

export interface Persona {
  readonly id: PersonaId
  readonly label: string
  readonly tagline: string
  /** CSS custom property name (e.g. `--color-accent-developer`). */
  readonly accentVar: string
  /**
   * The fixed set of `focus` values allowed in this persona's day frontmatter.
   * Drives the area-view pill nav. Validated at content-load time —
   * see `validateFocus` in `src/lib/content.ts`.
   *
   * Six categories are shared across every persona; the seventh is the
   * role-specific bucket (Implementation, Planning, or Testing & Debugging).
   * Adding a new value here without a corresponding day file is harmless;
   * adding a `focus` value to a day file that isn't in this list throws.
   */
  readonly categories: readonly string[]
}

const SHARED_CATEGORIES = [
  'Foundations',
  'Context',
  'Tools',
  'Quality',
  'Communication',
  'Delivery',
] as const

export const PERSONAS: readonly Persona[] = [
  {
    id: 'developer',
    label: 'Software Developer',
    tagline: 'From chatting with Claude to shipping with Claude Code.',
    accentVar: '--color-accent-developer',
    categories: [...SHARED_CATEGORIES, 'Implementation'],
  },
  {
    id: 'product-manager',
    label: 'Product Manager',
    tagline: 'Claude for research, specs, and the work behind the work.',
    accentVar: '--color-accent-pm',
    categories: [...SHARED_CATEGORIES, 'Planning'],
  },
  {
    id: 'product-designer',
    label: 'Product Designer',
    tagline: 'Claude for research, critique, prototypes, and handoff.',
    accentVar: '--color-accent-designer',
    categories: [...SHARED_CATEGORIES, 'Planning'],
  },
  {
    id: 'qa',
    label: 'QA',
    tagline: 'Claude-augmented testing — verify, observe, automate.',
    accentVar: '--color-accent-qa',
    categories: [...SHARED_CATEGORIES, 'Testing & Debugging'],
  },
] as const

const PERSONA_INDEX: ReadonlyMap<PersonaId, Persona> = new Map(PERSONAS.map((p) => [p.id, p]))

export function isPersonaId(value: string): value is PersonaId {
  return (PERSONA_IDS as readonly string[]).includes(value)
}

export function getPersona(id: PersonaId): Persona {
  const persona = PERSONA_INDEX.get(id)
  if (!persona) {
    // Should be unreachable given the type system, but defensive for runtime.
    throw new Error(`Unknown persona id: ${id}`)
  }
  return persona
}
