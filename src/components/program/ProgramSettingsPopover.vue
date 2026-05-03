<script setup lang="ts">
import { Settings2, X } from 'lucide-vue-next'
import { PopoverClose, PopoverContent, PopoverPortal, PopoverRoot, PopoverTrigger } from 'reka-ui'
import { computed } from 'vue'

import AppShellThemeToggle from '@/components/app-shell/AppShellThemeToggle.vue'
import ProgramViewModeToggle from '@/components/program/ProgramViewModeToggle.vue'
import { REPEATABLE_PROMPT_PLACEHOLDERS } from '@/lib/prompt-placeholders'
import { usePromptLibraryStore } from '@/stores/prompt-library'
import { usePromptPlaceholderStore } from '@/stores/prompt-placeholders'
import type { ViewMode } from '@/stores/view-mode'

interface Props {
  modelValue: ViewMode
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: ViewMode]
}>()

const placeholders = usePromptPlaceholderStore()
const promptLibrary = usePromptLibraryStore()

const rows = computed(() =>
  REPEATABLE_PROMPT_PLACEHOLDERS.map((placeholder) => ({
    ...placeholder,
    value: placeholders.getValue(placeholder.key),
  })),
)

const savedPrompts = computed(() => promptLibrary.savedPrompts)

function placeholderLabel(label: string): string {
  return `[${label}]`
}

function onPlaceholderInput(key: string, event: Event): void {
  const target = event.target
  if (!(target instanceof HTMLInputElement)) return
  placeholders.setValue(key, target.value)
}

function clearPlaceholder(key: string): void {
  placeholders.clearValue(key)
}

function onViewModeChange(value: ViewMode): void {
  emit('update:modelValue', value)
}

function formatSavedAt(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(undefined, {
    day: 'numeric',
    month: 'short',
  }).format(date)
}

async function copySavedPrompt(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}

async function copyAllSavedPrompts(): Promise<void> {
  const text = savedPrompts.value
    .map(
      (prompt) =>
        `Day ${prompt.day}: ${prompt.lessonTitle}\n${prompt.blockLabel}\n\n${prompt.text}`,
    )
    .join('\n\n---\n\n')
  if (text.length === 0) return
  await navigator.clipboard.writeText(text)
}
</script>

<template>
  <PopoverRoot :modal="true">
    <PopoverTrigger
      class="border-border text-fg-muted hover:border-border-strong hover:text-fg data-[state=open]:bg-surface-2 data-[state=open]:text-fg focus-visible:ring-border-strong inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none"
      aria-label="Settings"
      title="Settings"
    >
      <Settings2 :size="15" aria-hidden="true" />
    </PopoverTrigger>

    <PopoverPortal>
      <PopoverContent
        side="bottom"
        align="end"
        :side-offset="8"
        :collision-padding="12"
        :avoid-collisions="true"
        class="border-border bg-surface-2 data-[state=open]:animate-popover-in data-[state=closed]:animate-popover-out z-50 grid max-h-[min(34rem,calc(100dvh-6rem))] w-[min(26rem,calc(100vw-1.5rem))] grid-rows-[auto_minmax(0,1fr)] overflow-hidden rounded-xl border shadow-2xl outline-none"
        @wheel.stop
        @touchmove.stop
      >
        <div
          class="border-border bg-surface-2/95 flex items-center justify-between gap-3 border-b px-4 py-3 backdrop-blur"
        >
          <div class="min-w-0">
            <h2 class="text-fg text-sm font-semibold">Settings</h2>
            <p class="text-fg-subtle mt-0.5 text-xs">Controls and reusable prompt details</p>
          </div>
          <PopoverClose
            class="text-fg-muted hover:text-fg focus-visible:ring-border-strong grid size-7 place-items-center rounded-md transition-colors focus-visible:ring-2 focus-visible:outline-none"
            aria-label="Close settings"
          >
            <X :size="15" aria-hidden="true" />
          </PopoverClose>
        </div>

        <div class="min-h-0 overflow-y-auto overscroll-contain px-4 py-4">
          <div class="grid gap-4">
            <div class="grid gap-3">
              <section class="border-border/80 bg-page/45 grid gap-2 rounded-lg border p-3">
                <h3 class="text-fg-muted text-[0.7rem] font-semibold tracking-wide uppercase">
                  Appearance
                </h3>
                <p class="text-fg-subtle text-sm leading-5">
                  Choose how the app looks on this device.
                </p>
                <AppShellThemeToggle />
              </section>

              <section class="border-border/80 bg-page/45 grid gap-2 rounded-lg border p-3">
                <h3 class="text-fg-muted text-[0.7rem] font-semibold tracking-wide uppercase">
                  View
                </h3>
                <p class="text-fg-subtle text-sm leading-5">
                  Switch between the planned weekly path and topic-based categories.
                </p>
                <ProgramViewModeToggle
                  :model-value="modelValue"
                  @update:model-value="onViewModeChange"
                />
              </section>
            </div>

            <section class="border-border/80 bg-page/45 overflow-hidden rounded-lg border">
              <div class="border-border grid gap-1 border-b px-3 py-3">
                <div class="flex items-center justify-between gap-3">
                  <h3 class="text-fg-muted text-[0.7rem] font-semibold tracking-wide uppercase">
                    Prompt placeholders
                  </h3>
                  <span class="text-fg-subtle text-xs tabular-nums">{{ rows.length }} fields</span>
                </div>
                <p class="text-fg-subtle text-sm leading-5">
                  Save repeated details once, then reuse them across prompts.
                </p>
              </div>

              <div class="divide-border/70 divide-y">
                <label
                  v-for="row in rows"
                  :key="row.key"
                  class="group grid gap-2 px-3 py-2.5 sm:grid-cols-[minmax(11rem,0.9fr)_minmax(0,1.35fr)] sm:items-center"
                >
                  <span class="text-fg font-mono text-xs leading-5 font-semibold">
                    {{ placeholderLabel(row.label) }}
                  </span>
                  <span class="grid min-w-0 grid-cols-[minmax(0,1fr)_2rem] items-center gap-2">
                    <input
                      :value="row.value"
                      type="text"
                      class="border-border bg-surface text-fg placeholder:text-fg-subtle focus:border-border-strong focus:ring-border-strong/20 min-w-0 flex-1 rounded-md border px-2.5 py-2 text-sm transition-colors focus:ring-2 focus:outline-none"
                      placeholder="Not set"
                      :aria-label="`Replacement text for ${placeholderLabel(row.label)}`"
                      @input="onPlaceholderInput(row.key, $event)"
                    />
                    <button
                      type="button"
                      class="border-border text-fg-muted hover:border-border-strong hover:bg-surface-2 hover:text-fg focus-visible:ring-border-strong grid size-8 shrink-0 place-items-center rounded-md border opacity-0 transition group-focus-within:opacity-100 group-hover:opacity-100 focus-visible:opacity-100 focus-visible:ring-2 focus-visible:outline-none"
                      :class="row.value.length === 0 ? 'pointer-events-none invisible' : undefined"
                      :disabled="row.value.length === 0"
                      :aria-label="`Clear ${placeholderLabel(row.label)}`"
                      title="Clear"
                      @click="clearPlaceholder(row.key)"
                    >
                      <X :size="14" aria-hidden="true" />
                    </button>
                  </span>
                </label>
              </div>
            </section>

            <section class="border-border/80 bg-page/45 overflow-hidden rounded-lg border">
              <div class="border-border grid gap-1 border-b px-3 py-3">
                <div class="flex items-center justify-between gap-3">
                  <h3 class="text-fg-muted text-[0.7rem] font-semibold tracking-wide uppercase">
                    Saved prompts
                  </h3>
                  <span class="text-fg-subtle text-xs tabular-nums">
                    {{ savedPrompts.length }} saved
                  </span>
                </div>
                <p class="text-fg-subtle text-sm leading-5">
                  Saved locally in this browser. Review before sharing because prompts may include
                  work context.
                </p>
                <button
                  v-if="savedPrompts.length > 0"
                  type="button"
                  class="border-border text-fg-muted hover:border-border-strong hover:text-fg bg-surface mt-1 w-fit rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                  @click="copyAllSavedPrompts"
                >
                  Copy all
                </button>
              </div>

              <p v-if="savedPrompts.length === 0" class="text-fg-subtle px-3 py-3 text-sm">
                Use the Save action on a prompt block to keep it here.
              </p>

              <ul v-else role="list" class="divide-border/70 divide-y">
                <li v-for="prompt in savedPrompts" :key="prompt.id" class="grid gap-2 px-3 py-3">
                  <div class="grid gap-1">
                    <p class="text-fg text-sm font-semibold">
                      Day {{ prompt.day }} · {{ prompt.lessonTitle }}
                    </p>
                    <p class="text-fg-subtle text-xs">
                      {{ prompt.blockLabel }} · saved {{ formatSavedAt(prompt.savedAt) }}
                    </p>
                  </div>
                  <p class="text-fg-muted max-h-16 overflow-hidden font-mono text-xs leading-5">
                    {{ prompt.text }}
                  </p>
                  <div class="flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      class="border-border text-fg-muted hover:border-border-strong hover:text-fg bg-surface rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                      @click="copySavedPrompt(prompt.text)"
                    >
                      Copy
                    </button>
                    <button
                      type="button"
                      class="border-border text-fg-muted hover:border-border-strong hover:text-fg bg-surface rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                      @click="promptLibrary.deletePrompt(prompt.id)"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </PopoverContent>
    </PopoverPortal>
  </PopoverRoot>
</template>
