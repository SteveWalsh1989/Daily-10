<script setup lang="ts">
/**
 * App.vue — root shell.
 *
 * Phase C: header + footer + <router-view />. The router resolves to
 * HomeView at `/` and ProgramView at `/:persona` and `/:persona/week/:n`.
 *
 * Wrapped in `TooltipProvider` so any `Tooltip` anywhere in the tree
 * inherits the same delay/skip-delay timings.
 */
import { TooltipProvider } from 'reka-ui'

import AppShellFooter from '@/components/app-shell/AppShellFooter.vue'
import AppShellHeader from '@/components/app-shell/AppShellHeader.vue'
</script>

<template>
  <TooltipProvider :delay-duration="400" :skip-delay-duration="100">
    <div class="bg-page text-fg flex min-h-screen flex-col">
      <AppShellHeader />
      <main class="w-full flex-1">
        <RouterView />
      </main>
      <AppShellFooter />
    </div>
  </TooltipProvider>
</template>
