<script setup lang="ts">
import { ChevronDown } from 'lucide-vue-next'
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import { PERSONAS, isPersonaId, type PersonaId, getPersona } from '@/content/personas'
import { ROUTE_NAMES } from '@/constants'

const route = useRoute()
const router = useRouter()

const activePersonaId = computed<PersonaId | null>(() => {
  const value = route.params['persona']
  return typeof value === 'string' && isPersonaId(value) ? value : null
})

const activePersona = computed(() =>
  activePersonaId.value ? getPersona(activePersonaId.value) : null,
)

function onChange(event: Event): void {
  const target = event.target as HTMLSelectElement
  const value = target.value
  if (!isPersonaId(value)) return
  router.push({ name: ROUTE_NAMES.program, params: { persona: value } })
}
</script>

<template>
  <label
    class="border-border bg-surface text-fg hover:bg-surface-2 relative inline-flex cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-sm"
  >
    <span
      v-if="activePersona"
      aria-hidden="true"
      class="size-2 rounded-full"
      :style="{ backgroundColor: `var(${activePersona.accentVar})` }"
    />
    <span aria-hidden="true" v-else class="bg-fg-subtle size-2 rounded-full" />

    <span class="sr-only">Choose persona</span>
    <select
      :value="activePersonaId ?? ''"
      class="cursor-pointer appearance-none bg-transparent pr-4 outline-none"
      aria-label="Persona"
      @change="onChange"
    >
      <option value="" disabled>Pick a persona</option>
      <option v-for="persona in PERSONAS" :key="persona.id" :value="persona.id">
        {{ persona.label }}
      </option>
    </select>
    <ChevronDown :size="14" aria-hidden="true" class="text-fg-muted pointer-events-none -ml-3" />
  </label>
</template>
