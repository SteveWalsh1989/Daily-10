import { setActivePinia, createPinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'

import { STORAGE_KEYS } from '@/constants'
import { router } from '@/router'

describe('router guards', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('routes / to home', async () => {
    await router.push('/')
    await router.isReady()
    expect(router.currentRoute.value.name).toBe('home')
  })

  it('routes /settings to the settings page before persona matching', async () => {
    await router.push('/settings')
    expect(router.currentRoute.value.name).toBe('settings')
  })

  it('opens the lesson library at the track URL', async () => {
    await router.push('/developer')
    expect(router.currentRoute.value.name).toBe('program')
    expect(router.currentRoute.value.params['persona']).toBe('developer')
  })

  it('opens the library when the saved lesson grouping is category', async () => {
    localStorage.setItem(STORAGE_KEYS.viewMode, 'area')

    await router.push('/qa')
    expect(router.currentRoute.value.name).toBe('program')
    expect(router.currentRoute.value.params['persona']).toBe('qa')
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

  it('accepts a valid area slug for a known persona', async () => {
    await router.push('/developer/area/foundations')
    expect(router.currentRoute.value.name).toBe('program-area')
    expect(router.currentRoute.value.params['areaSlug']).toBe('foundations')
  })

  it('redirects unknown area slug to default area for that persona', async () => {
    await router.push('/developer/area/not-a-real-area')
    expect(router.currentRoute.value.name).toBe('program-area')
    expect(router.currentRoute.value.params['persona']).toBe('developer')
    // Default area resolves to a real slug.
    const slug = router.currentRoute.value.params['areaSlug']
    expect(typeof slug).toBe('string')
    expect((slug as string).length).toBeGreaterThan(0)
  })

  it('falls through unknown paths to home', async () => {
    await router.push('/totally/unknown/path/here')
    expect(router.currentRoute.value.name).toBe('home')
  })
})
