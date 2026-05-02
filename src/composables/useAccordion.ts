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
  /**
   * Returns true if a given day is already marked complete.
   * On initial open / week-change the accordion picks the first day
   * for which this returns false (the user's "next uncompleted day").
   * Falls back to the first day if every day is already complete.
   */
  isCompleted?: (day: number) => boolean
}

/**
 * Single-open accordion state synced with the URL hash.
 *
 * - On mount and when `availableDays` changes (week / persona swap):
 *   honour `#day-N` in the URL if it points to a valid day; otherwise
 *   open the first uncompleted day. If every day is complete, open the
 *   first day. Pass `availableDays = []` to start fully collapsed.
 *
 * - When `setOpen('')` is called (user closes the open day) the
 *   accordion stays closed. Hash changes alone do **not** re-trigger
 *   the default-open logic.
 *
 * - `setOpen(value)` updates both the open state and the URL hash via
 *   `router.replace` (no history entry).
 */
export function useDayAccordion(
  availableDays: Readonly<Ref<readonly number[]>>,
  options: UseDayAccordionOptions = {},
): UseDayAccordionResult {
  const route = useRoute()
  const router = useRouter()
  const open = ref('')

  function pickInitialDay(days: readonly number[]): string {
    if (days.length === 0) return ''

    const hashDay = dayFromHash(route.hash)
    if (hashDay !== null && days.includes(hashDay)) {
      return dayAccordionValue(hashDay)
    }

    const isCompleted = options.isCompleted ?? (() => false)
    const next = days.find((d) => !isCompleted(d)) ?? days[0]
    return next === undefined ? '' : dayAccordionValue(next)
  }

  // Reset to the next-uncompleted (or hash-targeted) day whenever the
  // available day set changes — i.e. the user changed week or persona.
  //
  // If the URL hash points to a day that isn't in the new grouping (e.g.
  // navigating from week 1 to week 2 with `#day-3` still in the URL, or
  // toggling between week and area views), strip the stale hash so it
  // doesn't linger and confuse a subsequent refresh.
  watch(
    availableDays,
    (days) => {
      const hashDay = dayFromHash(route.hash)
      if (hashDay !== null && !days.includes(hashDay) && route.hash.length > 0) {
        void router.replace({ ...route, hash: '' })
      }
      open.value = pickInitialDay(days)
    },
    { immediate: true },
  )

  // Hash watcher only opens a day when the hash *points to one*. An empty
  // hash (caused by the user closing the open day) is a no-op so the
  // accordion stays closed.
  watch(
    () => route.hash,
    (hash) => {
      const hashDay = dayFromHash(hash)
      if (hashDay === null) return
      if (!availableDays.value.includes(hashDay)) return
      open.value = dayAccordionValue(hashDay)
    },
  )

  function setOpen(value: string): void {
    open.value = value
    const targetHash = value.length > 0 ? `#${value}` : ''
    if (route.hash === targetHash) return
    void router.replace({ ...route, hash: targetHash })
  }

  return { open, setOpen }
}
