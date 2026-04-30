import { describe, expect, it } from 'vitest'

import { PERSONA_IDS, PERSONAS, getPersona, isPersonaId } from '@/content/personas'

describe('persona registry', () => {
  it('exposes the personas in a stable order', () => {
    expect(PERSONA_IDS).toEqual(['developer', 'product-manager', 'qa', 'product-designer'])
    expect(PERSONAS.map((p) => p.id)).toEqual([...PERSONA_IDS])
  })

  it('every persona declares the required fields', () => {
    for (const persona of PERSONAS) {
      expect(persona.id).toMatch(/^[a-z][a-z0-9-]*$/)
      expect(persona.label.length).toBeGreaterThan(0)
      expect(persona.tagline.length).toBeGreaterThan(0)
      expect(persona.accentVar).toMatch(/^--color-accent-/)
    }
  })

  it('isPersonaId narrows valid ids', () => {
    expect(isPersonaId('developer')).toBe(true)
    expect(isPersonaId('product-manager')).toBe(true)
    expect(isPersonaId('qa')).toBe(true)
    expect(isPersonaId('product-designer')).toBe(true)
    expect(isPersonaId('unknown')).toBe(false)
    expect(isPersonaId('')).toBe(false)
  })

  it('getPersona returns the matching record', () => {
    const dev = getPersona('developer')
    expect(dev.id).toBe('developer')
    expect(dev.accentVar).toBe('--color-accent-developer')
  })
})
