<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

import HomeTipAccordion from '@/components/home/HomeTipAccordion.vue'
import { getDaySources } from '@/content/day-sources'
import { PERSONAS } from '@/content/personas'
import { getSections } from '@/content/sections'
import { ROUTE_NAMES } from '@/constants'
import { accentStyle } from '@/lib/persona-style'
import { useProgressStore } from '@/stores/progress'

const progress = useProgressStore()
const tracks = PERSONAS.map((persona) => ({
  persona,
  example: getDaySources(persona.id).find((lesson) => lesson.featured),
}))

function totalDaysFor(personaId: (typeof PERSONAS)[number]['id']): number {
  return getSections(personaId).reduce((sum, s) => sum + s.days.length, 0)
}
</script>

<template>
  <section class="mx-auto w-full max-w-5xl px-4 py-10 sm:px-6 sm:py-16">
    <h1 class="text-3xl font-semibold tracking-tight sm:text-4xl">Pick your track</h1>
    <p class="text-fg-muted mt-3 max-w-prose text-base sm:text-lg">
      Build a practical Claude workflow one focused lesson at a time. Daily 10 turns ten-minute
      practice sessions into better prompts, sharper judgment, and repeatable habits for your actual
      role.
    </p>
    <p class="text-fg-subtle mt-3 max-w-prose text-sm">
      You'll need a Claude account — Day 0 of any track walks you through it.
    </p>

    <HomeTipAccordion class="mt-6" />

    <ul role="list" class="mt-6 grid gap-4 sm:grid-cols-2">
      <li v-for="{ persona, example } in tracks" :key="persona.id">
        <RouterLink
          :to="{ name: ROUTE_NAMES.program, params: { persona: persona.id } }"
          class="group border-border bg-surface hover:border-border-strong hover:bg-surface-2 flex h-full flex-col rounded-xl border p-6 transition-colors"
        >
          <div class="flex items-center justify-between">
            <span aria-hidden="true" class="size-3 rounded-full" :style="accentStyle(persona)" />
            <span
              v-if="progress.countComplete(persona.id) > 0"
              class="text-fg-muted text-xs tabular-nums"
            >
              {{ progress.countComplete(persona.id) }} / {{ totalDaysFor(persona.id) }}
            </span>
          </div>

          <h2 class="mt-4 text-xl font-semibold tracking-tight">
            {{ persona.label }}
          </h2>
          <p class="text-fg-muted mt-2 text-sm">{{ persona.tagline }}</p>
          <p v-if="example" class="text-fg-muted mt-3 text-sm">Try “{{ example.title }}”</p>

          <span
            class="text-fg-muted group-hover:text-fg mt-auto inline-flex items-center gap-1 pt-6 text-sm font-medium transition-colors"
          >
            Explore lessons
            <ArrowRight
              :size="14"
              aria-hidden="true"
              class="transition-transform group-hover:translate-x-0.5"
            />
          </span>
        </RouterLink>
      </li>
    </ul>
  </section>
</template>
