import { ref, watch, type Ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

const HASH_RE = /^#day-(\d+)$/

/**
 * Builds an accordion-value string for a given day. Keeps URL hash and
 * accordion state aligned via a single canonical format.
 */
export function dayAccordionValue(day: number): string {
  return `day-${day}`
}

function dayFromHash(hash: string): number | null {
  const match = HASH_RE.exec(hash)
  if (!match) return null
  return Number.parseInt(match[1] ?? '', 10)
}

interface UseDayAccordionResult {
  /** Currently-open accordion value (`day-3`) or empty string for none. */
  open: Ref<string>
  /** Update both the accordion state and the URL hash. */
  setOpen: (value: string) => void
}

/**
 * Single-open accordion state synced with the URL hash.
 *
 * - On mount and when `availableDays` changes, reads `#day-N` from the URL
 *   if it points to one of the available days; otherwise opens the first
 *   day. Pass `availableDays = []` to start fully collapsed.
 * - Calling `setOpen(value)` updates both the open state and the URL hash
 *   via `router.replace` (no history entry — back/forward works as
 *   expected). Pass an empty string to collapse.
 */
export function useDayAccordion(
  availableDays: Readonly<Ref<readonly number[]>>,
): UseDayAccordionResult {
  const route = useRoute()
  const router = useRouter()
  const open = ref('')

  const sync = (): void => {
    const days = availableDays.value
    if (days.length === 0) {
      open.value = ''
      return
    }
    const hashDay = dayFromHash(route.hash)
    if (hashDay !== null && days.includes(hashDay)) {
      open.value = dayAccordionValue(hashDay)
      return
    }
    const first = days[0]
    open.value = first === undefined ? '' : dayAccordionValue(first)
  }

  watch([() => route.hash, availableDays], sync, { immediate: true })

  function setOpen(value: string): void {
    open.value = value
    const targetHash = value.length > 0 ? `#${value}` : ''
    if (route.hash === targetHash) return
    void router.replace({ ...route, hash: targetHash })
  }

  return { open, setOpen }
}
