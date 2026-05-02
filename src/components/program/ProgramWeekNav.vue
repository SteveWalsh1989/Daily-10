<script setup lang="ts">
import { computed } from 'vue'

import type { Persona } from '@/content/personas'
import type { Section } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'
import { accentStyle } from '@/lib/persona-style'

interface Props {
  persona: Persona
  sections: readonly Section[]
  activeIndex: number
}

const props = defineProps<Props>()

const activeStyle = computed(() => accentStyle(props.persona, 'border'))
</script>

<template>
  <nav aria-label="Weeks" class="flex flex-wrap gap-2">
    <RouterLink
      v-for="(section, index) in sections"
      :key="section.id"
      :to="{
        name: ROUTE_NAMES.programWeek,
        params: { persona: persona.id, weekNum: String(index) },
      }"
      class="border-border bg-surface/60 text-fg-muted hover:border-border-strong hover:bg-surface-2 hover:text-fg rounded-lg border px-3 py-2 text-sm leading-none whitespace-nowrap transition-colors"
      :class="index === activeIndex ? 'text-fg shadow-sm' : undefined"
      :style="index === activeIndex ? activeStyle : undefined"
      :aria-current="index === activeIndex ? 'page' : undefined"
    >
      {{ section.title }}
    </RouterLink>
  </nav>
</template>
