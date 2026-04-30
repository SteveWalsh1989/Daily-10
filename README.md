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
│   ├── app-shell/          # Header, footer, persona switcher, theme toggle
│   ├── program/             # Week pills, day accordion, day content, complete button
│   └── ui/                  # Reusable primitives (UiTooltip)
├── composables/             # useAccordion, useDefaultWeek
├── content/                 # Persona registry + per-persona day markdown
├── lib/                     # markdown.ts, content.ts (parser + loader)
├── stores/                  # Pinia stores (progress, theme)
└── views/                   # HomeView, ProgramView
```

## Adding content

A new day is one markdown file under `src/content/<persona>/day-NN.md`:

```markdown
---
day: 5
title: 'Catch AI mistakes'
estimatedMinutes: 8
focus: 'Verification'
---

Today's exercise…

::: prompt Paste this prompt and hit Enter
I am a [your job title] at [where you work]. …
:::

::: takeaway
Stack imperfect checks. The odds of an error slipping through drop fast.
:::
```

Day numbers are zero-padded in filenames. The frontmatter fields are required and validated at load time. Container directives are: `prompt`, `followup`, `takeaway`, `note`, `bonus` — plus `tab` for inline section dividers. Inline `[lowercase placeholder]` becomes a highlighted user-fillable span.

Adding a new persona: edit `src/content/personas.ts`, create `src/content/<id>/meta.ts` + `day-*.md` files. The router and UI pick it up automatically.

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
