import MarkdownIt from 'markdown-it'
import container from 'markdown-it-container'

import { getScreenshot } from '@/content/screenshots'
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
 * Five container directives + two custom block rules + one inline rule:
 *
 *   ::: prompt   <label>     copyable prompt panel (with copy button)
 *   ::: followup <label>     follow-up prompt panel (with copy button)
 *   ::: takeaway             lesson takeaway (label optional)
 *   ::: note     <label>     branching / troubleshooting aside
 *   ::: bonus    <label>     "Take this further" optional aside
 *   ::: tab      <label>     inline divider (NOT a container — single line)
 *   ::: screenshot <id>       registered content screenshot (single line)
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
  readonly defaultLabel?: string
}

const CONTAINERS: readonly ContainerConfig[] = [
  { name: 'prompt', tag: 'aside', hasCopy: true, labelOptional: false },
  { name: 'followup', tag: 'aside', hasCopy: true, labelOptional: false },
  {
    name: 'takeaway',
    tag: 'aside',
    hasCopy: false,
    labelOptional: true,
    defaultLabel: 'Key takeaway',
  },
  { name: 'note', tag: 'aside', hasCopy: false, labelOptional: true },
  { name: 'bonus', tag: 'aside', hasCopy: false, labelOptional: true },
] as const

const TAB_LINE_RE = /^::: ?tab(?:\s+(.+))?\s*$/
const SCREENSHOT_LINE_RE = /^::: ?screenshot(?:\s+(.+))?\s*$/
const SCREENSHOT_ID_RE = /^[a-z0-9][a-z0-9-]*(?:\/[a-z0-9][a-z0-9-]*)*$/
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
 * Custom block rule for `::: screenshot <id>` — single-line registered image.
 * Captions and alt text live in `src/content/screenshots.ts` so shared images
 * can be reused without duplicating accessibility text across day files.
 */
function screenshotRule(
  state: StateBlock,
  startLine: number,
  _endLine: number,
  silent: boolean,
): boolean {
  const start = (state.bMarks[startLine] ?? 0) + (state.tShift[startLine] ?? 0)
  const max = state.eMarks[startLine] ?? 0
  const line = state.src.slice(start, max)
  const match = SCREENSHOT_LINE_RE.exec(line)
  if (!match) return false
  if (silent) return true

  const id = match[1]?.trim() ?? ''
  const token = state.push('screenshot', 'figure', 0)
  token.content = id
  token.markup = '::: screenshot'
  token.block = true

  state.line = startLine + 1
  return true
}

/**
 * Inline rule for user-fillable placeholders like `[your job title]`.
 *
 * Runs after standard links so `[lowercase label](path)` stays a link.
 */
function placeholderRule(state: StateInline & { linkLevel?: number }, silent: boolean): boolean {
  if ((state.linkLevel ?? 0) > 0) return false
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
  const label = rawArgs.trim() || config.defaultLabel || ''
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
  const actions = config.hasCopy
    ? [
        `<div class="block-actions">`,
        `<button type="button" class="block-save" aria-label="Save prompt">Save</button>`,
        `<button type="button" class="block-copy" aria-label="Copy prompt">Copy</button>`,
        `</div>`,
      ].join('')
    : ''
  return `</div>${actions}</${config.tag}>`
}

function renderScreenshotError(md: MarkdownIt, id: string): string {
  const safeId = escapeHtml(md, id.length > 0 ? id : '(missing id)')
  return [
    `<aside class="block-note" data-block="note" data-error="unknown screenshot">`,
    `<header class="block-label">Screenshot error</header>`,
    `<div class="block-body">Unknown screenshot: ${safeId}</div>`,
    `</aside>\n`,
  ].join('')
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
  md.block.ruler.before('fence', 'screenshot', screenshotRule, {
    alt: ['paragraph'],
  })

  for (const config of CONTAINERS) {
    registerContainer(md, config)
  }

  // Inline rules
  md.inline.ruler.after('link', 'placeholder', placeholderRule)

  // Renderers for our custom tokens
  md.renderer.rules['tab_divider'] = (tokens, idx) => {
    const token = tokens[idx]
    if (!token) return ''
    const content = escapeHtml(md, token.content)
    return `<div class="block-tab" data-block="tab" role="separator">${content}</div>\n`
  }

  md.renderer.rules['screenshot'] = (tokens, idx) => {
    const token = tokens[idx]
    if (!token) return ''
    const id = token.content.trim()
    if (!SCREENSHOT_ID_RE.test(id)) return renderScreenshotError(md, id)

    const screenshot = getScreenshot(id)
    if (!screenshot) return renderScreenshotError(md, id)

    const safeId = escapeHtml(md, id)
    const safeSrc = escapeHtml(md, screenshot.src)
    const safeAlt = escapeHtml(md, screenshot.alt)
    const safeCaption = escapeHtml(md, screenshot.caption)
    const { width, height, displayWidth } = screenshot

    return [
      `<figure class="content-screenshot" data-screenshot="${safeId}" style="--screenshot-width: ${displayWidth}px">`,
      `<img src="${safeSrc}" alt="${safeAlt}" width="${width}" height="${height}" loading="lazy" decoding="async">`,
      `<figcaption>${safeCaption} `,
      `<a href="${safeSrc}" target="_blank" rel="noopener noreferrer" aria-label="View full-size image: ${safeAlt}">View full size</a></figcaption>`,
      `</figure>\n`,
    ].join('')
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

/** Keep the opening paragraph above the spread and the takeaway beside the exercise. */
export function renderMarkdown(source: string): string {
  const markdown = (sharedInstance ??= createMarkdown())
  const environment = {}
  const tokens = markdown.parse(source, environment)
  const render = (part: typeof tokens) =>
    markdown.renderer.render(part, markdown.options, environment)
  const takeawayStart = tokens.findIndex(
    (token) => token.level === 0 && token.type === 'container_takeaway_open',
  )
  if (takeawayStart === -1) return render(tokens)

  const takeawayEnd =
    tokens.findIndex(
      (token, index) =>
        index > takeawayStart && token.level === 0 && token.type === 'container_takeaway_close',
    ) + 1
  const introEnd =
    tokens[0]?.type === 'paragraph_open'
      ? tokens.findIndex((token) => token.type === 'paragraph_close') + 1
      : 0
  const intro = introEnd
    ? `<div class="lesson-intro">${render(tokens.slice(0, introEnd))}</div>`
    : ''
  const takeaway = render(tokens.slice(takeawayStart, takeawayEnd))
  const exercise = [...tokens.slice(introEnd, takeawayStart), ...tokens.slice(takeawayEnd)]
  const firstBlock = exercise[0]
  const heading =
    firstBlock && !['heading_open', 'tab_divider'].includes(firstBlock.type)
      ? '<h4>Practice</h4>'
      : ''
  return `${intro}<div class="lesson-spread">${takeaway}<div class="lesson-exercise">${heading}${render(exercise)}</div></div>`
}

export function extractLessonPreview(
  source: string,
  promptKind: 'prompt' | 'followup' | undefined,
  promptIndex: number,
): { takeaway: string; prompt: string } | null {
  const markdown = (sharedInstance ??= createMarkdown())
  const tokens = markdown.parse(source, {})
  const lines = source.split(/\r\n?|\n/)
  const takeawayRange = tokens.find((token) => token.type === 'container_takeaway_open')?.map
  const promptRange = tokens.filter((token) =>
    promptKind
      ? token.type === `container_${promptKind}_open`
      : token.type === 'container_prompt_open' || token.type === 'container_followup_open',
  )[promptIndex]?.map
  if (!takeawayRange || !promptRange) return null

  // Container ranges omit the closing fence. Keep the original line breaks and placeholders.
  const takeaway = lines
    .slice(takeawayRange[0] + 1, takeawayRange[1])
    .join('\n')
    .trim()
  const prompt = lines
    .slice(promptRange[0] + 1, promptRange[1])
    .join('\n')
    .trim()
  return takeaway && prompt ? { takeaway, prompt } : null
}
