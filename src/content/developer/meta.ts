import { DEFAULT_SECTIONS, type Section } from '@/content/section-defaults'

/**
 * Developer track meta.
 *
 * `sections` is the source of truth for week-pill grouping. Today this
 * mirrors `DEFAULT_SECTIONS` (Setup + Week 1–5 covering days 0–30). Once
 * a persona's arc diverges from the default — different week boundaries,
 * different titles, an "Advanced" bonus section — override `sections`
 * here without touching the router or accordion.
 */
export const sections: readonly Section[] = DEFAULT_SECTIONS

export const intro = 'From chatting with AI to shipping with Claude Code — for working developers.'
