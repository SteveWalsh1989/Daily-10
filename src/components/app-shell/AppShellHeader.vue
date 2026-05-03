<script setup lang="ts">
import { Settings2 } from 'lucide-vue-next'
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import AppShellPersonaSwitcher from '@/components/app-shell/AppShellPersonaSwitcher.vue'
import UiTooltip from '@/components/ui/UiTooltip.vue'
import { isPersonaId, type PersonaId } from '@/content/personas'
import { ROUTE_NAMES } from '@/constants'

const route = useRoute()

const activePersonaId = computed<PersonaId | null>(() => {
  const value = route.params['persona']
  return typeof value === 'string' && isPersonaId(value) ? value : null
})

const settingsRoute = computed(() => ({
  name: ROUTE_NAMES.settings,
  query: {
    returnTo: route.fullPath,
    ...(activePersonaId.value === null
      ? {}
      : {
          persona: activePersonaId.value,
          section: 'prompts',
        }),
  },
}))
</script>

<template>
  <header class="border-border bg-page/85 sticky top-0 z-50 border-b backdrop-blur">
    <div
      class="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:gap-4 sm:px-6"
    >
      <div class="flex min-w-0 items-baseline gap-3">
        <RouterLink
          :to="{ name: ROUTE_NAMES.home }"
          class="text-lg font-semibold tracking-tight whitespace-nowrap"
        >
          The Daily 10
        </RouterLink>
        <p class="text-fg-muted hidden text-sm sm:block">
          Ten minutes a day to do better work with Claude.
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-1">
        <AppShellPersonaSwitcher />
        <UiTooltip text="Settings">
          <RouterLink
            :to="settingsRoute"
            class="border-border text-fg-muted hover:border-border-strong hover:text-fg focus-visible:ring-border-strong inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none"
            aria-label="Settings"
          >
            <Settings2 :size="15" aria-hidden="true" />
          </RouterLink>
        </UiTooltip>
      </div>
    </div>
  </header>
</template>
