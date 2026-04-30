<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'

import { resolveDefaultWeek } from '@/composables/useDefaultWeek'
import { getPersona, isPersonaId, type PersonaId } from '@/content/personas'
import { getSections } from '@/content/sections'

/**
 * Phase C placeholder. Renders the resolved persona + week so we can verify
 * routing/guards work end-to-end. Phase E will replace the body with
 * `WeekPills` + `DayAccordion`.
 */

const route = useRoute()

const personaId = computed<PersonaId | null>(() => {
  const param = route.params['persona']
  const value = typeof param === 'string' ? param : null
  return value !== null && isPersonaId(value) ? value : null
})

const persona = computed(() => (personaId.value ? getPersona(personaId.value) : null))

const sections = computed(() => (personaId.value ? getSections(personaId.value) : []))

const weekNum = computed<number>(() => {
  const param = route.params['weekNum']
  if (typeof param === 'string' && /^\d+$/.test(param)) {
    return Number.parseInt(param, 10)
  }
  return personaId.value ? resolveDefaultWeek(personaId.value) : 0
})

const activeSection = computed(() => sections.value[weekNum.value] ?? null)
</script>

<template>
  <section v-if="persona" class="mx-auto w-full max-w-3xl px-6 py-12">
    <div class="flex items-center gap-3">
      <span
        aria-hidden="true"
        class="size-3 rounded-full"
        :style="{ backgroundColor: `var(${persona.accentVar})` }"
      />
      <h1 class="text-2xl font-semibold tracking-tight">
        {{ persona.label }}
      </h1>
    </div>
    <p class="text-fg-muted mt-2">{{ persona.tagline }}</p>

    <nav aria-label="Weeks" class="mt-8 flex flex-wrap gap-2">
      <RouterLink
        v-for="(section, index) in sections"
        :key="section.id"
        :to="{
          name: 'program-week',
          params: { persona: persona.id, weekNum: String(index) },
        }"
        class="border-border text-fg-muted hover:border-border-strong hover:text-fg rounded-full border px-3 py-1 text-sm"
        :class="{
          'bg-surface-2 text-fg shadow-sm': index === weekNum,
        }"
        :style="index === weekNum ? { borderColor: `var(${persona.accentVar})` } : undefined"
      >
        {{ section.title }}
      </RouterLink>
    </nav>

    <div v-if="activeSection" class="border-border bg-surface mt-8 rounded-xl border p-6">
      <p class="text-fg-muted text-sm">
        Active week: <strong class="text-fg">{{ activeSection.title }}</strong> —
        {{ activeSection.days.length }} day(s)
      </p>
      <p class="text-fg-subtle mt-3 text-sm">Phase E will render the day accordion here.</p>
    </div>
  </section>
</template>
