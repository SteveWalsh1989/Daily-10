import { setActivePinia, createPinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'

import { router } from '@/router'

describe('router guards', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('routes / to home', async () => {
    await router.push('/')
    await router.isReady()
    expect(router.currentRoute.value.name).toBe('home')
  })

  it('accepts a known persona slug', async () => {
    await router.push('/developer')
    expect(router.currentRoute.value.name).toBe('program')
    expect(router.currentRoute.value.params['persona']).toBe('developer')
  })

  it('redirects unknown persona to home', async () => {
    await router.push('/not-a-real-persona')
    expect(router.currentRoute.value.name).toBe('home')
  })

  it('accepts a valid week index for a known persona', async () => {
    await router.push('/qa/week/2')
    expect(router.currentRoute.value.name).toBe('program-week')
    expect(router.currentRoute.value.params['weekNum']).toBe('2')
  })

  it('redirects out-of-range week to default week for that persona', async () => {
    await router.push('/qa/week/99')
    expect(router.currentRoute.value.name).toBe('program-week')
    expect(router.currentRoute.value.params['persona']).toBe('qa')
    expect(router.currentRoute.value.params['weekNum']).toBe('0')
  })

  it('falls through unknown paths to home', async () => {
    await router.push('/totally/unknown/path/here')
    expect(router.currentRoute.value.name).toBe('home')
  })
})
