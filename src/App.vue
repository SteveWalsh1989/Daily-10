<script setup lang="ts">
import { Analytics } from '@vercel/analytics/vue'
import { TooltipProvider } from 'reka-ui'

import AppShellFooter from '@/components/app-shell/AppShellFooter.vue'
import AppShellHeader from '@/components/app-shell/AppShellHeader.vue'
</script>

<template>
  <TooltipProvider :delay-duration="400" :skip-delay-duration="100">
    <a
      href="#main"
      class="focus:bg-surface-2 focus:text-fg sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[100] focus:rounded-md focus:px-3 focus:py-2 focus:text-sm focus:shadow-md focus:ring-2 focus:ring-offset-2 focus:outline-none"
    >
      Skip to content
    </a>
    <div class="bg-page text-fg flex min-h-screen flex-col">
      <AppShellHeader />
      <main id="main" class="w-full flex-1" tabindex="-1">
        <RouterView v-slot="{ Component, route }">
          <KeepAlive include="LessonIndexView">
            <component :is="Component" :key="String(route.params.persona ?? route.name)" />
          </KeepAlive>
        </RouterView>
      </main>
      <AppShellFooter />
    </div>
    <Analytics />
  </TooltipProvider>
</template>
