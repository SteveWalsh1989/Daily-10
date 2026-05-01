<script setup lang="ts">
import { computed } from 'vue'

import type { Persona } from '@/content/personas'
import type { Section } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'

interface Props {
  persona: Persona
  /** Areas (auto-derived from `focus` tags). Same shape as week sections. */
  areas: readonly Section[]
  activeId: string | null
}

const props = defineProps<Props>()

const activeStyle = computed(() => ({
  backgroundColor: `color-mix(in oklch, var(${props.persona.accentVar}) 14%, var(--color-surface))`,
  borderColor: `color-mix(in oklch, var(${props.persona.accentVar}) 58%, var(--color-border))`,
}))
</script>

<template>
  <nav aria-label="Areas" class="flex flex-wrap gap-2">
    <RouterLink
      v-for="area in areas"
      :key="area.id"
      :to="{
        name: ROUTE_NAMES.programArea,
        params: { persona: persona.id, areaSlug: area.id },
      }"
      class="border-border bg-surface/60 text-fg-muted hover:border-border-strong hover:bg-surface-2 hover:text-fg rounded-lg border px-3 py-2 text-sm leading-none whitespace-nowrap transition-colors"
      :class="area.id === activeId ? 'text-fg shadow-sm' : undefined"
      :style="area.id === activeId ? activeStyle : undefined"
      :aria-current="area.id === activeId ? 'page' : undefined"
    >
      {{ area.title }}
      <span class="text-fg-subtle ml-1 text-xs tabular-nums">{{ area.days.length }}</span>
    </RouterLink>
  </nav>
</template>
