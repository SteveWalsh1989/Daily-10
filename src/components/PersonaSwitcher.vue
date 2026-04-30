<script setup lang="ts">
/**
 * Phase B placeholder. Real implementation lands in Phase C alongside
 * the persona registry (`src/content/personas.ts`) and routing guards.
 *
 * Renders a small disabled-looking pill so the header layout is correct
 * and we can iterate on header spacing without waiting for the registry.
 */
</script>

<template>
  <div
    class="border-border bg-surface text-fg-muted inline-flex items-center gap-2 rounded-full border px-3 py-1 text-sm"
    aria-label="Persona switcher (placeholder)"
  >
    <span aria-hidden="true" class="bg-fg-subtle size-2 rounded-full" />
    <span>Pick a persona</span>
  </div>
</template>
