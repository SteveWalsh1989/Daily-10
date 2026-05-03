<script setup lang="ts">
import { ArrowLeft, Copy, Trash2 } from 'lucide-vue-next'
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

import AppShellThemeToggle from '@/components/app-shell/AppShellThemeToggle.vue'
import ProgramViewModeToggle from '@/components/program/ProgramViewModeToggle.vue'
import { PERSONAS, getPersona, isPersonaId, type PersonaId } from '@/content/personas'
import { accentStyle } from '@/lib/persona-style'
import { REPEATABLE_PROMPT_PLACEHOLDERS } from '@/lib/prompt-placeholders'
import { usePromptLibraryStore } from '@/stores/prompt-library'
import { usePromptPlaceholderStore } from '@/stores/prompt-placeholders'
import { useViewModeStore, type ViewMode } from '@/stores/view-mode'

type SettingsSectionId = 'appearance' | 'program' | 'prompts'
type PromptPersonaFilter = PersonaId | 'all'

interface SettingsSection {
  readonly id: SettingsSectionId
  readonly label: string
  readonly description: string
}

const SETTINGS_SECTIONS: readonly SettingsSection[] = [
  {
    id: 'appearance',
    label: 'Appearance',
    description: 'Theme and visual preferences.',
  },
  {
    id: 'program',
    label: 'Program',
    description: 'Default course navigation.',
  },
  {
    id: 'prompts',
    label: 'Prompts',
    description: 'Saved prompts and reusable details.',
  },
] as const

const route = useRoute()
const router = useRouter()
const placeholders = usePromptPlaceholderStore()
const promptLibrary = usePromptLibraryStore()
const viewModeStore = useViewModeStore()

const activeSectionId = ref<SettingsSectionId>('appearance')
const selectedPromptPersonaId = ref<PromptPersonaFilter>('all')

const rows = computed(() =>
  REPEATABLE_PROMPT_PLACEHOLDERS.map((placeholder) => ({
    ...placeholder,
    value: placeholders.getValue(placeholder.key),
  })),
)

const savedPrompts = computed(() => promptLibrary.savedPrompts)

const visibleSavedPrompts = computed(() => {
  if (selectedPromptPersonaId.value === 'all') return savedPrompts.value
  return savedPrompts.value.filter((prompt) => prompt.personaId === selectedPromptPersonaId.value)
})

const activeSection = computed<SettingsSection>(
  () =>
    SETTINGS_SECTIONS.find((section) => section.id === activeSectionId.value) ??
    SETTINGS_SECTIONS[0]!,
)

const promptPersonaLabel = computed<string>(() => {
  if (selectedPromptPersonaId.value === 'all') return 'All tracks'
  return getPersona(selectedPromptPersonaId.value).label
})

function sectionFromRoute(value: unknown): SettingsSectionId {
  if (typeof value !== 'string') return 'appearance'
  return SETTINGS_SECTIONS.some((section) => section.id === value)
    ? (value as SettingsSectionId)
    : 'appearance'
}

function promptPersonaFromRoute(value: unknown): PromptPersonaFilter {
  return typeof value === 'string' && isPersonaId(value) ? value : 'all'
}

watch(
  () => route.query['section'],
  (value) => {
    activeSectionId.value = sectionFromRoute(value)
  },
  { immediate: true },
)

watch(
  () => route.query['persona'],
  (value) => {
    selectedPromptPersonaId.value = promptPersonaFromRoute(value)
  },
  { immediate: true },
)

function selectSection(id: SettingsSectionId): void {
  activeSectionId.value = id
}

function selectPromptPersona(id: PromptPersonaFilter): void {
  selectedPromptPersonaId.value = id
}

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
  viewModeStore.setMode(value)
}

function countForPersona(personaId: PersonaId): number {
  return savedPrompts.value.filter((prompt) => prompt.personaId === personaId).length
}

function formatSavedAt(value: string): string {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value
  return new Intl.DateTimeFormat(undefined, {
    day: 'numeric',
    month: 'short',
  }).format(date)
}

function personaLabel(personaId: PersonaId): string {
  return getPersona(personaId).label
}

function safeReturnPath(value: unknown): string {
  if (typeof value !== 'string') return '/'
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/settings')) return '/'
  return value
}

async function goBack(): Promise<void> {
  await router.push(safeReturnPath(route.query['returnTo']))
}

async function copySavedPrompt(text: string): Promise<void> {
  await navigator.clipboard.writeText(text)
}

async function copyVisibleSavedPrompts(): Promise<void> {
  const text = visibleSavedPrompts.value
    .map(
      (prompt) =>
        `${personaLabel(prompt.personaId)} · Day ${prompt.day}: ${prompt.lessonTitle}\n${prompt.blockLabel}\n\n${prompt.text}`,
    )
    .join('\n\n---\n\n')
  if (text.length === 0) return
  await navigator.clipboard.writeText(text)
}
</script>

<template>
  <section class="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
    <button
      type="button"
      class="text-fg-muted hover:text-fg focus-visible:ring-border-strong mb-6 inline-flex items-center gap-2 rounded-full px-2 py-1 text-sm font-medium transition-colors focus-visible:ring-2 focus-visible:outline-none"
      @click="goBack"
    >
      <ArrowLeft :size="15" aria-hidden="true" />
      <span>Back</span>
    </button>

    <div class="flex flex-wrap items-end justify-between gap-4">
      <div class="min-w-0">
        <p class="text-fg-muted text-sm font-medium">Settings</p>
        <h1 class="text-3xl font-semibold tracking-tight">Workspace controls</h1>
        <p class="text-fg-muted mt-2 max-w-2xl text-sm leading-6">
          Manage appearance, program defaults, and saved prompt material without leaving the current
          track context behind.
        </p>
      </div>
      <p
        v-if="selectedPromptPersonaId !== 'all'"
        class="border-border bg-surface text-fg-muted rounded-full border px-3 py-1.5 text-xs font-semibold"
      >
        Active track: {{ promptPersonaLabel }}
      </p>
    </div>

    <div class="mt-8 grid gap-5 lg:grid-cols-[14rem_minmax(0,1fr)] lg:items-start">
      <aside class="border-border bg-surface rounded-xl border p-2 lg:sticky lg:top-24">
        <nav class="grid gap-1 sm:grid-cols-3 lg:grid-cols-1" aria-label="Settings sections">
          <button
            v-for="section in SETTINGS_SECTIONS"
            :key="section.id"
            type="button"
            class="hover:bg-surface-2 focus-visible:ring-border-strong grid gap-1 rounded-lg px-3 py-2.5 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none"
            :class="section.id === activeSectionId ? 'bg-surface-2 shadow-sm' : undefined"
            :aria-current="section.id === activeSectionId ? 'page' : undefined"
            @click="selectSection(section.id)"
          >
            <span class="text-fg text-sm font-semibold">{{ section.label }}</span>
            <span class="text-fg-subtle text-xs leading-5">{{ section.description }}</span>
          </button>
        </nav>
      </aside>

      <div class="grid gap-5">
        <section class="border-border bg-surface overflow-hidden rounded-xl border">
          <div class="border-border bg-surface-2/60 border-b px-5 py-4">
            <h2 class="text-fg text-lg font-semibold">{{ activeSection.label }}</h2>
            <p class="text-fg-subtle mt-1 text-sm">{{ activeSection.description }}</p>
          </div>

          <div v-if="activeSectionId === 'appearance'" class="grid gap-4 p-5">
            <div class="border-border/80 bg-page/45 grid gap-3 rounded-lg border p-4">
              <div class="grid gap-1">
                <h3 class="text-fg text-sm font-semibold">Theme</h3>
                <p class="text-fg-subtle text-sm leading-5">
                  Choose how the app looks on this device.
                </p>
              </div>
              <AppShellThemeToggle />
            </div>
          </div>

          <div v-else-if="activeSectionId === 'program'" class="grid gap-4 p-5">
            <div class="border-border/80 bg-page/45 grid gap-3 rounded-lg border p-4">
              <div class="grid gap-1">
                <h3 class="text-fg text-sm font-semibold">Default program view</h3>
                <p class="text-fg-subtle text-sm leading-5">
                  Choose whether a track opens by weekly path or by topic category.
                </p>
              </div>
              <ProgramViewModeToggle
                :model-value="viewModeStore.mode"
                @update:model-value="onViewModeChange"
              />
            </div>
          </div>

          <div v-else class="grid gap-5 p-5">
            <section class="border-border/80 bg-page/45 grid gap-3 rounded-lg border p-4">
              <div class="grid gap-1">
                <h3 class="text-fg text-sm font-semibold">Prompt track</h3>
                <p class="text-fg-subtle text-sm leading-5">
                  Review saved prompts by persona. Opening settings from a track starts here.
                </p>
              </div>

              <div
                role="tablist"
                aria-label="Saved prompt persona"
                class="grid gap-2 sm:grid-cols-2 xl:grid-cols-5"
              >
                <button
                  type="button"
                  role="tab"
                  :aria-selected="selectedPromptPersonaId === 'all'"
                  class="border-border bg-surface text-fg hover:border-border-strong focus-visible:ring-border-strong grid gap-1 rounded-lg border px-3 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  :class="
                    selectedPromptPersonaId === 'all' ? 'border-border-strong shadow-sm' : undefined
                  "
                  @click="selectPromptPersona('all')"
                >
                  <span class="text-sm font-semibold">All tracks</span>
                  <span class="text-fg-subtle text-xs tabular-nums">
                    {{ savedPrompts.length }} saved
                  </span>
                </button>

                <button
                  v-for="persona in PERSONAS"
                  :key="persona.id"
                  type="button"
                  role="tab"
                  :aria-selected="selectedPromptPersonaId === persona.id"
                  class="border-border bg-surface text-fg hover:border-border-strong focus-visible:ring-border-strong grid gap-1 rounded-lg border px-3 py-2 text-left transition-colors focus-visible:ring-2 focus-visible:outline-none"
                  :class="
                    selectedPromptPersonaId === persona.id
                      ? 'border-border-strong shadow-sm'
                      : undefined
                  "
                  @click="selectPromptPersona(persona.id)"
                >
                  <span class="inline-flex items-center gap-2 text-sm font-semibold">
                    <span
                      aria-hidden="true"
                      class="size-2 rounded-full"
                      :style="accentStyle(persona)"
                    />
                    {{ persona.label }}
                  </span>
                  <span class="text-fg-subtle text-xs tabular-nums">
                    {{ countForPersona(persona.id) }} saved
                  </span>
                </button>
              </div>
            </section>

            <section class="border-border/80 bg-page/45 overflow-hidden rounded-lg border">
              <div class="border-border grid gap-1 border-b px-4 py-3">
                <div class="flex flex-wrap items-center justify-between gap-3">
                  <h3 class="text-fg text-sm font-semibold">Saved prompts</h3>
                  <span class="text-fg-subtle text-xs tabular-nums">
                    {{ visibleSavedPrompts.length }} shown
                  </span>
                </div>
                <p class="text-fg-subtle text-sm leading-5">
                  Saved locally in this browser. Review before sharing because prompts may include
                  work context.
                </p>
                <button
                  v-if="visibleSavedPrompts.length > 0"
                  type="button"
                  class="border-border text-fg-muted hover:border-border-strong hover:text-fg bg-surface mt-1 inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                  @click="copyVisibleSavedPrompts"
                >
                  <Copy :size="13" aria-hidden="true" />
                  Copy visible
                </button>
              </div>

              <p v-if="visibleSavedPrompts.length === 0" class="text-fg-subtle px-4 py-4 text-sm">
                No saved prompts for {{ promptPersonaLabel }} yet.
              </p>

              <ul v-else role="list" class="divide-border/70 divide-y">
                <li
                  v-for="prompt in visibleSavedPrompts"
                  :key="prompt.id"
                  class="grid gap-3 px-4 py-4"
                >
                  <div class="grid gap-1">
                    <p class="text-fg text-sm font-semibold">
                      {{ personaLabel(prompt.personaId) }} · Day {{ prompt.day }} ·
                      {{ prompt.lessonTitle }}
                    </p>
                    <p class="text-fg-subtle text-xs">
                      {{ prompt.blockLabel }} · saved {{ formatSavedAt(prompt.savedAt) }}
                    </p>
                  </div>
                  <p class="text-fg-muted max-h-20 overflow-hidden font-mono text-xs leading-5">
                    {{ prompt.text }}
                  </p>
                  <div class="flex flex-wrap justify-end gap-2">
                    <button
                      type="button"
                      class="border-border text-fg-muted hover:border-border-strong hover:text-fg bg-surface inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                      @click="copySavedPrompt(prompt.text)"
                    >
                      <Copy :size="13" aria-hidden="true" />
                      Copy
                    </button>
                    <button
                      type="button"
                      class="border-border text-fg-muted hover:border-border-strong hover:text-fg bg-surface inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors"
                      @click="promptLibrary.deletePrompt(prompt.id)"
                    >
                      <Trash2 :size="13" aria-hidden="true" />
                      Delete
                    </button>
                  </div>
                </li>
              </ul>
            </section>

            <section class="border-border/80 bg-page/45 overflow-hidden rounded-lg border">
              <div class="border-border grid gap-1 border-b px-4 py-3">
                <div class="flex items-center justify-between gap-3">
                  <h3 class="text-fg text-sm font-semibold">Prompt placeholders</h3>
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
                  class="group grid gap-2 px-4 py-3 sm:grid-cols-[minmax(11rem,0.9fr)_minmax(0,1.35fr)] sm:items-center"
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
                      x
                    </button>
                  </span>
                </label>
              </div>
            </section>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>
