# AGENTS.md

Project orientation for any AI coding assistant (Codex, Claude, Cursor, etc.) picking up work in this repo. Read this first; it's a short pointer to the docs that hold the real detail.

> **Note:** This file mirrors [`CLAUDE.md`](CLAUDE.md). Keep them in sync — when you update one, update the other in the same commit.

## Project

**The Daily 10** — a 30-day, ~10-minute-a-day program that takes someone from chatting with AI to using it as a real part of their job. Content is **role-tailored**: three personas at launch, Software Developer, Product Manager, and QA.

> Tagline: Ten minutes a day to build a real AI practice.

## Status

**Phases A → F complete.** Seed content (31 days × 3 personas = 93 markdown files) is in `src/content/` and renders real bodies through the accordion. Per-persona `meta.ts` files declare `sections` + `intro`. A leaf `section-defaults.ts` module breaks what would otherwise be a circular module graph. 72/72 tests pass (12 new seed-content integration tests), type-check ✅, lint ✅, build ✅.

**Next: Phase G** — polish pass. HomeView refinement, mobile pass (week-pill scroll behaviour at 375px, accordion full-width, header tagline collapse), a11y pass (focus rings, ARIA on accordion, keyboard navigation, AA contrast in both themes). See [`docs/05-implementation-plan.md`](docs/05-implementation-plan.md). After Phase G, v1 ships to localhost; Vercel deploy is Phase H.

Sanity-check commands before resuming:

```bash
pnpm install
pnpm dev
pnpm type-check
pnpm test
pnpm build
pnpm lint
```

All five must pass before adding new code.

## Where to read

| If you need…                                                 | Read                                                               |
| ------------------------------------------------------------ | ------------------------------------------------------------------ |
| What's settled and non-negotiable                            | [`docs/00-decisions.md`](docs/00-decisions.md)                     |
| Why this exists, the personas, the reference materials       | [`docs/01-concept.md`](docs/01-concept.md)                         |
| Tech stack, file structure, routes, stores, content pipeline | [`docs/02-architecture.md`](docs/02-architecture.md)               |
| Visual layout, accordion behaviour, theming, mobile, a11y    | [`docs/03-ui-spec.md`](docs/03-ui-spec.md)                         |
| How to write or update a day                                 | [`docs/04-content-authoring.md`](docs/04-content-authoring.md)     |
| Build order, verification checklist, post-build commands     | [`docs/05-implementation-plan.md`](docs/05-implementation-plan.md) |
| What's out of v1, what's coming next, what's deferred        | [`docs/06-roadmap.md`](docs/06-roadmap.md)                         |
| The original interview questions and answers                 | [`docs/07-interview-agenda.md`](docs/07-interview-agenda.md)       |
| Original reference content (Days 0–30)                       | [`example-tips/`](example-tips/)                                   |
| Approved seed content for the app                            | [`example-tips/new-tips-wip/`](example-tips/new-tips-wip/)         |
| Visual reference (block styles, copy buttons, takeaways)     | [`screenshots/`](screenshots/)                                     |

## Coding standards (non-negotiable)

These apply to every file written in this project. Full detail in [`docs/00-decisions.md`](docs/00-decisions.md#coding-standards--architecture-quality).

- **TypeScript everywhere.** All source + most config files. No untyped JS. `strict: true` + `noUncheckedIndexedAccess: true`.
- **No `any`** without an inline comment justifying it.
- **Components are presentation.** Business logic lives in composables (`src/composables/`) or stores (`src/stores/`). Pure functions live in `src/lib/`.
- **Typed prop/emit contracts** — every component declares its surface with TS interfaces. No untyped `defineProps`.
- **Named exports preferred** over default exports. No barrel `index.ts` files unless they serve a clear purpose.
- **No magic strings/numbers** — persona ids, route names, storage keys, etc. live in `src/constants.ts` or per-module constants.
- **Single accent per persona** — UI stays neutral; persona accent colour is used only on progress bar fill, active week pill, mark-complete CTA, and accordion focus ring.
- **Imports** — absolute via `@/` alias inside `src/`. Sort: external → `@/` → relative.
- **Component layout** — components live under `src/components/<domain>/` (e.g. `app-shell/`, `program/`) and are filename-prefixed with the domain (`AppShellHeader.vue`, `ProgramDayAccordion.vue`). New components pick the matching domain folder; if none fits, create a new one and prefix accordingly.

## Tech stack

- Vue 3 + Vite + TypeScript (SPA, not Nuxt)
- Tailwind v4 (CSS-first config via `@theme`)
- Pinia + `@vueuse/core` `useStorage` for reactive localStorage
- vue-router (history mode)
- `reka-ui` for accessible primitives (accordion, etc.)
- `markdown-it` + `markdown-it-container` for content
- `lucide-vue-next` for icons
- oxlint + Prettier + simple-git-hooks + lint-staged
- Vitest for unit tests on utilities (markdown parser, frontmatter parser, progress store, route resolver)
- Package manager: `pnpm`

## Post-build workflow ("done means commit-ready")

After any non-trivial change, run as standalone Bash calls (do NOT chain with `&&`, do NOT prefix with `cd`):

1. `pnpm format --write <changed files>`
2. `pnpm lint --fix <changed files>`
3. `pnpm vue-tsc --noEmit`
4. `pnpm test`
5. `pnpm knip`

All five must pass. If `vue-tsc` runs out of memory, retry with `NODE_OPTIONS="--max-old-space-size=8192" npx vue-tsc --noEmit`.

Pre-commit hook (`simple-git-hooks` + `lint-staged`) runs format + lint on staged files automatically.

## Common tasks

| Task                                             | Where to start                                                                                                                                                                                    |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Add a new persona                                | `src/content/personas.ts` (registry), then create `src/content/<id>/` with `meta.ts` + `day-*.md` files                                                                                           |
| Add a new day                                    | Drop a new `day-NN.md` into the persona folder; update `meta.ts` `sections` if the new day belongs in a section                                                                                   |
| Add a new content block type (e.g. `::: figure`) | Register the directive in `src/lib/markdown.ts`; create the corresponding component in `src/components/program/` (or pick the right domain folder); document it in `docs/04-content-authoring.md` |
| Change accent colours                            | `src/content/personas.ts` `accent` field                                                                                                                                                          |
| Add a new route                                  | `src/router.ts` + a view in `src/views/`; add a name constant to `src/constants.ts`                                                                                                               |

## What NOT to do

- Don't add SSR/SSG. The decision was made: Vue + Vite SPA is the shape.
- Don't add a CSS-in-JS solution. Tailwind + CSS variables is enough.
- Don't ship analytics in v1.
- Don't add a credit / "inspired by" link. Decision was made: content will diverge enough that the link isn't material.
- Don't add a backend, accounts, or sign-in. localStorage is enough for v1.
- Don't deploy to Vercel until v1 is signed off as running cleanly on localhost.
- Don't generate placeholder content for the launch personas. Promote the approved seed markdown from `example-tips/new-tips-wip/{developer,product-manager,qa}/` into `src/content/<persona>/` during the content phase.
- Don't introduce ESLint or Biome. We chose oxlint + Prettier; stay consistent.

## When you're stuck or unsure

- The decisions are in [`docs/00-decisions.md`](docs/00-decisions.md). If something contradicts them, the decisions doc wins.
- If a decision is genuinely ambiguous, raise it instead of silently picking. Add a question to a new "open follow-ups" section in `docs/00-decisions.md` and surface it to Steve.
- The original week files in `example-tips/` are for **structure inspiration only** — never copy prose verbatim.
- The files in `example-tips/new-tips-wip/` are approved seed content for implementation. Preserve their filenames, frontmatter, and markdown directives when promoting them into `src/content/<persona>/`.
