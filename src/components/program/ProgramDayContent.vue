<script setup lang="ts">
import { computed, ref } from 'vue'

import { renderMarkdown } from '@/lib/markdown'

interface Props {
  /**
   * Pre-rendered HTML (preferred — produced by `parseDay()` via the
   * content loader). Use this when you have already rendered the body.
   */
  html?: string
  /**
   * Raw markdown source. Rendered on demand. Use this for one-off bodies
   * that aren't going through the content loader (e.g. previews, tests).
   */
  source?: string
}

const props = defineProps<Props>()

const renderedHtml = computed<string>(() => {
  if (typeof props.html === 'string') return props.html
  if (typeof props.source === 'string') return renderMarkdown(props.source)
  return ''
})

/**
 * Tracks the most recently-clicked copy button so we can show transient
 * "Copied" feedback. Keyed by a counter assigned to each button on click.
 */
const copiedKey = ref<number | null>(null)
let nextKey = 0

async function onClick(event: MouseEvent): Promise<void> {
  const target = event.target
  if (!(target instanceof Element)) return
  const btn = target.closest<HTMLButtonElement>('button.block-copy')
  if (!btn) return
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
  btn.dataset['copyKey'] = String(key)
  btn.dataset['copied'] = 'true'
  btn.textContent = 'Copied'
  copiedKey.value = key
  setTimeout(() => {
    if (btn.dataset['copyKey'] !== String(key)) return
    delete btn.dataset['copied']
    delete btn.dataset['copyKey']
    btn.textContent = 'Copy'
    if (copiedKey.value === key) copiedKey.value = null
  }, 1500)
}
</script>

<template>
  <article class="day-content prose-day" @click="onClick" v-html="renderedHtml" />
</template>

<style scoped>
/* Prose rhythm — kept minimal and self-contained. */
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
  gap: 0.5rem;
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

/*
 * Inline placeholder span ("[your job title]" inside a prompt body).
 * Uses its own token so dark mode can keep it visible against the (cool)
 * prompt block — see `--color-placeholder` in src/assets/main.css.
 */
.prose-day :deep(.placeholder) {
  font-family: var(--font-mono);
  font-size: 0.92em;
  color: var(--color-fg);
  background-color: var(--color-placeholder);
  border: 1px solid color-mix(in oklch, var(--color-fg-muted) 25%, transparent);
  border-radius: 4px;
  padding: 0 0.25em;
  white-space: nowrap;
}

/* Typed block shells */
.prose-day :deep([data-block]) {
  position: relative;
  margin-block: 1.25rem;
  border-radius: 0.625rem;
  border: 1px solid var(--color-border);
  padding: 0.875rem 1rem 1rem;
}
.prose-day :deep([data-block] .block-label) {
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: var(--color-fg-muted);
  margin-bottom: 0.5rem;
}
.prose-day :deep([data-block] .block-body) {
  font-family: var(--font-mono);
  font-size: 0.92rem;
  line-height: 1.55;
  white-space: pre-wrap;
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

/* Per-block backgrounds */
.prose-day :deep([data-block='prompt']) {
  background-color: var(--color-prompt);
}
.prose-day :deep([data-block='followup']) {
  background-color: var(--color-followup);
}
.prose-day :deep([data-block='takeaway']) {
  background-color: var(--color-takeaway);
}
.prose-day :deep([data-block='note']) {
  background-color: var(--color-note);
  border-left: 3px solid var(--color-border-strong);
}
.prose-day :deep([data-block='bonus']) {
  background-color: var(--color-surface);
}

/* Copy button */
.prose-day :deep(.block-copy) {
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-fg-muted);
  background-color: var(--color-surface-2);
  border: 1px solid var(--color-border);
  border-radius: 999px;
  padding: 0.25rem 0.6rem;
  cursor: pointer;
  transition:
    opacity 0.15s,
    transform 0.15s,
    color 0.15s,
    border-color 0.15s,
    background-color 0.15s;
}
.prose-day :deep(.block-copy:focus-visible) {
  color: var(--color-fg);
  border-color: var(--color-border-strong);
}
.prose-day :deep(.block-copy:hover) {
  color: var(--color-fg);
  border-color: var(--color-border-strong);
}
.prose-day :deep([data-block]:hover .block-copy),
.prose-day :deep([data-block]:focus-within .block-copy) {
  opacity: 1;
  transform: translateY(0);
}
.prose-day :deep(.block-copy[data-copied='true']) {
  opacity: 1;
  transform: translateY(0);
  color: var(--color-fg);
  border-color: var(--color-fg);
}

@media (hover: hover) and (pointer: fine) {
  .prose-day :deep(.block-copy) {
    opacity: 0;
    transform: translateY(-0.2rem);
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
</style>
