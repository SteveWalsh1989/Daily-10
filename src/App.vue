<script setup lang="ts">
/**
 * App.vue — root shell.
 *
 * Phase C: header + footer + <router-view />. The router resolves to
 * HomeView at `/` and ProgramView at `/:persona` and `/:persona/week/:n`.
 */
import AppFooter from '@/components/AppFooter.vue'
import AppHeader from '@/components/AppHeader.vue'
</script>

<template>
  <div class="bg-page text-fg flex min-h-screen flex-col">
    <AppHeader />
    <main class="w-full flex-1">
      <RouterView />
    </main>
    <AppFooter />
  </div>
</template>
