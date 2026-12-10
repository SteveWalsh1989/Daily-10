# The Daily 10

> Ten minutes a day to do better work with Claude.

A free, role-based practice program for Claude.ai and Claude Code. Each lesson gives you a small task, a prompt you can adapt, and something concrete to check. The site stores progress and saved prompts in your browser.

[Open Daily 10](https://daily-10.vercel.app/) · [Start the Software Developer track](https://daily-10.vercel.app/developer)

| Track              | What you practise                                                                   |
| ------------------ | ----------------------------------------------------------------------------------- |
| Software Developer | Scope a change, review permissions, debug with evidence, and prepare a verified PR. |
| Product Manager    | Build research, decision, and stakeholder update workflows.                         |
| Product Designer   | Ground critique in context and improve research, prototypes, and handoffs.          |
| QA                 | Reproduce issues, plan risk-based coverage, and collect useful test evidence.       |

## Try the Developer workflow

Use the [practice task list](examples/developer-task-list/README.md) or an approved repo of your own. The first week includes a small code change you can verify locally. In Week 3, you reproduce a bug where archived tasks inflate the active total, write a failing test, and run the same check after a one-line fix.

| Try a lesson                                                                            | What to look for                                                                                                                           |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [Set up the workspace](src/content/developer/set-up-your-claude-coding-workspace.md)    | Recognise the practice files and run the two starter tests.                                                                                |
| [Define acceptance checks](src/content/developer/define-good-before-asking-for-code.md) | Use [Matt Pocock’s grill-me](https://github.com/mattpocock/skills) to turn an archive request into an observable change in the task count. |
| [Cut response noise](src/content/developer/give-the-smallest-useful-context.md)         | Compare answers to the same bug report with [ayghri’s i-have-adhd](https://github.com/ayghri/i-have-adhd).                                 |
| [Install Claude Code](src/content/developer/install-claude-code.md)                     | Walk through first launch and the account picker, then locate the counting rule.                                                           |
| [Review a permission](src/content/developer/set-permissions-and-boundaries.md)          | Inspect a proposed file write, decline it, and verify the outcome.                                                                         |
| [Create a project skill](src/content/developer/use-your-first-developer-skill.md)       | Write a review skill and find it in the project's slash-command menu.                                                                      |

**Day 9 · Decide whether a file write should run**

<img width="687" alt="Claude Code shows the proposed contents of practice-note.txt with No selected." src="public/screenshots/developer/first-write-approval.png" />

The walkthrough uses Claude Code in Manual mode with a local test provider. Declining the proposed write leaves the practice folder unchanged.

**Day 18 · Write the failing test first**

<img width="720" alt="The archived-task regression test fails. The actual count is two, the expected count is one, and the two starter tests pass." src="public/screenshots/developer/archived-task-failing-test.png" />

**Day 19 · Make the narrow fix**

<img width="720" alt="After counting only open tasks, the archived-task regression test and both starter tests pass." src="public/screenshots/developer/archived-task-passing-test.png" />

The Day 18 and 19 images show excerpts from the practice test runs. Run `node --test task-count.test.mjs` in the practice folder on Node.js 22.18 or later to try the same check.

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
│   ├── program/             # Week/area nav, day accordion, progress, complete button
│   └── ui/                  # Reusable primitives (UiTooltip)
├── composables/             # useAccordion, useDefaultWeek, useDefaultArea
├── content/                 # Persona registry, source maps, per-persona markdown
├── lib/                     # markdown.ts, content.ts (parser + day-source loader)
├── stores/                  # Pinia stores (progress, theme, view mode, placeholders)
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
