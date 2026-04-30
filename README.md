# The Daily 10

> Ten minutes a day to do better work with AI.

A short daily program that takes someone from "I chat with AI sometimes" to "AI is a real, daily part of how I do my job." The format is **role-tailored** — daily examples, prompts, and exercises are written for a specific persona rather than a generic audience.

Three personas at launch: **Software Developer**, **Product Manager**, and **QA**.

## Status

**Phases A → G complete. v1 ready on localhost.** Full app + seed content + polish pass. 31 days × 3 personas (93 markdown files) render through the accordion. Polished UI: design tokens, cool dark-mode palette, custom persona dropdown, motivational progress bar, tooltips on every icon button, mobile-friendly at 375px, skip-to-content link.

72/72 tests pass, type-check ✅, lint ✅, build ✅.

Next: Phase H — Vercel deploy + content polish. See [`docs/05-implementation-plan.md`](docs/05-implementation-plan.md).

To verify locally:

```bash
pnpm install
pnpm dev          # starts Vite at http://localhost:5173/
pnpm test         # Vitest smoke test
pnpm type-check   # vue-tsc --noEmit
pnpm build        # production build into dist/
pnpm lint         # oxlint
```

## Deploying to Vercel

`vercel.json` is committed at repo root (SPA rewrite for deep links — `/qa/week/2#day-10` survives a hard refresh).

**One-time setup** (web dashboard):

1. Go to <https://vercel.com/new>.
2. Import the GitHub repo `SteveWalsh1989/Daily-10`.
3. Framework auto-detects as Vite. Leave defaults.
4. Click **Deploy**.

**Or via CLI:**

```bash
pnpm dlx vercel login
pnpm dlx vercel --prod
```

Every push to `main` auto-deploys after that. PRs get preview URLs.

## CI / Release

`.github/workflows/ci.yml` runs on every push and PR targeting `main`:

- format / lint / type-check / test / build (Node 22, pnpm 10, cached pnpm store)
- on push to `main` only: a `release` job tags + creates a GitHub Release with auto-generated notes

Branch flow: feature branches → `develop` → `main`. Merging to `main` is the "release event" — Vercel re-deploys, GitHub Actions creates the tagged release. See [`docs/02-architecture.md`](docs/02-architecture.md#ci--release-pipeline) for branch-protection setup.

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

- [`example-tips/`](example-tips/) — original reference content for Days 0–30 across four week files (`week-1.md` … `week-4.md`)
- [`example-tips/new-tips-wip/`](example-tips/new-tips-wip/) — approved seed content for the app: `developer/`, `product-manager/`, and `qa/`, each with `day-00.md` through `day-30.md`
- [`screenshots/`](screenshots/) — visual reference for the per-day block styles (prompt panels, takeaway boxes, tab dividers, copy buttons)

The original week files inform the **structure and visual treatment** of the app. The `new-tips-wip` folders are the current working content source; promote them into `src/content/<persona>/` when building the content layer.

## Key decisions

- **Stack**: Vue 3 + Vite + TypeScript + Tailwind v4 + Pinia + vue-router. Package manager: `pnpm`.
- **v1 target**: app running cleanly on localhost. Vercel deploy is post-v1.
- **Light + dark mode** with a `system` default.
- **Persona model**: each persona is a content folder + an entry in a small registry (id, label, tagline, accent). No per-persona UI tweaks in v1 — content + accent only.
- **Progress tracking**: `localStorage` via Pinia (no backend, no accounts in v1).
- **App name**: The Daily 10. **Tagline**: Ten minutes a day to do better work with AI.
- **Build philosophy**: infrastructure first, then promote seeded content from `example-tips/new-tips-wip/`. Day-by-day content polish can happen against the working app.

See [`docs/00-decisions.md`](docs/00-decisions.md) for the full set of decisions and [`docs/02-architecture.md`](docs/02-architecture.md) for rationale.
