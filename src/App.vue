<script setup lang="ts">
/**
 * App.vue — root shell.
 *
 * Phase B: header + footer + a placeholder body. The router-view + persona
 * pages land in Phase C. Until then, the body is a friendly placeholder
 * so the dev server has something to render.
 */
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <div class="bg-page text-fg flex min-h-screen flex-col">
    <AppHeader />
    <main class="mx-auto w-full max-w-3xl flex-1 px-6 py-16">
      <h1 class="text-3xl font-semibold tracking-tight">Welcome to The Daily 10</h1>
      <p class="text-fg-muted mt-2">
        A 30-day, ~10-minute-a-day practice for getting real value out of AI.
      </p>
      <p class="text-fg-subtle mt-8 text-sm">
        Phase B in place: header, theme toggle, and footer are live. Persona cards and the program
        view land in Phase C.
      </p>
    </main>
    <AppFooter />
  </div>
</template>
