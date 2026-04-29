# 00 — Decisions

Decisions captured from the interview pass on 2026-04-29. These supersede defaults in `07-interview-agenda.md`.

## Scope

| # | Decision |
|---|---|
| **Length** | **30 days for both personas at launch.** Architecture is uncapped — a persona can extend past Day 30 later (e.g. an "Advanced" section) without code changes. |
| **Reference fidelity** | **Loose adaptation.** We're not mirroring `example-tips/` structurally. The reference informs arc and key takeaways; we'll change order, swap examples, and add or merge days where it makes the persona content land harder. |
| **Source content approach** | **Rewrite substantially.** Different phrasing, persona-tailored examples, freedom to reorder and to add extra days. The end product won't reflect the reference material directly. |
| **Build priority** | **Infrastructure first, content last.** v1 focus is to get all the plumbing (theming, accordion, content pipeline, progress, persona switching) working with placeholder/skeleton content. Day-by-day content polish is a separate, final phase done one day at a time. |

## v1 scope

**v1 = the app runs cleanly on localhost.** Vercel deploy is *not* a v1 deliverable. The deployment work is captured but moves to its own post-v1 step so we don't conflate "feature complete" with "publicly shipped."

## Coding standards & architecture quality

These are non-negotiable for the project.

| # | Decision |
|---|---|
| **TypeScript everywhere** | All source code in TS. Config files in TS where the tool supports it (`vite.config.ts`, `tailwind.config.ts`, `vitest.config.ts`). Markdown content files stay `.md` but their loaders/types are TS. No untyped JS. |
| **TS strictness** | `strict: true` in `tsconfig.json`. No `any` without an inline comment justifying it. `noImplicitAny`, `strictNullChecks`, `noUncheckedIndexedAccess` all on. |
| **Public APIs** | Each module exports the minimum surface needed. Named exports preferred over default exports. No re-exporting from `index.ts` barrel files unless it serves a clear purpose. |
| **Component contracts** | Every component declares its props and emits with TypeScript interfaces. No untyped `defineProps`. Runtime prop validation lives in the type system, not in `validator` functions. |
| **Single responsibility** | Components are presentation. Business logic lives in composables (`src/composables/`) or stores. `lib/` holds pure functions (markdown render, frontmatter parse, route resolution). |
| **Composables convention** | `useFoo()` returns reactive state + actions. Each composable has one job. Test composables in isolation via Vitest. |
| **No magic strings/numbers** | Persona ids, route names, storage keys, event types — all named constants in `src/constants.ts` or per-module. |
| **Imports** | Absolute imports via `@/` alias for everything inside `src/`. Sort: external → `@/` → relative. (oxlint will enforce.) |
| **Linting & formatting are mandatory** | oxlint + Prettier run as part of the post-build workflow (see `05-implementation-plan.md`). Pre-commit hook via `simple-git-hooks` + `lint-staged` so nothing untyped or unformatted lands on `main`. |
| **Scalable architecture** | The persona model, content model, and section schema are designed to extend without code changes (add a folder + a registry entry). New blocks/directives are added by registering once in `lib/markdown.ts` and creating a single component. New views are added without touching the router config beyond one line. |

## Technical

| # | Decision |
|---|---|
| **Framework** | Vue 3 + Vite (SPA). Not Nuxt. |
| **Package manager** | `pnpm` |
| **Linter + formatter** | `oxlint` + Prettier. (oxlint is Rust-based, ~50× faster than ESLint, drop-in for common rules.) |
| **Testing** | Vitest for utilities only (markdown parser, frontmatter parser, progress store, route resolver). No component or e2e tests in v1. |
| **AI context file** | `CLAUDE.md` at repo root, maintained as the project grows. Holds project summary, doc map, post-build commands, common tasks. |
| **Accessible primitives** | `reka-ui` (radix-vue successor) for the accordion and any other primitive that needs proper a11y. Headless, unstyled. |
| **localStorage abstraction** | `@vueuse/core`'s `useStorage` for reactive persistence inside Pinia stores. |
| **Repo layout** | Vue app at repo root. `docs/` alongside. Source markdown stays in `example-tips/` (read at build time if/when needed). |
| **Repo location** | New public repo on Steve's personal GitHub. |
| **Analytics** | None in v1. |
| **Hosting (post-v1)** | Vercel. End goal but explicitly out of v1. |

## Brand

| # | Decision |
|---|---|
| **Domain** | Vercel subdomain when we eventually deploy. Custom domain is post-v1. |
| **Logo / favicon** | Text wordmark "The Daily 10" + a simple "10" favicon. |
| **Typography** | Inter for UI, system monospace stack for code/prompt blocks. |
| **Persona accents** | Developer = calm blue. Product Manager = warm amber. Both must meet WCAG AA in light + dark. |

## Voice

| # | Decision |
|---|---|
| **Dev tone** | Same warm, conversational tone as PM. Examples are dev-flavoured (PRs, refactors, debugging, etc.) but the writing voice stays consistent across personas. |

## Content & UX

| # | Decision |
|---|---|
| **Inline placeholders** | Keep `[your job title]`-style highlighted spans. Users retype on each prompt; no stored profile in v1. |
| **Day 0 behaviour** | No special "skip" affordance. Uniform "Mark complete" button across all days. |
| **After mark-complete** | Day stays open, button toggles to "Mark incomplete." User opens the next day manually. |
| **Mobile week pills** | Full labels, horizontal scroll with snap. No abbreviation. |

## Footer & policy

| # | Decision |
|---|---|
| **Inspiration credit** | None. Content will be tweaked enough that the link to `couchto5k.ai` won't be material. No "inspired by" line on the home page or footer. |
| **Privacy line** | A short line on the home page: "Your progress is stored only in this browser." Same line repeats in the footer. |
| **Footer** | Repo link + the privacy line. No About page in v1. |

## What this changes in the existing docs

The following docs need updates to reflect the decisions above:

- `README.md` — drop the "fork of couchto5k.ai" framing; use neutral language.
- `01-concept.md` — soften the inspiration framing; content is informed by the reference, not derived from it. Add the "infrastructure-first" build philosophy.
- `02-architecture.md` — note that the Vue app sits at repo root.
- `03-ui-spec.md` — footer no longer has the inspiration credit; add the privacy line; HomeView footer mention removed.
- `05-implementation-plan.md` — split deploy work out of v1. v1 ends at "running cleanly on localhost." Deploy becomes a post-v1 step.
- `06-roadmap.md` — add "Vercel deploy + custom domain" as the top post-v1 task (not a future enhancement, just out of v1 scope).
- `07-interview-agenda.md` — mark complete, link to this decisions doc.

These updates are landed in the same commit as this file.
