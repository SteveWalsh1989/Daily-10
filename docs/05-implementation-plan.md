# 05 — Implementation plan

This is the build order. Each step is a coherent commit. All decisions are settled in [`00-decisions.md`](00-decisions.md).

**v1 boundary**: v1 ships when the app runs cleanly on localhost. Deployment to Vercel is a separate post-v1 step.

**Philosophy**: infrastructure first, content last. Steps 1–9 build the plumbing. Step 10 sketches placeholder days so the UI is exercised end-to-end. Real content authoring happens after v1, day by day.

## Build order

### Phase A — Scaffolding & toolchain (must come first)

1. **Scaffold** — `pnpm create vite` at repo root (Vue + TS). Layout: `src/`, `docs/`, `example-tips/`, `screenshots/` siblings. Configure `@/` path alias.
2. **TypeScript strictness** — `tsconfig.json` with `strict: true`, `noUncheckedIndexedAccess: true`, `noImplicitOverride: true`. Project references for app vs Vitest if needed.
3. **Tailwind v4** — install and wire up via Vite plugin. CSS variables in `src/style.css` for theme tokens; Tailwind `@theme` maps utilities to vars.
4. **Lint + format toolchain** — install `oxlint`, `prettier`, `prettier-plugin-tailwindcss`. Add `simple-git-hooks` + `lint-staged` for pre-commit. Configure scripts (`pnpm lint`, `pnpm format`).
5. **Vitest** — install + minimal config. One placeholder test confirms the runner works.
6. **CLAUDE.md at repo root** — short project orientation: name, tagline, doc map, post-build commands, common tasks. Updated as the project grows.

### Phase B — App shell & theming

7. **Theming foundation** — `theme.ts` store with `'light' | 'dark' | 'system'` and a `prefers-color-scheme` listener; `class="dark"` strategy on `<html>`; theme bootstrapped before app mount in `main.ts` to avoid FOUC. `ThemeToggle.vue` component. Verify both modes look clean against a placeholder page.
8. **Header shell** — `AppHeader.vue` with name + tagline + persona switcher placeholder + theme toggle. `AppFooter.vue` with repo link + privacy line.

### Phase C — Routing & persona model

9. **Persona registry + routing** — `personas.ts` typed registry; `constants.ts` with route names + storage keys; `router.ts` with persona/week guards and a `useDefaultWeek` composable for resolving the landing week. `PersonaSwitcher.vue`.

### Phase D — Content pipeline

10. **Markdown pipeline** — `src/lib/markdown.ts`: configured `markdown-it` instance, six `markdown-it-container` directives (`prompt`, `followup`, `takeaway`, `tab`, `note`, `bonus`), inline placeholder rule for `[...]` inside prompt-like blocks. Vue components: `PromptBlock.vue`, `FollowupBlock.vue`, `TakeawayBlock.vue`, `TabHeading.vue`, `NoteBlock.vue`, `BonusBlock.vue`, `PromptPlaceholder.vue`, `CopyButton.vue`. Vitest unit tests for the parser + placeholder rule. Validate end-to-end against one hand-written sample day.
11. **Content loader** — `src/lib/content.ts` with `loadDay()` and `listDays()`, frontmatter parser (small inline TS implementation, no `gray-matter`), `meta.ts` shape for each persona including `sections` array. Vitest tests for the frontmatter parser.

### Phase E — Program view & progress

12. **ProgramView + accordion** — `WeekPills.vue` (horizontal pill nav, mobile horizontally scrollable, snap), `DayAccordion.vue` (single-open behaviour via `useAccordion` composable, first-day-of-week opens by default, `#day-N` hash deep-link, built on `reka-ui` primitives for a11y), `DayContent.vue` (renders markdown HTML with directive components mounted).
13. **Progress store + UI** — `progress.ts` Pinia store using `@vueuse/core`'s `useStorage` for reactive localStorage persistence; `ProgressBar.vue`; `CompleteButton.vue` mounted at the bottom of each open day; completion checkmarks on accordion headers; "stay open, button toggles" behaviour after marking complete; "next uncompleted week" resolver for default-week routing. Vitest tests for getters/actions.

### Phase F — Skeleton content (placeholder)

14. **Skeleton days for both personas** — generate `day-00.md` … `day-30.md` for each of `developer/` and `product-manager/` with frontmatter only (`day`, `title: "Day N — TBD"`, `estimatedMinutes: 10`, `focus: "TBD"`) and a `Coming soon — content in progress` body. `meta.ts` declares the section grouping. This exists so the UI runs end-to-end against realistic shape.

### Phase G — Polish

15. **HomeView** — persona picker cards with accent dots, "Start the program →" CTA, hero copy with name/tagline, the "Your progress is stored only in this browser" line.
16. **Mobile pass** — week pills horizontal scroll, accordion full-width, header tagline collapse, no horizontal page scroll at 375px.
17. **A11y pass** — focus rings, accordion headers as `<button>` with `aria-expanded`/`aria-controls`, keyboard support (Tab, Enter, Space), colour contrast AA in both themes.

### v1 done

**v1 ships here.** App runs on `pnpm dev`, all 16 verification checks below pass on localhost. No Vercel deploy yet.

### Phase H — Post-v1 (separate session)

- **Real content authoring** — write the actual prose for each day, persona by persona. One day at a time. Use `example-tips/` as loose reference, not a script.
- **Vercel deployment** — `vercel.json`, GitHub repo, connect to Vercel, custom domain optional.
12. **Polish** — `HomeView.vue` (persona picker), `AppFooter.vue`, mobile pass (week pills horizontal scroll, accordion full-width, header tagline collapse), light + dark visual review, focus rings, keyboard accordion support (Enter/Space toggle, Tab cycles headers).
13. **Deploy config** — `vercel.json` SPA rewrite, project `README.md` (this docs set is project-level docs; the Vue-app `README.md` lives inside `the-daily-10/` with Setup / Authoring / Adding a persona / Deploy sections).

## Verification checklist

End-to-end checks before declaring v1 done.

1. `pnpm dev` → `/` loads with header, tagline, both persona cards visible.
2. Click "Product Manager" → `/product-manager` lands on Setup or Week 1 (whichever matches progress); progress bar at 0/31.
3. Week pills visible at top: `Setup · Week 1 · Week 2 · …`. Active pill uses persona accent.
4. First day in active week is open by default; others collapsed. Headers show day number, title, focus tag, est. minutes.
5. Click another day's header → it opens, the previously-open one closes (single-open behaviour).
6. Inside an open day, prompt blocks render with copy buttons, follow-up blocks distinct, tab dividers visible, key takeaway styled, inline `[your job title]` placeholders highlighted.
7. Click copy on a prompt block → text in clipboard.
8. Click "Mark Day X complete" inside the open day → checkmark appears on its header, progress bar increments, state persists across refresh.
9. Click a different week pill → URL updates to `/product-manager/week/2`, day list swaps, first day opens.
10. Direct-load `/product-manager/week/2#day-10` → that week is active and Day 10 is open.
11. Switch persona → `/developer` shows independent progress (still 0/31), independent accent colour.
12. Toggle dark mode → all surfaces, text, prompt/followup/takeaway blocks read cleanly. Refresh → theme persists. Set to "system" and toggle OS theme → app follows.
13. Mobile viewport (375px) → header collapses tagline, week pills horizontally scroll, accordion full-width, no horizontal page scroll.
14. Keyboard: Tab cycles into accordion headers, Enter/Space toggles, focus rings visible.
15. `pnpm build` succeeds. `pnpm vue-tsc --noEmit` clean. `pnpm lint` clean. `pnpm test` passes.
16. **v1 stops here.** Deploy verification (Vercel) lives in Phase H.

## Post-build commands ("done means commit-ready")

Run before declaring any non-trivial change complete:

1. `pnpm format --write <changed files>` (Prettier)
2. `pnpm lint --fix <changed files>` (oxlint)
3. `pnpm vue-tsc --noEmit` (full project type check)
4. `pnpm test` (Vitest, runs once not in watch)
5. `pnpm knip` (unused exports/types/deps)

All five must pass. If a step fails, fix and re-run from that step forward. If `vue-tsc` runs out of memory, retry with `NODE_OPTIONS="--max-old-space-size=8192" npx vue-tsc --noEmit`.

Run each command as a standalone Bash call — do not chain with `&&`, do not prefix with `cd`, do not wrap in shell `-c`.

Pre-commit hook (`simple-git-hooks` + `lint-staged`) runs format + lint on staged files automatically; the manual workflow above is for proactive verification before declaring work done.

## What to skip if running out of time

v1 already deliberately ships with placeholder content (Phase F). If even that's too much, drop in this order:

1. **A11y polish** (step 17) → keep keyboard support, drop visible focus styling refinement to a follow-up commit
2. **HomeView polish** (step 15) → ship a minimal landing page

What **cannot** be skipped: TS strictness, theming, accordion behaviour, content pipeline, progress store. These define the product. The skeleton content (step 14) cannot be skipped either — without it the UI has nothing to render.
