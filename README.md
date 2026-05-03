# The Daily 10

> Ten minutes a day to do better work with Claude.

A short daily program that takes someone from "I chat with Claude sometimes" to "Claude is a real, daily part of how I do my job." The format is **role-tailored** — daily examples, prompts, and exercises are written for a specific persona rather than a generic audience. Exercises are built around Claude.ai and Claude Code; the underlying techniques transfer, but the program is written for Claude specifically.

Four personas at launch: **Software Developer**, **Product Manager**, **Product Designer**, and **QA**.

## Stack

Vue 3 + Vite + TypeScript · Tailwind v4 · Pinia (`@vueuse/core` `useStorage`) · vue-router · `reka-ui` for accessible primitives · `markdown-it` + `markdown-it-container` for content · oxlint + Prettier · Vitest. Package manager: `pnpm`.

## Local development

```bash
pnpm install
pnpm dev          # Vite at http://localhost:5173/
pnpm test         # Vitest
pnpm type-check   # vue-tsc --noEmit
pnpm build        # production build into dist/
pnpm lint         # oxlint
```

## Project layout

```
src/
├── main.ts
├── App.vue
├── router.ts
├── constants.ts
├── assets/                 # Tailwind entry + design tokens
├── components/
│   ├── app-shell/          # Header, footer, persona switcher, settings link, theme toggle
│   ├── program/             # Week/area nav, day accordion, progress, complete button
│   └── ui/                  # Reusable primitives (UiTooltip)
├── composables/             # useAccordion, useDefaultWeek, useDefaultArea
├── content/                 # Persona registry, source maps, per-persona markdown
├── lib/                     # markdown.ts, content.ts (parser + day-source loader)
├── stores/                  # Pinia stores (progress, theme, view mode, prompts)
└── views/                   # HomeView, ProgramView, SettingsView
```

## Current app surfaces

- Track pages support week and category navigation, progress persistence, lesson
  search, and single-open day accordions.
- Prompt and follow-up blocks can be copied or saved to a local prompt library.
- `/settings` contains Appearance, Program, and Prompts sections. Opening it
  from a track defaults the prompt library to that active persona and includes a
  back affordance to return to the previous route.
- Settings, progress, placeholders, and saved prompts are stored locally in the
  browser; there is no backend or account system.

## Adding content

Current content covers Software Developer through Day 41, and Product Manager,
Product Designer, and QA through Day 30. Each track can declare its own length.
Lesson display metadata lives in top-level `src/content/personas-content-*.ts`
modules so each track can be reviewed without opening every Markdown file.

A new lesson has two parts:

1. A semantic markdown file under `src/content/<persona>/<source>.md`
2. A `days` entry in the matching `src/content/personas-content-*.ts` module
   that maps a visible day number to that source slug and owns the display
   metadata

Example markdown file:

```markdown
Today's exercise…

::: prompt Paste this prompt and hit Enter
I am a [your job title] at [where you work]. …
:::

::: takeaway
Stack imperfect checks. The odds of an error slipping through drop fast.
:::
```

Example `days` entry:

```ts
export const personasContentDeveloper = {
  intro: 'From chatting with Claude to shipping with Claude Code — for working developers.',
  sections,
  days: [
    {
      day: 5,
      source: 'catch-ai-mistakes',
      title: 'Catch AI mistakes',
      estimatedMinutes: 8,
      focus: 'Quality',
      reviewedAt: '2026-05-03',
      tags: ['verification'],
      strands: ['responsible-use'],
    },
  ],
} as const satisfies PersonaContent
```

The `source` value must match the filename without `.md`. The visible day number
comes from the persona content module, not the filename or markdown frontmatter.
That makes reordering cheap: edit the `days` entries and the relevant `sections`
day arrays in the same module; keep the markdown filenames stable.

Required lesson metadata fields are `title`, `estimatedMinutes`, `focus`, and
`reviewedAt`. Use `reviewedAt` as an ISO date (`YYYY-MM-DD`) for the most recent
review of model/tool/UI-specific guidance. `focus` must be one of the persona's
allowed categories in `src/content/personas.ts`. Optional `tags` and `strands`
live beside the lesson metadata, not in Markdown.

Container directives are: `prompt`, `followup`, `takeaway`, `note`, `bonus` —
plus `tab` for inline section dividers. Inline `[lowercase placeholder]` becomes
a highlighted user-fillable span.

Fast-changing Claude model-family labels live in `src/content/claude-models.ts`.
Use content variables such as `{{CLAUDE_MODEL_FAMILY_EXAMPLES}}` in Markdown
instead of hard-coding model family names in prose.

Adding a new persona: edit `src/content/personas.ts`, create semantic markdown
files under `src/content/<id>/`, add a `src/content/personas-content-<id>.ts`
module, then register that module in `src/content/personas-content.ts`. No
router, store, or component changes should be needed.

## Deploying to Vercel

`vercel.json` is committed (SPA rewrite for deep links — `/qa/week/2#day-10` survives a hard refresh).

**One-time setup** (web dashboard):

1. <https://vercel.com/new>
2. Import this repo
3. Framework auto-detects as Vite — defaults are correct
4. Deploy

**Or CLI:**

```bash
pnpm dlx vercel login
pnpm dlx vercel --prod
```

Every push to `main` auto-deploys. PRs get preview URLs.

## CI / Release

`.github/workflows/ci.yml` runs on every push and PR targeting `main`:

- format / lint / type-check / test / build (Node 22, pnpm 10, cached pnpm store)
- on push to `main` only: a `release` job tags + creates a GitHub Release with auto-generated notes

Branch flow: feature branches → `develop` → `main`. Merging to `main` is the release event — Vercel re-deploys and Actions cuts a tagged release.
