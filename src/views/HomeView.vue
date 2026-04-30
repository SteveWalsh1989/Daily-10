<script setup lang="ts">
import { ArrowRight } from 'lucide-vue-next'

import { PERSONAS } from '@/content/personas'
import { ROUTE_NAMES } from '@/constants'
</script>

<template>
  <section class="mx-auto w-full max-w-3xl px-6 py-16">
    <h1 class="text-4xl font-semibold tracking-tight">Pick your track</h1>
    <p class="text-fg-muted mt-3 text-lg">
      A 30-day, ~10-minute-a-day practice for getting real value out of AI — written for what you
      actually do.
    </p>

    <ul role="list" class="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li v-for="persona in PERSONAS" :key="persona.id">
        <RouterLink
          :to="{ name: ROUTE_NAMES.program, params: { persona: persona.id } }"
          class="group border-border bg-surface hover:border-border-strong hover:bg-surface-2 block h-full rounded-xl border p-6 transition-colors"
        >
          <span
            aria-hidden="true"
            class="mb-4 inline-block size-3 rounded-full"
            :style="{ backgroundColor: `var(${persona.accentVar})` }"
          />
          <h2 class="text-xl font-semibold tracking-tight">
            {{ persona.label }}
          </h2>
          <p class="text-fg-muted mt-2 text-sm">{{ persona.tagline }}</p>
          <span
            class="text-fg-muted group-hover:text-fg mt-6 inline-flex items-center gap-1 text-sm font-medium transition-colors"
          >
            Start the program
            <ArrowRight :size="14" aria-hidden="true" />
          </span>
        </RouterLink>
      </li>
    </ul>

    <p class="text-fg-subtle mt-10 text-sm">Your progress is stored only in this browser.</p>
  </section>
</template>
