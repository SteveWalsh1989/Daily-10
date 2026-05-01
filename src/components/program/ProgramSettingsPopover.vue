<script setup lang="ts">
import { Settings2, X } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'

import AppShellThemeToggle from '@/components/app-shell/AppShellThemeToggle.vue'
import ProgramViewModeToggle from '@/components/program/ProgramViewModeToggle.vue'
import UiTooltip from '@/components/ui/UiTooltip.vue'
import { REPEATABLE_PROMPT_PLACEHOLDERS } from '@/lib/prompt-placeholders'
import { usePromptPlaceholderStore } from '@/stores/promptPlaceholders'
import type { ViewMode } from '@/stores/view-mode'

interface Props {
  modelValue: ViewMode
}

defineProps<Props>()

const emit = defineEmits<{
  'update:modelValue': [value: ViewMode]
}>()

const placeholders = usePromptPlaceholderStore()
const isOpen = ref(false)
const trigger = ref<HTMLButtonElement | null>(null)
const panel = ref<HTMLElement | null>(null)

const rows = computed(() =>
  REPEATABLE_PROMPT_PLACEHOLDERS.map((placeholder) => ({
    ...placeholder,
    value: placeholders.getValue(placeholder.key),
  })),
)

function placeholderLabel(label: string): string {
  return `[${label}]`
}

function openSettings(): void {
  isOpen.value = true
}

function closeSettings(restoreFocus = true): void {
  isOpen.value = false
  if (restoreFocus && trigger.value) {
    trigger.value.focus({ preventScroll: true })
  }
}

function toggleSettings(): void {
  if (isOpen.value) {
    closeSettings()
    return
  }
  openSettings()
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

watch(isOpen, (open, _previous, onCleanup) => {
  if (!open || typeof window === 'undefined') return

  function onPointerDown(event: PointerEvent): void {
    const target = event.target
    if (!(target instanceof Node)) return
    if (panel.value?.contains(target) || trigger.value?.contains(target)) return
    closeSettings(false)
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') return
    event.preventDefault()
    closeSettings()
  }

  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('keydown', onKeydown)

  onCleanup(() => {
    document.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('keydown', onKeydown)
  })
})
</script>

<template>
  <div class="relative shrink-0">
    <UiTooltip text="Settings">
      <button
        ref="trigger"
        type="button"
        class="border-border text-fg-muted hover:border-border-strong hover:text-fg data-[state=open]:bg-surface-2 data-[state=open]:text-fg focus-visible:ring-border-strong inline-flex size-8 shrink-0 items-center justify-center rounded-full border transition-colors focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent focus-visible:outline-none"
        :data-state="isOpen ? 'open' : 'closed'"
        :aria-expanded="isOpen"
        aria-haspopup="dialog"
        aria-label="Settings"
        @click="toggleSettings"
      >
        <Settings2 :size="15" aria-hidden="true" />
      </button>
    </UiTooltip>

    <section
      v-if="isOpen"
      ref="panel"
      role="dialog"
      aria-label="Settings"
      class="border-border bg-surface-2 fixed inset-x-4 bottom-4 z-50 grid max-h-[calc(100dvh-2rem)] gap-5 overflow-auto rounded-lg border p-4 shadow-xl sm:absolute sm:inset-auto sm:top-full sm:right-0 sm:mt-2 sm:w-[28rem]"
    >
      <div class="flex items-center justify-between gap-3">
        <h2 class="text-fg text-sm font-semibold">Settings</h2>
        <button
          type="button"
          class="text-fg-muted hover:text-fg focus-visible:ring-border-strong grid size-7 place-items-center rounded-md transition-colors focus-visible:ring-2 focus-visible:outline-none"
          aria-label="Close settings"
          @click="closeSettings()"
        >
          <X :size="15" aria-hidden="true" />
        </button>
      </div>

      <section class="grid gap-2">
        <h3 class="text-fg-muted text-xs font-semibold tracking-wide uppercase">Appearance</h3>
        <AppShellThemeToggle />
      </section>

      <section class="grid gap-2">
        <h3 class="text-fg-muted text-xs font-semibold tracking-wide uppercase">View</h3>
        <ProgramViewModeToggle :model-value="modelValue" @update:model-value="onViewModeChange" />
      </section>

      <section class="grid gap-3">
        <div class="grid gap-1">
          <h3 class="text-fg-muted text-xs font-semibold tracking-wide uppercase">
            Prompt placeholders
          </h3>
          <p class="text-fg-subtle text-sm leading-6">
            Save repeated details once, then reuse them across prompts. You can update them here or
            by clicking a placeholder inside any prompt.
          </p>
        </div>

        <div class="grid max-h-[45dvh] gap-3 overflow-y-auto pr-1">
          <label v-for="row in rows" :key="row.key" class="grid gap-1.5">
            <span class="text-fg font-mono text-xs font-semibold">
              {{ placeholderLabel(row.label) }}
            </span>
            <span class="flex gap-2">
              <input
                :value="row.value"
                type="text"
                class="border-border bg-page text-fg focus:border-border-strong focus:ring-border-strong/25 min-w-0 flex-1 rounded-md border px-2.5 py-1.5 text-sm transition-colors focus:ring-2 focus:outline-none"
                placeholder="Not set"
                :aria-label="`Replacement text for ${placeholderLabel(row.label)}`"
                @input="onPlaceholderInput(row.key, $event)"
              />
              <button
                type="button"
                class="border-border text-fg-muted hover:border-border-strong hover:text-fg focus-visible:ring-border-strong rounded-md border px-2.5 py-1.5 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:outline-none disabled:pointer-events-none disabled:opacity-40"
                :disabled="row.value.length === 0"
                :aria-label="`Clear ${placeholderLabel(row.label)}`"
                @click="clearPlaceholder(row.key)"
              >
                Clear
              </button>
            </span>
          </label>
        </div>
      </section>
    </section>
  </div>
</template>
