import { createPinia, setActivePinia } from 'pinia'
import { beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'

import { STORAGE_KEYS } from '@/constants'
import { useProgressStore } from '@/stores/progress'

describe('useProgressStore', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    localStorage.clear()
  })

  it('starts with an empty array per persona', () => {
    const progress = useProgressStore()
    expect(progress.getDays('developer')).toEqual([])
    expect(progress.getDays('product-manager')).toEqual([])
    expect(progress.getDays('qa')).toEqual([])
  })

  it('toggle adds and removes days, keeping the list sorted', () => {
    const progress = useProgressStore()
    progress.toggle('developer', 3)
    progress.toggle('developer', 1)
    progress.toggle('developer', 2)
    expect(progress.getDays('developer')).toEqual([1, 2, 3])
    progress.toggle('developer', 2)
    expect(progress.getDays('developer')).toEqual([1, 3])
  })

  it('isComplete reflects toggle state', () => {
    const progress = useProgressStore()
    expect(progress.isComplete('qa', 5)).toBe(false)
    progress.toggle('qa', 5)
    expect(progress.isComplete('qa', 5)).toBe(true)
  })

  it('countComplete equals the length of the day list', () => {
    const progress = useProgressStore()
    progress.toggle('developer', 0)
    progress.toggle('developer', 1)
    progress.toggle('developer', 2)
    expect(progress.countComplete('developer')).toBe(3)
  })

  it('reset clears only the targeted persona', () => {
    const progress = useProgressStore()
    progress.toggle('developer', 1)
    progress.toggle('qa', 7)
    progress.reset('developer')
    expect(progress.getDays('developer')).toEqual([])
    expect(progress.getDays('qa')).toEqual([7])
  })

  it('nextUncompletedDay returns the first incomplete candidate', () => {
    const progress = useProgressStore()
    progress.toggle('product-manager', 1)
    progress.toggle('product-manager', 2)
    expect(progress.nextUncompletedDay('product-manager', [1, 2, 3, 4])).toBe(3)
  })

  it('nextUncompletedDay returns null when all are complete', () => {
    const progress = useProgressStore()
    progress.toggle('product-manager', 0)
    progress.toggle('product-manager', 1)
    expect(progress.nextUncompletedDay('product-manager', [0, 1])).toBeNull()
  })

  it('persists to the documented storage key', async () => {
    const progress = useProgressStore()
    progress.toggle('developer', 1)
    await nextTick()
    const raw = localStorage.getItem(STORAGE_KEYS.progress)
    expect(raw).not.toBeNull()
    expect(raw).toContain('"developer"')
    expect(raw).toContain('1')
  })
})
