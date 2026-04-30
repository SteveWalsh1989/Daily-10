<script setup lang="ts">
import { computed } from 'vue'

import type { Persona } from '@/content/personas'
import type { Section } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'

interface Props {
  persona: Persona
  sections: readonly Section[]
  activeIndex: number
}

const props = defineProps<Props>()

const accentStyle = computed(() => ({
  borderColor: `var(${props.persona.accentVar})`,
}))
</script>

<template>
  <nav
    aria-label="Weeks"
    class="-mx-6 flex scroll-pt-6 gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
  >
    <RouterLink
      v-for="(section, index) in sections"
      :key="section.id"
      :to="{
        name: ROUTE_NAMES.programWeek,
        params: { persona: persona.id, weekNum: String(index) },
      }"
      class="border-border text-fg-muted hover:border-border-strong hover:text-fg snap-start rounded-full border px-3 py-1 text-sm whitespace-nowrap transition-colors"
      :class="index === activeIndex ? 'bg-surface-2 text-fg shadow-sm' : undefined"
      :style="index === activeIndex ? accentStyle : undefined"
      :aria-current="index === activeIndex ? 'page' : undefined"
    >
      {{ section.title }}
    </RouterLink>
  </nav>
</template>
