import MarkdownIt from 'markdown-it'
import container from 'markdown-it-container'

import { normalizePromptPlaceholderKey } from '@/lib/prompt-placeholders'

/*
 * Minimal local types for the bits of markdown-it we use.
 *
 * The package's ESM type declarations (`@types/markdown-it/index.d.mts`)
 * only re-export `default` + a few option types — `Token`, `StateBlock`, and
 * `StateInline` are not part of the public ESM surface. Declaring just what
 * we need keeps us off the internal module paths and survives type-checking
 * in build mode.
 */

interface Token {
  type: string
  content: string
  markup: string
  block: boolean
  info: string
  nesting: -1 | 0 | 1
  attrSet(name: string, value: string): void
  attrGet(name: string): string | null
}

interface StateBlock {
  src: string
  bMarks: readonly number[]
  eMarks: readonly number[]
  tShift: readonly number[]
  line: number
  push(type: string, tag: string, nesting: -1 | 0 | 1): Token
}

interface StateInline {
  src: string
  pos: number
  push(type: string, tag: string, nesting: -1 | 0 | 1): Token
}

/**
 * The markdown grammar for The Daily 10 day files.
 *
 * Six container directives + one custom block rule + one inline rule:
 *
 *   ::: prompt   <label>     copyable prompt panel (with copy button)
 *   ::: followup <label>     follow-up prompt panel (with copy button)
 *   ::: takeaway             yellow "Key Takeaway" callout (label optional)
 *   ::: note     <label>     branching / troubleshooting aside
 *   ::: bonus    <label>     "Take this further" optional aside
 *   ::: tab      <label>     inline divider (NOT a container — single line)
 *
 * Inline `[lowercase text]` becomes a highlighted user-fillable button.
 *
 * The renderer outputs semantic HTML with `data-block` attributes so the
 * mounting component can attach a single delegated click handler for copy
 * buttons rather than mounting Vue components inside `v-html`.
 */

interface ContainerConfig {
  readonly name: string
  readonly tag: 'aside'
  readonly hasCopy: boolean
  readonly labelOptional: boolean
}

const CONTAINERS: readonly ContainerConfig[] = [
  { name: 'prompt', tag: 'aside', hasCopy: true, labelOptional: false },
  { name: 'followup', tag: 'aside', hasCopy: true, labelOptional: false },
  { name: 'takeaway', tag: 'aside', hasCopy: false, labelOptional: true },
  { name: 'note', tag: 'aside', hasCopy: false, labelOptional: true },
  { name: 'bonus', tag: 'aside', hasCopy: false, labelOptional: true },
] as const

const TAB_LINE_RE = /^::: ?tab(?:\s+(.+))?\s*$/
const PLACEHOLDER_RE = /^\[([a-z][a-z0-9 _-]*)\]/

function escapeHtml(md: MarkdownIt, value: string): string {
  return md.utils.escapeHtml(value)
}

/**
 * Custom block rule for `::: tab <label>` — single-line divider, no body.
 * Must run before markdown-it-container, otherwise the container rule will
 * try to consume content until a closing `:::`.
 */
function tabDividerRule(
  state: StateBlock,
  startLine: number,
  _endLine: number,
  silent: boolean,
): boolean {
  const start = (state.bMarks[startLine] ?? 0) + (state.tShift[startLine] ?? 0)
  const max = state.eMarks[startLine] ?? 0
  const line = state.src.slice(start, max)
  const match = TAB_LINE_RE.exec(line)
  if (!match) return false
  if (silent) return true

  const label = match[1]?.trim() ?? ''
  const token = state.push('tab_divider', 'div', 0)
  token.content = label
  token.markup = '::: tab'
  token.block = true

  state.line = startLine + 1
  return true
}

/**
 * Inline rule for user-fillable placeholders like `[your job title]`.
 *
 * Only matches lowercase-leading bracketed text, which avoids accidentally
 * eating reference-style markdown links (`[label][ref]`) or normal
 * sentences with bracketed annotations.
 */
function placeholderRule(state: StateInline, silent: boolean): boolean {
  if (state.src.charCodeAt(state.pos) !== 0x5b /* [ */) return false
  const slice = state.src.slice(state.pos)
  const match = PLACEHOLDER_RE.exec(slice)
  if (!match) return false
  if (silent) return true

  const token = state.push('placeholder', 'button', 0)
  token.content = match[1] ?? ''
  token.markup = match[0]

  state.pos += match[0].length
  return true
}

function renderContainerOpen(md: MarkdownIt, config: ContainerConfig, rawArgs: string): string {
  const label = rawArgs.trim()
  if (!config.labelOptional && label.length === 0) {
    // Author error: emit a debugging hint rather than crash.
    const safeName = escapeHtml(md, config.name)
    return `<aside class="block-${safeName}" data-block="${safeName}" data-error="missing label">`
  }
  const labelHeader =
    label.length > 0 ? `<header class="block-label">${escapeHtml(md, label)}</header>` : ''
  return [
    `<${config.tag} class="block-${config.name}" data-block="${config.name}">`,
    labelHeader,
    `<div class="block-body">`,
  ].join('')
}

function renderContainerClose(config: ContainerConfig): string {
  const copyBtn = config.hasCopy
    ? `<button type="button" class="block-copy" aria-label="Copy prompt">Copy</button>`
    : ''
  return `</div>${copyBtn}</${config.tag}>`
}

function registerContainer(md: MarkdownIt, config: ContainerConfig): void {
  md.use(container, config.name, {
    validate(params: string): boolean {
      return params.trim().startsWith(config.name)
    },
    render(tokens: readonly Token[], idx: number): string {
      const token = tokens[idx]
      if (!token) return ''
      if (token.nesting === 1) {
        const args = token.info.trim().slice(config.name.length)
        return renderContainerOpen(md, config, args)
      }
      return renderContainerClose(config)
    },
  })
}

/**
 * Lazily-constructed shared instance. Tests can call `createMarkdown()`
 * to get a fresh one.
 */
let sharedInstance: MarkdownIt | null = null

export function createMarkdown(): MarkdownIt {
  const md = new MarkdownIt({
    html: false,
    linkify: true,
    typographer: false,
    breaks: false,
  })

  // Block rules — register the tab divider before container so `::: tab X`
  // doesn't get swallowed as a container body.
  md.block.ruler.before('fence', 'tab_divider', tabDividerRule, {
    alt: ['paragraph'],
  })

  for (const config of CONTAINERS) {
    registerContainer(md, config)
  }

  // Inline rules
  md.inline.ruler.before('emphasis', 'placeholder', placeholderRule)

  // Renderers for our custom tokens
  md.renderer.rules['tab_divider'] = (tokens, idx) => {
    const token = tokens[idx]
    if (!token) return ''
    const content = escapeHtml(md, token.content)
    return `<div class="block-tab" data-block="tab" role="separator">${content}</div>\n`
  }

  md.renderer.rules['placeholder'] = (tokens, idx) => {
    const token = tokens[idx]
    if (!token) return ''
    const label = token.content
    const key = normalizePromptPlaceholderKey(label)
    const safeLabel = escapeHtml(md, label)
    const safeKey = escapeHtml(md, key)
    return `<button type="button" class="placeholder" data-placeholder-key="${safeKey}" data-placeholder-label="${safeLabel}" aria-label="Add value for [${safeLabel}]">[${safeLabel}]</button>`
  }

  // Open links in the same tab by default; mark external as such for a11y.
  const defaultLinkOpen =
    md.renderer.rules['link_open'] ??
    ((tokens, idx, options, _env, self) => self.renderToken(tokens, idx, options))

  md.renderer.rules['link_open'] = (tokens, idx, options, env, self) => {
    const token = tokens[idx]
    const href = token?.attrGet('href') ?? ''
    if (/^https?:\/\//i.test(href)) {
      token?.attrSet('target', '_blank')
      token?.attrSet('rel', 'noopener noreferrer')
    }
    return defaultLinkOpen(tokens, idx, options, env, self)
  }

  return md
}

/** Render a markdown string to HTML using the shared instance. */
export function renderMarkdown(source: string): string {
  if (sharedInstance === null) {
    sharedInstance = createMarkdown()
  }
  return sharedInstance.render(source)
}
