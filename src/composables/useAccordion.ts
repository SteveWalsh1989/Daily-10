import { ref, watch, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const HASH_RE = /^#day-(\d+)$/

export function dayAccordionValue(day: number): string {
  return `day-${day}`
}

function dayFromHash(hash: string): number | null {
  const match = HASH_RE.exec(hash)
  if (!match) return null
  return Number.parseInt(match[1] ?? '', 10)
}

interface UseDayAccordionResult {
  open: Ref<string>
  setOpen: (value: string) => void
}

interface UseDayAccordionOptions {
  // Returns true if a day is complete. The accordion opens the first day
  // for which this returns false ("next uncompleted day"). Falls back to
  // the first day if every day is complete.
  isCompleted?: (day: number) => boolean
  defaultOpen?: boolean
  syncHash?: boolean
}

// Single-open accordion synced with the URL hash. `setOpen('')` keeps
// the accordion closed (no auto-reopen); empty hash never re-triggers
// the default-open logic.
export function useDayAccordion(
  availableDays: Readonly<Ref<readonly number[]>>,
  options: UseDayAccordionOptions = {},
): UseDayAccordionResult {
  const route = useRoute()
  const router = useRouter()
  const open = ref('')
  const syncHash = options.syncHash ?? true

  function pickInitialDay(days: readonly number[]): string {
    if (days.length === 0) return ''

    const hashDay = dayFromHash(route.hash)
    if (syncHash && hashDay !== null && days.includes(hashDay)) {
      return dayAccordionValue(hashDay)
    }
    if (options.defaultOpen === false) return ''

    const isCompleted = options.isCompleted ?? (() => false)
    const next = days.find((d) => !isCompleted(d)) ?? days[0]
    return next === undefined ? '' : dayAccordionValue(next)
  }

  watch(
    availableDays,
    (days) => {
      // Strip stale `#day-N` if the day isn't in the new grouping.
      const hashDay = dayFromHash(route.hash)
      if (syncHash && hashDay !== null && !days.includes(hashDay)) {
        void router.replace({ ...route, hash: '' })
      }
      open.value = pickInitialDay(days)
    },
    { immediate: true },
  )

  // Hash watcher: only react when hash actually points to an available day.
  watch(
    () => route.hash,
    (hash) => {
      if (!syncHash) return
      const hashDay = dayFromHash(hash)
      if (hashDay === null) {
        if (options.defaultOpen === false) open.value = ''
        return
      }
      if (!availableDays.value.includes(hashDay)) return
      open.value = dayAccordionValue(hashDay)
    },
  )

  function setOpen(value: string): void {
    open.value = value
    if (!syncHash) return
    const targetHash = value.length > 0 ? `#${value}` : ''
    if (route.hash === targetHash) return
    void router.replace({ ...route, hash: targetHash })
  }

  return { open, setOpen }
}
