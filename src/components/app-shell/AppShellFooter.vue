<script setup lang="ts">
const REPO_URL = 'https://github.com/SteveWalsh1989/Daily-10'
</script>

<template>
  <footer class="border-border mt-24 border-t">
    <div
      class="text-fg-muted mx-auto flex max-w-5xl flex-col gap-2 px-6 py-6 text-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <p>Your progress is stored only in this browser.</p>
      <a :href="REPO_URL" target="_blank" rel="noopener noreferrer" class="hover:text-fg">
        GitHub →
      </a>
    </div>
  </footer>
</template>
