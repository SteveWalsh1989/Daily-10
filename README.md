# The Daily 10

> Ten minutes a day to do better work with Claude.

A 135-lesson practice program for Claude.ai and Claude Code. Lessons take about ten minutes and pair an exercise with a prompt you can adapt and a concrete way to check the result.

[Open The Daily 10](https://daily-10.vercel.app/) · [Browse example lessons](#tracks-and-example-lessons) · [Run locally](#run-locally)

## Start Here

On the homepage, **Tip from the tracks** starts with a random lesson from one of the four tracks. Use the arrows to browse, or select **Show tip** to expand the takeaway and original lesson prompt.

![The Daily 10 homepage with the Track open loops tip expanded above the four track cards.](readme-assets/homepage-tip.png)

Choose a track when you're ready to practise. **Day 0** walks you through the Claude account and setup you'll need. You can also jump straight to any lesson that looks useful.

## Tracks and Example Lessons

| Track                                                            | Lessons | Try a lesson                                                                                                                               |
| ---------------------------------------------------------------- | ------: | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [Software Developer](https://daily-10.vercel.app/developer)      |      42 | [Write the failing test first](https://daily-10.vercel.app/developer/week/3#day-18) and catch an archived task inflating the open count.   |
| [Product Manager](https://daily-10.vercel.app/product-manager)   |      31 | [Improve it from real use](https://daily-10.vercel.app/product-manager/week/4#day-24) and trace a PRD revision to a new product decision.  |
| [Product Designer](https://daily-10.vercel.app/product-designer) |      31 | [Build the design workflow](https://daily-10.vercel.app/product-designer/week/4#day-23) and review Roomline with a reusable skill.         |
| [QA](https://daily-10.vercel.app/qa)                             |      31 | [Use Playwright traces as evidence](https://daily-10.vercel.app/qa/week/2#day-11) and find where a saved preference diverges after reload. |

## Inside a Track

- **Find the right lesson.** Follow the weekly path or switch to **Category** in **Settings → Program**. **Find a lesson** searches titles, topics, and tags within the current track.
- **Practise with your own context.** Open a lesson, follow the steps, and use **Copy** to take the prompt into Claude. Select a bracketed placeholder to fill in a detail you use often.
- **Keep your place.** Mark lessons complete to update track progress. The **Tracks** menu remembers the last week or category you visited in each track.

## Save and Reuse Prompts

Select **Save** on a lesson prompt to keep it in **Settings → Prompts**. Filter saved prompts by track, copy one or all visible prompts, and edit reusable placeholder values there. **Settings → Appearance** offers light, dark, and system themes.

![Prompt settings with the track filter and saved examples from Product Manager and Product Designer.](readme-assets/saved-prompts.png)

Progress, saved prompts, placeholder values, and preferences are stored in the browser you use.

<details>
<summary>Software Developer practice walkthrough</summary>

Use the [practice task list](examples/developer-task-list/README.md) or an approved repo of your own. In Week 1, use [Matt Pocock’s grill-me](https://github.com/mattpocock/skills) to define acceptance checks and [ayghri’s i-have-adhd](https://github.com/ayghri/i-have-adhd) to compare responses to a small bug report. The Claude Code lessons cover [installation](src/content/developer/install-claude-code.md), [reviewing a proposed file write](src/content/developer/set-permissions-and-boundaries.md), and [creating a project skill](src/content/developer/use-your-first-developer-skill.md).

In Week 3, reproduce a bug where archived tasks inflate the active count, [write a failing test](src/content/developer/write-the-failing-test-first.md), then [make the narrow fix](src/content/developer/make-the-narrow-fix.md) and rerun the same check. Use `node --test task-count.test.mjs` in the practice folder with Node.js 22.18 or later.

</details>

## Practice projects

Each archive includes a fictional case you can run separately from the course. Unzip it before opening the project. The references give you a way to check a model's answer even when you change models or work offline.

| Project                | Start here                                                                                                                                             | Check your result                                                                                                                       |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| Developer task list    | [Download the starter](public/practice/developer-task-list.zip) and [run its tests](examples/developer-task-list/README.md).                           | Reproduce an inflated open-task count, add a failing assertion, and verify the one-line fix before shipping.                            |
| PM invite-resend PRD   | [Download the evidence pack](public/practice/product-manager-prd.zip) and [run the PRD exercise](examples/product-manager-prd/README.md).              | Compare Sales and Product's positions, generate a cited draft, and show exactly what a later decision changes.                          |
| Roomline design review | [Download the booking prototype](public/practice/designer-studio-booking.zip) and [try the recovery flow](examples/designer-studio-booking/README.md). | Trigger a booking conflict, compare the two designs, then test cancellation and keyboard focus yourself.                                |
| QA quality bot         | [Download the bot](public/practice/qa-quality-bot.zip) and [classify four runs](examples/qa-quality-bot/README.md).                                    | Compare the deterministic verdict with the model's triage. Trace every claim to an attempt, including the first failure in a flaky run. |

### Walkthrough screenshots

<details>
<summary>Developer · Review a proposed file write</summary>

![Claude Code asks before creating a file, with No selected in a session using a local test provider.](public/screenshots/developer/first-write-approval.png)

</details>

<details>
<summary>Product Manager · Trace a PRD revision to a decision</summary>

![A diff between two reference drafts shows which invite-resend requirements changed after the new product decision.](public/screenshots/product-manager/revision-diff.png)

</details>

<details>
<summary>Product Designer · Recover from a booking conflict</summary>

![Roomline keeps the original booking confirmed, shows available alternatives, and moves keyboard focus to 11:00.](public/screenshots/product-designer/recovery-conflict.png)

</details>

<details>
<summary>QA · Investigate a regression in Playwright Trace Viewer</summary>

![The Playwright trace shows a failed checkbox assertion after reloading the saved preferences.](public/screenshots/qa/regression-trace.png)

</details>

## Run Locally

Use Node.js 22 and pnpm 10 to match CI.

```bash
pnpm install
pnpm dev          # Vite at http://localhost:5173/
pnpm format       # Prettier check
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
│   ├── home/               # Expandable lesson tips on the homepage
│   ├── program/             # Week/area nav, day accordion, progress, complete button
│   └── ui/                  # Reusable primitives (UiTooltip)
├── composables/             # useAccordion, useDefaultWeek, useDefaultArea
├── content/                 # Persona registry, source maps, per-persona markdown
├── lib/                     # markdown.ts, content.ts (parser + day-source loader)
├── stores/                  # Pinia stores for progress, preferences, and prompts
└── views/                   # Home, program, and settings views
```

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

Container directives are `prompt`, `followup`, `takeaway`, `note`, and `bonus`.
Use single-line `::: tab` for section dividers and `::: screenshot <id>` for a
registered figure. Inline `[lowercase placeholder]` becomes a user-editable control.

Store lesson images in `public/screenshots/`. Register each asset in
`src/content/screenshots.ts` with its exact pixel dimensions, intended display
width, useful alt text, and a caption. Keep the corresponding step readable as
text. The lesson offers a full-size link for the image.

Claude model labels and API IDs live in `src/content/claude-models.ts`. Lesson
Markdown uses variables such as `{{CLAUDE_MODEL_FAMILY_EXAMPLES}}` and
`{{CLAUDE_OPUS_API_ID}}`. The [model and visual audit](docs/model-and-visual-audit.md)
records which guidance applies to Claude.ai, Claude Code, and the Messages API.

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

`.github/workflows/ci.yml` runs on pushes and on pull requests targeting `main`:

- format / lint / type-check / test / build (Node 22, pnpm 10, cached pnpm store)
- on push to `main` only: a `release` job tags + creates a GitHub Release with auto-generated notes

Branch flow: feature branches → `develop` → `main`. Merging to `main` is the release event — Vercel re-deploys and Actions cuts a tagged release.
