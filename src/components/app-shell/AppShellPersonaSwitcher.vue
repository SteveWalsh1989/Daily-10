<script setup lang="ts">
import { Check, ChevronDown, Home } from 'lucide-vue-next'
import {
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuPortal,
  DropdownMenuRoot,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from 'reka-ui'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { PERSONAS, getPersona, isPersonaId, type PersonaId } from '@/content/personas'
import { ROUTE_NAMES } from '@/constants'
import { useLastVisitedStore } from '@/stores/last-visited'

/**
 * Persona / track switcher.
 *
 * Built on `reka-ui`'s `DropdownMenu` primitives — handles keyboard nav,
 * focus trap, escape, click-outside, and ARIA wiring for free.
 *
 * Trigger is a flat text button (no pill border) with the active track's
 * accent dot, label, and a chevron. Menu lists "Home" + a separator +
 * every persona with the active one marked.
 */

const route = useRoute()
const router = useRouter()
const lastVisitedStore = useLastVisitedStore()

const activePersonaId = computed<PersonaId | null>(() => {
  const value = route.params['persona']
  return typeof value === 'string' && isPersonaId(value) ? value : null
})

const activePersona = computed(() =>
  activePersonaId.value ? getPersona(activePersonaId.value) : null,
)

const triggerLabel = computed<string>(() => activePersona.value?.label ?? 'Tracks')

function goHome(): void {
  void router.push({ name: ROUTE_NAMES.home })
}

function goToPersona(id: PersonaId): void {
  if (id === activePersonaId.value) return

  const lastVisit = lastVisitedStore.getLastVisit(id)
  if (lastVisit !== null) {
    void router.push({ name: lastVisit.name, params: lastVisit.params })
    return
  }

  // No remembered route — fall through to bare /:persona, which the router
  // guard then normalises to the resolver's default week or area.
  void router.push({ name: ROUTE_NAMES.program, params: { persona: id } })
}
</script>

<template>
  <DropdownMenuRoot>
    <DropdownMenuTrigger
      class="text-fg hover:bg-surface data-[state=open]:bg-surface inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-sm transition-colors focus-visible:outline-none"
    >
      <span
        v-if="activePersona"
        aria-hidden="true"
        class="size-2 rounded-full"
        :style="{ backgroundColor: `var(${activePersona.accentVar})` }"
      />
      <span class="max-w-[10rem] truncate sm:max-w-none">{{ triggerLabel }}</span>
      <ChevronDown
        :size="14"
        aria-hidden="true"
        class="text-fg-muted transition-transform duration-150 data-[state=open]:rotate-180"
      />
    </DropdownMenuTrigger>

    <DropdownMenuPortal>
      <DropdownMenuContent
        :side-offset="8"
        align="end"
        class="border-border bg-surface-2 data-[state=open]:animate-popover-in data-[state=closed]:animate-popover-out z-50 min-w-[12rem] origin-top-right rounded-lg border p-1 shadow-lg"
      >
        <DropdownMenuItem
          class="text-fg data-[highlighted]:bg-surface flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors outline-none"
          @select="goHome"
        >
          <span class="flex w-3.5 shrink-0 items-center justify-center">
            <Home :size="10" aria-hidden="true" class="text-fg-muted" />
          </span>
          <span>Home</span>
        </DropdownMenuItem>

        <DropdownMenuSeparator class="bg-border my-1 h-px" />

        <DropdownMenuItem
          v-for="persona in PERSONAS"
          :key="persona.id"
          :aria-current="persona.id === activePersonaId ? 'page' : undefined"
          class="text-fg data-[highlighted]:bg-surface flex cursor-pointer items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors outline-none"
          @select="goToPersona(persona.id)"
        >
          <span class="flex w-3.5 shrink-0 items-center justify-center">
            <span
              aria-hidden="true"
              class="size-2 rounded-full"
              :style="{ backgroundColor: `var(${persona.accentVar})` }"
            />
          </span>
          <span class="flex-1">{{ persona.label }}</span>
          <Check
            v-if="persona.id === activePersonaId"
            :size="14"
            aria-hidden="true"
            class="text-fg-muted"
          />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenuPortal>
  </DropdownMenuRoot>
</template>
