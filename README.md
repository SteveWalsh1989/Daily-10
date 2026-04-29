# The Daily 10

> Ten minutes a day to build a real AI practice.

A short daily program that takes someone from "I chat with AI sometimes" to "AI is a real, daily part of how I do my job." The format is **role-tailored** — daily examples, prompts, and exercises are written for a specific persona rather than a generic audience.

Two personas at launch: **Software Developer** and **Product Manager**.

## Status

**Phase A complete** — scaffold, toolchain, and theming foundation are in place. Dev server runs, build passes, type-check passes, lint passes, smoke test passes. No real app surface yet (App.vue is a placeholder).

Next: Phase B (theme store + ThemeToggle + header shell). See [`docs/05-implementation-plan.md`](docs/05-implementation-plan.md) for the full phase breakdown.

To verify locally:

```bash
pnpm install
pnpm dev          # starts Vite at http://localhost:5173/
pnpm test         # Vitest smoke test
pnpm type-check   # vue-tsc --noEmit
pnpm build        # production build into dist/
pnpm lint         # oxlint
```

## How to pick this up later

1. Read [`docs/00-decisions.md`](docs/00-decisions.md) first — what's settled and what isn't.
2. Read [`docs/01-concept.md`](docs/01-concept.md) for the why and what.
3. Skim [`docs/02-architecture.md`](docs/02-architecture.md) and [`docs/03-ui-spec.md`](docs/03-ui-spec.md) to load the build target.
4. Follow [`docs/05-implementation-plan.md`](docs/05-implementation-plan.md) step by step.

## AI assistant context

Two equivalent files at repo root for AI coding assistants:

- [`CLAUDE.md`](CLAUDE.md) — picked up by Claude Code
- [`AGENTS.md`](AGENTS.md) — vendor-neutral, picked up by Codex and other tools

They mirror each other; keep them in sync when updating either.

## Doc index

| Doc                                                        | Purpose                                                                  |
| ---------------------------------------------------------- | ------------------------------------------------------------------------ |
| [00 — Decisions](docs/00-decisions.md)                     | Settled decisions from the interview pass — read first                   |
| [01 — Concept](docs/01-concept.md)                         | Vision, personas, reference materials                                    |
| [02 — Architecture](docs/02-architecture.md)               | Tech stack, file structure, routes, stores, content pipeline             |
| [03 — UI spec](docs/03-ui-spec.md)                         | Layout, header, week pills, accordion, theming, mobile, accessibility    |
| [04 — Content authoring](docs/04-content-authoring.md)     | Markdown directives, frontmatter, inline placeholders, day-file template |
| [05 — Implementation plan](docs/05-implementation-plan.md) | Build order, verification, post-build commands                           |
| [06 — Roadmap](docs/06-roadmap.md)                         | Out-of-scope for v1, prioritised future enhancements                     |
| [07 — Interview agenda](docs/07-interview-agenda.md)       | Original interview questions (now answered in 00-decisions.md)           |

## Reference materials in this repo

- [`example-tips/`](example-tips/) — reference content for Days 0–30 across four week files (`week-1.md` … `week-4.md`)
- [`example-tips/new-tips-wip/`](example-tips/new-tips-wip/) — draft persona content for review only. Do **not** wire this folder into the app or use it as build input until the drafts are explicitly promoted to `src/content/<persona>/`.
- [`screenshots/`](screenshots/) — visual reference for the per-day block styles (prompt panels, takeaway boxes, tab dividers, copy buttons)

These inform the **structure and visual treatment** of the app. The content we ship will be substantially rewritten — different phrasing, persona-tailored examples, and freedom to reorder, merge, or add days. The reference is a starting point, not a template to follow line-by-line.

## Key decisions

- **Stack**: Vue 3 + Vite + TypeScript + Tailwind v4 + Pinia + vue-router. Package manager: `pnpm`.
- **v1 target**: app running cleanly on localhost. Vercel deploy is post-v1.
- **Light + dark mode** with a `system` default.
- **Persona model**: each persona is a content folder + an entry in a small registry (id, label, tagline, accent). No per-persona UI tweaks in v1 — content + accent only.
- **Progress tracking**: `localStorage` via Pinia (no backend, no accounts in v1).
- **App name**: The Daily 10. **Tagline**: Ten minutes a day to build a real AI practice.
- **Build philosophy**: infrastructure first, content last. Day-by-day content polish is a separate phase done one day at a time.

See [`docs/00-decisions.md`](docs/00-decisions.md) for the full set of decisions and [`docs/02-architecture.md`](docs/02-architecture.md) for rationale.
