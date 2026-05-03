// Adding a persona: add an entry here + matching `src/content/<id>/`
// folder with semantic markdown files and a `personas-content-*` module.
// Register its content module in `src/content/personas-content.ts`.

export const PERSONA_IDS = ['developer', 'product-manager', 'product-designer', 'qa'] as const

export type PersonaId = (typeof PERSONA_IDS)[number]

export interface Persona {
  readonly id: PersonaId
  readonly label: string
  readonly tagline: string
  // CSS custom property (e.g. `--color-accent-developer`).
  readonly accentVar: string
  // Allowed `focus` values for this persona's lesson metadata — drives
  // the category pill nav and is enforced by `validateFocus`.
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
  if (!persona) throw new Error(`Unknown persona id: ${id}`)
  return persona
}
