# 02 — Architecture

## Tech stack

| Concern | Choice | Why |
|---|---|---|
| Framework | Vue 3 + Vite + TypeScript (SPA, not Nuxt) | Lightest weight, fastest dev loop. We don't need SSR/SSG — content is small, client-rendered is fine, persona/progress state is local. |
| TypeScript | Strict mode (`strict: true`, `noUncheckedIndexedAccess: true`) | Project-wide. All source + most config files in TS. See [`00-decisions.md`](00-decisions.md#coding-standards--architecture-quality). |
| Styling | Tailwind CSS v4 | CSS-first config via `@theme`. Pairs well with CSS variables for light/dark theming. |
| State | Pinia + `@vueuse/core` `useStorage` | Reactive `localStorage` persistence inside Pinia stores. No subscribe-and-rehydrate boilerplate. |
| Routing | vue-router (history mode) | Persona switcher, week deep links, hash-based day open state. |
| Accessible primitives | `reka-ui` (radix-vue successor) | Headless, unstyled, fully a11y-compliant primitives. Used for the accordion and any future primitive that needs proper a11y (focus management, keyboard handling, ARIA). |
| Markdown | `markdown-it` + `markdown-it-container` + raw imports (`?raw`) | Day content lives in `.md` files. Typed callouts via `:::` container directives. Inline `[…]` placeholders via a small custom rule. |
| Icons | `lucide-vue-next` | Minimal, clean line icons. Tree-shakeable. |
| Lint + format | `oxlint` + Prettier | oxlint = Rust-based, ~50× faster than ESLint. Prettier handles formatting. Both run via post-build workflow. |
| Pre-commit hook | `simple-git-hooks` + `lint-staged` | Format and lint changed files before they land on `main`. |
| Testing | Vitest (utilities only in v1) | Unit-test markdown parser, frontmatter parser, progress store, route resolver. No component or e2e tests in v1. |
| Hosting (post-v1) | Vercel | Zero-config for Vite. Free tier. Push to GitHub → auto-deploy. **v1 ships when running cleanly on localhost; deploy comes after.** |

### Stack rationale

We could go simpler (e.g. plain HTML + vanilla JS) but the persona/progress/theming surface area benefits from a small framework. We could go heavier (Nuxt for SSR) but there's no SEO or fetch-on-load reason to need it — this is a purely client-rendered learning app and Vercel can serve it as static + a SPA rewrite.

## File structure

```
the-daily-10/
├── public/
│   └── favicon.svg
├── src/
│   ├── main.ts
│   ├── App.vue
│   ├── router.ts
│   ├── style.css                       # Tailwind entry + CSS vars for theming
│   ├── assets/
│   ├── components/
│   │   ├── AppHeader.vue               # Logo, persona switcher, theme toggle
│   │   ├── AppFooter.vue
│   │   ├── ThemeToggle.vue             # Light/dark/system
│   │   ├── PersonaSwitcher.vue
│   │   ├── ProgressBar.vue             # X/total days complete (total = Day 0 + however many days persona declares)
│   │   ├── WeekPills.vue               # Horizontal pill nav for weeks
│   │   ├── DayAccordion.vue            # Collapsable day; one open at a time
│   │   ├── DayContent.vue              # Renders markdown body for a single day
│   │   ├── PromptBlock.vue             # Copyable prompt callout
│   │   ├── FollowupBlock.vue           # Follow-up prompt callout
│   │   ├── TakeawayBlock.vue           # Key Takeaway callout
│   │   ├── TabHeading.vue              # "Tab 1" / "Tab 2" inline divider
│   │   ├── NoteBlock.vue               # Branching/troubleshooting note
│   │   ├── BonusBlock.vue              # "Take this further" aside
│   │   ├── PromptPlaceholder.vue       # Inline orange [your job title]-style span
│   │   ├── CopyButton.vue              # Reusable copy-to-clipboard button
│   │   └── CompleteButton.vue          # Mark day done / undo
│   ├── views/
│   │   ├── HomeView.vue                # Landing + persona picker
│   │   └── ProgramView.vue             # Week pills + day accordion
│   ├── stores/
│   │   ├── persona.ts                  # current persona, persisted
│   │   ├── progress.ts                 # completed days per persona, persisted
│   │   └── theme.ts                    # light/dark/system, persisted
│   ├── content/
│   │   ├── personas.ts                 # Persona registry
│   │   ├── developer/
│   │   │   ├── meta.ts
│   │   │   ├── day-00.md
│   │   │   └── day-01.md … day-NN.md   # however many days the persona has
│   │   └── product-manager/
│   │       ├── meta.ts
│   │       ├── day-00.md
│   │       └── day-01.md … day-NN.md
│   ├── composables/
│   │   ├── useAccordion.ts             # Single-open accordion state + hash sync
│   │   ├── useCopyToClipboard.ts       # Copy + transient "copied" state
│   │   └── useDefaultWeek.ts           # Resolve next-uncompleted week for a persona
│   ├── lib/
│   │   ├── markdown.ts                 # markdown-it instance + container configs + placeholder rule
│   │   └── content.ts                  # loadDay() + listDays() helpers
│   ├── constants.ts                    # Named constants (route names, storage keys, etc.)
│   └── types.ts
├── index.html
├── tailwind.config.ts
├── vite.config.ts
├── vercel.json                         # SPA rewrite for deep links
├── tsconfig.json
├── package.json
└── README.md                           # setup, deploy, content authoring
```

## Routes

| Path | View | Purpose |
|---|---|---|
| `/` | `HomeView` | Hero, tagline, "pick your track" persona cards |
| `/:persona` | `ProgramView` | Single program page: header + horizontal week pills + accordion of days for active week |
| `/:persona/week/:weekNum` | `ProgramView` | Same view, specific week active. Hash like `#day-5` auto-opens that accordion. |

**Validation:**
- Persona slugs: `developer`, `product-manager`. Unknown → redirect to `/`.
- `:weekNum` is bounded by the `sections` array length in the active persona's `meta.ts` — there is no fixed max in code. Unknown → redirect to the persona's default.

**Default week**: when landing on `/:persona`, the router resolves to the week containing the user's next-uncompleted day (or Setup / Week 1 for new visitors).

## Personas

`src/content/personas.ts` is a small typed registry:

```ts
export type PersonaId = 'developer' | 'product-manager'

export interface Persona {
  id: PersonaId
  label: string                  // "Software Developer"
  tagline: string                // "From chat to shipping with Claude Code."
  accent: string                 // CSS colour token, e.g. 'oklch(...)' or hex
}

export const personas: Persona[] = [...]
```

Adding a new persona = one entry here + a content folder + a `meta.ts`. No code changes elsewhere. See [`06-roadmap.md`](06-roadmap.md) for "more personas" notes.

## Stores (Pinia)

### `progress.ts`

```ts
state: {
  completed: Record<PersonaId, number[]>   // e.g. { developer: [0,1,2] }
}
getters: {
  isComplete(persona, day): boolean
  countComplete(persona): number
  currentStreak(persona): number
}
actions: {
  toggle(persona, day): void
  reset(persona): void
}
```

Persisted to `localStorage` via a small `store.$subscribe` hook on hydration — no extra plugin.

### `theme.ts`

```ts
state: {
  preference: 'light' | 'dark' | 'system'
}
```

- Persists to localStorage.
- Listens to `prefers-color-scheme` changes when set to `system`.
- Applies `class="dark"` on `<html>` to drive Tailwind dark mode.
- Bootstrapped before app mount in `main.ts` to avoid a flash of incorrect theme.

### `persona.ts`

Tracks the currently-active persona (mostly a convenience — the URL is the source of truth). Persisted so a return visit lands back where the user was.

## Content pipeline

### Loading

```ts
const files = import.meta.glob<string>(
  './content/<persona>/day-*.md',
  { query: '?raw', import: 'default', eager: false },
)
```

Files load on demand when `loadDay(personaId, dayNumber)` is called.

### Schema

```ts
export interface DayMeta {
  day: number                     // 0–N; 0 is the Setup prerequisite. N is whatever the persona declares.
  title: string
  estimatedMinutes: number
  focus: string                   // short tag e.g. "Prompting", "Context", "Tools"
}

export interface DayContent extends DayMeta {
  bodyHtml: string                // rendered HTML with directives → component placeholders
}
```

`listDays(persona)` reads `meta.ts` for the persona, returns ordered `DayMeta[]`. `meta.ts` also declares the **section grouping** (week pills):

```ts
export interface Section {
  id: string                      // 'setup', 'week-1', …
  title: string                   // 'Setup', 'Week 1', …
  days: number[]                  // [0], [1,2,3,4,5,6,7], …
}
```

### Rendering

`src/lib/markdown.ts` exports a configured `markdown-it` instance with:
- Six `markdown-it-container` directives (`prompt`, `followup`, `takeaway`, `tab`, `note`, `bonus`)
- A custom inline rule for `[…]` placeholders inside prompt-like containers
- Each directive emits a `<custom-block-tag>` placeholder; `DayContent.vue` post-processes the rendered HTML to mount real Vue components in those slots

See [`04-content-authoring.md`](04-content-authoring.md) for the full grammar and authoring guidance.

## Theming

CSS variables in `src/style.css`:

```css
:root {
  --bg: …; --surface: …; --text: …; --text-muted: …;
  --accent: …; --border: …;
  --prompt-bg: …; --followup-bg: …; --takeaway-bg: …;
}
:root.dark {
  /* dark overrides */
}
```

Tailwind v4's `@theme` directive maps colour tokens to those CSS vars, so utility classes (`bg-surface`, `text-muted`, etc.) work in both themes automatically.

Each persona has a single accent colour used for:
- Active week pill
- Progress bar fill
- "Mark complete" button
- Focus ring on day-card headers

The rest of the UI stays neutral. See [`03-ui-spec.md`](03-ui-spec.md) for the exact treatment.

## Deployment

- `vercel.json`:
  ```json
  { "rewrites": [{ "source": "/(.*)", "destination": "/" }] }
  ```
  so deep links like `/product-manager/week/2#day-10` work on hard refresh.
- `pnpm build` → `dist/`.
- One-time: connect repo to Vercel, no env vars needed. Auto-deploy on push to `main`.
- Custom domain optional; configured later in the Vercel dashboard.

## Inspiration

For Vue conventions (component layout, store patterns, composables) the implementation can take light cues from `/Users/stevewalsh/Documents/Projects/lightspeed-migration` — but only patterns. This app is much smaller; do not import its dependencies or copy its complexity.
