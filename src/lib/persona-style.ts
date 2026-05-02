import type { CSSProperties } from 'vue'

import type { Persona } from '@/content/personas'

type AccentChannel = 'background' | 'border' | 'fill'

// Centralised so all "paint with the persona's accent" sites share one
// pattern. Use 'fill' when both background and border should match (e.g.
// the day-complete button); 'background' or 'border' for single-channel.
export function accentStyle(
  persona: Persona,
  channel: AccentChannel = 'background',
): CSSProperties {
  const value = `var(${persona.accentVar})`
  if (channel === 'border') return { borderColor: value }
  if (channel === 'fill') return { backgroundColor: value, borderColor: value }
  return { backgroundColor: value }
}
