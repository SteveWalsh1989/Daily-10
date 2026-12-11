<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { computed, nextTick, ref, watch, type CSSProperties } from 'vue'

import type { PersonaId } from '@/content/personas'
import { renderMarkdown } from '@/lib/markdown'
import { usePromptLibraryStore } from '@/stores/prompt-library'
import { usePromptPlaceholderStore } from '@/stores/prompt-placeholders'

interface Props {
  // Pre-rendered HTML from `parseDay()` (preferred for production paths).
  html?: string
  // Raw markdown — rendered on demand. Convenient for tests / previews.
  source?: string
  personaId?: PersonaId
  day?: number
  lessonTitle?: string
}

const props = defineProps<Props>()

const placeholderStore = usePromptPlaceholderStore()
const promptLibrary = usePromptLibraryStore()
const { snapshot } = storeToRefs(placeholderStore)

const renderedHtml = computed<string>(() => {
  if (typeof props.html === 'string') return props.html
  if (typeof props.source === 'string') return renderMarkdown(props.source)
  return ''
})

interface ActivePlaceholder {
  key: string
  label: string
  trigger: HTMLButtonElement
}

const renderedContent = ref<HTMLElement | null>(null)
const popover = ref<HTMLElement | null>(null)
const editor = ref<HTMLInputElement | null>(null)
const activePlaceholder = ref<ActivePlaceholder | null>(null)
const draftValue = ref('')
const popoverStyle = ref<CSSProperties>({})

const activePlaceholderLabel = computed<string>(() => {
  const active = activePlaceholder.value
  return active ? `[${active.label}]` : ''
})

const replacementInputId = computed<string>(() => {
  const key = activePlaceholder.value?.key ?? 'placeholder'
  const idPart = key.replace(/[^a-z0-9_-]+/g, '-')
  return `prompt-placeholder-replacement-${idPart}`
})

// Track the most recent click so the "Copied" indicator only shows on that one.
const copiedKey = ref<number | null>(null)
let nextKey = 0

function fallbackLabel(label: string): string {
  return `[${label}]`
}

function updatePlaceholderButton(button: HTMLButtonElement): void {
  const key = button.dataset['placeholderKey'] ?? ''
  const label = button.dataset['placeholderLabel'] ?? key
  const value = placeholderStore.getValue(key)
  const hasValue = value.trim().length > 0
  const fallback = fallbackLabel(label)

  button.textContent = hasValue ? value : fallback
  button.dataset['hasValue'] = hasValue ? 'true' : 'false'
  button.setAttribute('aria-label', `${hasValue ? 'Edit' : 'Add'} value for ${fallback}`)

  if (hasValue) {
    button.title = `Edit value for ${fallback}`
  } else {
    button.removeAttribute('title')
  }
}

function syncPlaceholderButtons(): void {
  const root = renderedContent.value
  if (!root) return
  const buttons = root.querySelectorAll<HTMLButtonElement>('button.placeholder')
  for (const button of buttons) {
    updatePlaceholderButton(button)
  }
}

function updatePopoverPosition(trigger: HTMLButtonElement): void {
  if (typeof window === 'undefined') return
  if (window.innerWidth <= 640) {
    popoverStyle.value = {}
    return
  }

  const rect = trigger.getBoundingClientRect()
  const popoverWidth = 320
  const pagePadding = 16
  const maxLeft = window.innerWidth - popoverWidth - pagePadding
  const left = Math.min(Math.max(pagePadding, rect.left), Math.max(pagePadding, maxLeft))

  popoverStyle.value = {
    left: `${left}px`,
    top: `${rect.bottom + 8}px`,
  }
}

function updateActivePopoverPosition(): void {
  const trigger = activePlaceholder.value?.trigger
  if (trigger) updatePopoverPosition(trigger)
}

function openPlaceholderEditor(button: HTMLButtonElement): void {
  const key = button.dataset['placeholderKey'] ?? ''
  const label = button.dataset['placeholderLabel'] ?? key
  if (key.length === 0 || label.length === 0) return

  activePlaceholder.value = { key, label, trigger: button }
  draftValue.value = placeholderStore.getValue(key)
  updatePopoverPosition(button)

  void nextTick(() => {
    updatePopoverPosition(button)
    editor.value?.focus()
  })
}

function closePlaceholderEditor(restoreFocus = true): void {
  const trigger = activePlaceholder.value?.trigger
  activePlaceholder.value = null
  draftValue.value = ''
  popoverStyle.value = {}

  if (restoreFocus && trigger && document.contains(trigger)) {
    trigger.focus({ preventScroll: true })
  }
}

function savePlaceholderValue(): void {
  const active = activePlaceholder.value
  if (!active) return

  placeholderStore.setValue(active.key, draftValue.value)
  syncPlaceholderButtons()
  closePlaceholderEditor()
}

function clearPlaceholderValue(): void {
  const active = activePlaceholder.value
  if (!active) return

  placeholderStore.clearValue(active.key)
  syncPlaceholderButtons()
  closePlaceholderEditor()
}

async function copyBlock(btn: HTMLButtonElement): Promise<void> {
  const block = btn.closest<HTMLElement>('[data-block]')
  const body = block?.querySelector<HTMLElement>('.block-body')
  const text = body?.innerText.trim() ?? ''
  if (text.length === 0) return

  try {
    await navigator.clipboard.writeText(text)
  } catch {
    // Older browsers / insecure contexts: fall back gracefully.
    const ta = document.createElement('textarea')
    ta.value = text
    ta.setAttribute('readonly', '')
    ta.style.position = 'absolute'
    ta.style.left = '-9999px'
    document.body.append(ta)
    ta.select()
    try {
      document.execCommand('copy')
    } finally {
      ta.remove()
    }
  }

  const key = (nextKey += 1)
  const actions = btn.parentElement
  actions?.setAttribute('data-active-feedback', 'true')
  btn.dataset['copyKey'] = String(key)
  btn.dataset['copied'] = 'true'
  btn.textContent = 'Copied'
  copiedKey.value = key
  setTimeout(() => {
    if (btn.dataset['copyKey'] !== String(key)) return
    delete btn.dataset['copied']
    delete btn.dataset['copyKey']
    btn.textContent = 'Copy'
    actions?.removeAttribute('data-active-feedback')
    if (copiedKey.value === key) copiedKey.value = null
  }, 1500)
}

function saveBlock(btn: HTMLButtonElement): void {
  if (props.personaId === undefined || props.day === undefined || props.lessonTitle === undefined) {
    return
  }

  const block = btn.closest<HTMLElement>('[data-block]')
  const body = block?.querySelector<HTMLElement>('.block-body')
  const text = body?.innerText.trim() ?? ''
  if (text.length === 0) return

  const blockLabel = block?.querySelector<HTMLElement>('.block-label')?.innerText.trim() ?? 'Prompt'

  promptLibrary.savePrompt({
    personaId: props.personaId,
    day: props.day,
    lessonTitle: props.lessonTitle,
    blockLabel,
    text,
  })

  btn.parentElement?.setAttribute('data-active-feedback', 'true')
  btn.textContent = 'Saved'
  setTimeout(() => {
    if (!document.contains(btn)) return
    btn.textContent = 'Save'
    btn.parentElement?.removeAttribute('data-active-feedback')
  }, 1500)
}

async function onClick(event: MouseEvent): Promise<void> {
  const target = event.target
  if (!(target instanceof Element)) return

  const placeholder = target.closest<HTMLButtonElement>('button.placeholder')
  if (placeholder && renderedContent.value?.contains(placeholder)) {
    event.preventDefault()
    openPlaceholderEditor(placeholder)
    return
  }

  const saveButton = target.closest<HTMLButtonElement>('button.block-save')
  if (saveButton) {
    saveBlock(saveButton)
    return
  }

  const copyButton = target.closest<HTMLButtonElement>('button.block-copy')
  if (!copyButton) return
  await copyBlock(copyButton)
}

watch(
  [renderedHtml, snapshot],
  async () => {
    await nextTick()
    syncPlaceholderButtons()
    updateActivePopoverPosition()
  },
  { deep: true, flush: 'post', immediate: true },
)

watch(activePlaceholder, (active, _previous, onCleanup) => {
  if (!active || typeof window === 'undefined') return
  const trigger = active.trigger

  function onPointerDown(event: PointerEvent): void {
    const target = event.target
    if (!(target instanceof Node)) return
    if (popover.value?.contains(target) || trigger.contains(target)) return
    closePlaceholderEditor()
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape') return
    event.preventDefault()
    closePlaceholderEditor()
  }

  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', updateActivePopoverPosition)
  window.addEventListener('scroll', updateActivePopoverPosition, true)

  onCleanup(() => {
    document.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('keydown', onKeydown)
    window.removeEventListener('resize', updateActivePopoverPosition)
    window.removeEventListener('scroll', updateActivePopoverPosition, true)
  })
})
</script>

<template>
  <article class="day-content prose-day" @click="onClick">
    <div ref="renderedContent" v-html="renderedHtml" />

    <form
      v-if="activePlaceholder"
      ref="popover"
      class="placeholder-popover"
      :style="popoverStyle"
      @submit.prevent="savePlaceholderValue"
      @click.stop
      @pointerdown.stop
    >
      <h4 class="placeholder-popover-title">Placeholder: {{ activePlaceholderLabel }}</h4>

      <label class="placeholder-popover-label" :for="replacementInputId">Replacement text</label>
      <input
        :id="replacementInputId"
        ref="editor"
        v-model="draftValue"
        type="text"
        class="placeholder-popover-input"
        @keydown.enter.prevent="savePlaceholderValue"
      />

      <div class="placeholder-popover-actions">
        <button type="submit" class="placeholder-popover-button placeholder-popover-button-primary">
          Save
        </button>
        <button type="button" class="placeholder-popover-button" @click="clearPlaceholderValue">
          Clear
        </button>
        <button type="button" class="placeholder-popover-button" @click="closePlaceholderEditor()">
          Cancel
        </button>
      </div>
    </form>
  </article>
</template>

<style scoped>
.day-content {
  position: relative;
  font-size: 1.0625rem;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

.prose-day :deep(.lesson-intro) {
  max-inline-size: 68ch;
  margin-block-end: 1.5rem;
}
.prose-day :deep(.lesson-spread) {
  display: grid;
  align-items: start;
  gap: 1.5rem;
  border-block-start: 1px solid var(--color-border-strong);
  padding-block-start: 1.5rem;
}
.prose-day :deep(.lesson-exercise) {
  min-inline-size: 0;
  max-inline-size: 68ch;
}
.prose-day :deep(.lesson-exercise :is(h2, h3, h4)) {
  font: 400 clamp(1.35rem, 2.4vw, 1.85rem)/1.2 var(--lesson-serif);
  letter-spacing: -0.025em;
  margin-block: 1.75rem 0.65rem;
}
.prose-day :deep(.lesson-exercise > :first-child),
.prose-day :deep(.lesson-intro > :first-child) {
  margin-block-start: 0;
}
@media (min-width: 48rem) {
  .prose-day :deep(.lesson-spread) {
    grid-template-columns: var(--takeaway-width) minmax(0, 1fr);
    gap: var(--spread-gap);
  }
}
.prose-day :deep(p) {
  line-height: 1.65;
  margin-block: 0.75rem;
  color: var(--color-fg);
}
.prose-day :deep(ol),
.prose-day :deep(ul) {
  margin-block: 0.75rem;
  padding-inline-start: 1.25rem;
  display: grid;
  gap: 0.75rem;
}
.prose-day :deep(ol) {
  list-style: decimal;
}
.prose-day :deep(ul) {
  list-style: disc;
}
.prose-day :deep(strong) {
  color: var(--color-fg);
  font-weight: 600;
}
.prose-day :deep(a) {
  color: var(--color-fg);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.prose-day :deep(code) {
  font-family: var(--font-mono);
  font-size: 0.9em;
  background-color: var(--color-surface);
  border: 1px solid var(--color-border);
  border-radius: 4px;
  padding: 0.05em 0.35em;
}
.prose-day :deep(pre) {
  overflow-x: auto;
  white-space: pre-wrap;
  margin-block: 0.75rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background-color: var(--color-surface);
  padding: 1rem;
  font-size: 0.9375rem;
}
.prose-day :deep(pre code) {
  border: 0;
  padding: 0;
  font-size: inherit;
}

/* Content screenshots */
.prose-day :deep(.content-screenshot) {
  max-inline-size: var(--screenshot-width);
  margin-block: 1.5rem;
  overflow: hidden;
  border: 1px solid var(--color-border);
  border-radius: 0.375rem;
  background-color: var(--color-page);
}
.prose-day :deep(.content-screenshot img) {
  display: block;
  width: 100%;
  height: auto;
  background-color: var(--color-surface-2);
}
.prose-day :deep(.content-screenshot figcaption) {
  margin: 0;
  border-top: 1px solid var(--color-border);
  color: var(--color-fg-muted);
  font-size: 0.82rem;
  line-height: 1.45;
  padding: 0.7rem 0.85rem;
}
.prose-day :deep(.content-screenshot figcaption a) {
  display: inline-block;
  margin-inline-start: 0.25rem;
}

.prose-day :deep(.placeholder) {
  appearance: none;
  display: inline;
  font-family: var(--font-mono);
  font-size: 0.92em;
  text-align: left;
  color: var(--color-fg);
  background-color: var(--color-surface-2);
  border: 1px solid color-mix(in oklch, var(--color-fg-muted) 25%, transparent);
  border-radius: 4px;
  padding: 0 0.25em;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  cursor: pointer;
  transition:
    background-color 0.15s,
    border-color 0.15s,
    box-shadow 0.15s;
}
.prose-day :deep(.placeholder[data-has-value='false']) {
  border-style: dashed;
}
.prose-day :deep(.placeholder[data-has-value='true']) {
  background-color: var(--color-surface);
  border-color: color-mix(in oklch, var(--color-fg-muted) 40%, transparent);
  box-shadow: inset 0 -1px 0 color-mix(in oklch, var(--color-fg-muted) 35%, transparent);
}
.prose-day :deep(.placeholder:hover),
.prose-day :deep(.placeholder:focus-visible) {
  border-color: var(--color-border-strong);
  box-shadow: 0 0 0 2px color-mix(in oklch, var(--color-border-strong) 18%, transparent);
  outline: none;
}

.prose-day :deep([data-block]) {
  margin-block: 1.25rem;
}
.prose-day :deep([data-block] .block-label) {
  font-size: 1rem;
  font-weight: 600;
  color: var(--color-fg);
  margin-bottom: 0.4rem;
}
.prose-day :deep([data-block] .block-body) {
  line-height: 1.6;
}
.prose-day :deep([data-block] .block-body p) {
  margin-block: 0.5rem;
}
.prose-day :deep([data-block] .block-body p:first-child) {
  margin-top: 0;
}
.prose-day :deep([data-block] .block-body p:last-child) {
  margin-bottom: 0;
}
.prose-day :deep(:is(.block-prompt, .block-followup) .block-body p) {
  white-space: pre-wrap;
}

.prose-day :deep([data-block='prompt']),
.prose-day :deep([data-block='followup']) {
  background: var(--color-surface);
  padding: 1rem 1.15rem;
  border-radius: 0.375rem;
}
.prose-day :deep([data-block='takeaway']) {
  margin: 0;
}
.prose-day :deep(.block-takeaway .block-label) {
  font-size: 0.875rem;
  color: var(--color-fg-muted);
}
.prose-day :deep(.block-takeaway .block-body) {
  font: 400 clamp(1.25rem, 2.15vw, 1.5rem)/1.4 var(--lesson-serif);
}
.prose-day :deep(.block-takeaway .block-body p) {
  line-height: inherit;
}
.prose-day :deep([data-block='note']),
.prose-day :deep([data-block='bonus']) {
  border-top: 1px solid var(--color-border);
  padding-top: 1rem;
}

/* Prompt actions */
.prose-day :deep(.block-actions) {
  display: flex;
  gap: 0.5rem;
  margin-top: 1rem;
}
.prose-day :deep(.block-copy),
.prose-day :deep(.block-save) {
  font-size: 0.875rem;
  font-weight: 600;
  color: var(--color-fg-muted);
  background-color: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 0.375rem;
  min-height: 2.25rem;
  padding: 0.35rem 0.8rem;
  cursor: pointer;
  transition:
    color 0.15s,
    border-color 0.15s,
    background-color 0.15s;
}
.prose-day :deep(.block-copy:focus-visible),
.prose-day :deep(.block-save:focus-visible) {
  color: var(--color-fg);
  border-color: var(--color-border-strong);
}
.prose-day :deep(.block-copy:hover),
.prose-day :deep(.block-save:hover) {
  color: var(--color-fg);
  border-color: var(--color-border-strong);
}
.prose-day :deep(.block-copy[data-copied='true']) {
  color: var(--color-fg);
  border-color: var(--color-fg);
}

@media (pointer: coarse) {
  .prose-day :deep(.block-actions button) {
    min-height: 2.75rem;
  }
}

/* Tab divider */
.prose-day :deep([data-block='tab']) {
  position: relative;
  margin-block: 1.25rem 0.5rem;
  padding: 0;
  border: 0;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--color-fg-muted);
}
.prose-day :deep([data-block='tab'])::after {
  content: '';
  display: block;
  height: 1px;
  background-color: var(--color-border);
  margin-top: 0.4rem;
}

.placeholder-popover {
  position: fixed;
  z-index: 50;
  right: 1rem;
  bottom: 1rem;
  left: 1rem;
  display: grid;
  gap: 0.625rem;
  max-height: calc(100dvh - 2rem);
  overflow: auto;
  border: 1px solid var(--color-border-strong);
  border-radius: 0.625rem;
  background-color: var(--color-surface-2);
  box-shadow: 0 18px 40px color-mix(in oklch, var(--color-fg) 18%, transparent);
  padding: 0.875rem;
}
.placeholder-popover-title {
  color: var(--color-fg);
  font-size: 0.875rem;
  font-weight: 650;
  line-height: 1.3;
}
.placeholder-popover-label {
  color: var(--color-fg-muted);
  font-size: 0.75rem;
  font-weight: 650;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.placeholder-popover-input {
  width: 100%;
  height: 2.5rem;
  border: 1px solid var(--color-border);
  border-radius: 0.5rem;
  background-color: var(--color-page);
  color: var(--color-fg);
  font-family: var(--font-mono);
  font-size: 0.875rem;
  line-height: 1.5;
  padding: 0.625rem;
}
.placeholder-popover-input:focus {
  border-color: var(--color-border-strong);
  outline: 2px solid color-mix(in oklch, var(--color-border-strong) 24%, transparent);
  outline-offset: 1px;
}
.placeholder-popover-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.5rem;
}
.placeholder-popover-button {
  border: 1px solid var(--color-border);
  border-radius: 999px;
  background-color: var(--color-surface);
  color: var(--color-fg-muted);
  cursor: pointer;
  font-size: 0.75rem;
  font-weight: 650;
  padding: 0.35rem 0.75rem;
}
.placeholder-popover-button:hover,
.placeholder-popover-button:focus-visible {
  border-color: var(--color-border-strong);
  color: var(--color-fg);
  outline: none;
}
.placeholder-popover-button-primary {
  background-color: var(--color-fg);
  border-color: var(--color-fg);
  color: var(--color-page);
}
.placeholder-popover-button-primary:hover,
.placeholder-popover-button-primary:focus-visible {
  background-color: var(--color-fg);
  border-color: var(--color-fg);
  color: var(--color-page);
}

@media (min-width: 641px) {
  .placeholder-popover {
    right: auto;
    bottom: auto;
    width: min(20rem, calc(100vw - 2rem));
  }
}
</style>
