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

const accentStyle = computed(() => ({
  borderColor: `var(${props.persona.accentVar})`,
}))
</script>

<template>
  <nav
    aria-label="Areas"
    class="-mx-6 flex scroll-pt-6 gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
  >
    <RouterLink
      v-for="area in areas"
      :key="area.id"
      :to="{
        name: ROUTE_NAMES.programArea,
        params: { persona: persona.id, areaSlug: area.id },
      }"
      class="border-border text-fg-muted hover:border-border-strong hover:text-fg snap-start rounded-full border px-3 py-1 text-sm whitespace-nowrap transition-colors"
      :class="area.id === activeId ? 'bg-surface-2 text-fg shadow-sm' : undefined"
      :style="area.id === activeId ? accentStyle : undefined"
      :aria-current="area.id === activeId ? 'page' : undefined"
    >
      {{ area.title }}
      <span class="text-fg-subtle ml-1 text-xs tabular-nums">· {{ area.days.length }}</span>
    </RouterLink>
  </nav>
</template>
