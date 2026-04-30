<script setup lang="ts">
import AppShellPersonaSwitcher from '@/components/app-shell/AppShellPersonaSwitcher.vue'
import AppShellThemeToggle from '@/components/app-shell/AppShellThemeToggle.vue'
import { ROUTE_NAMES } from '@/constants'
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
        <AppShellThemeToggle />
      </div>
    </div>
  </header>
</template>
