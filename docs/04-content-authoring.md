# 04 — Content authoring

This is the guide for writing or updating a day. If you can edit a markdown file, you can author content — no code changes needed.

## File layout

```
src/content/<persona>/
├── meta.ts           # title, intro, sections (week groupings)
├── day-00.md         # Setup / prerequisite
├── day-01.md
├── day-02.md
…
└── day-NN.md         # last day the persona declares (typically 30, but unbounded)
```

`<persona>` is the persona id (`developer`, `product-manager`).

## Frontmatter

Every day file starts with YAML-style frontmatter:

```markdown
---
day: 1
title: "Align on what good looks like"
estimatedMinutes: 5
focus: "Prompting"
---
```

| Field | Type | Notes |
|---|---|---|
| `day` | number | 0+. `0` is the optional Setup prerequisite. No upper bound — persona programs can be longer than 30 days if `meta.ts` declares it. |
| `title` | string | One short line. Avoid trailing punctuation. |
| `estimatedMinutes` | number | Realistic — most days are 5–10. |
| `focus` | string | Short tag shown on the card header (e.g. "Prompting", "Context", "Research", "Tools"). Keep the vocabulary tight; new tags add visual noise. |

## Body grammar

Standard CommonMark markdown — paragraphs, numbered lists, emphasis, links — plus six container directives and one inline rule.

### Container directives

A container is a fenced block delimited by `:::` lines. The opening line is `::: <kind> [optional label]`; the closing line is just `:::`.

| Directive | Renders as | Used for |
|---|---|---|
| `::: prompt [label]` | `PromptBlock.vue` | Copyable prompt with the label as the panel header (e.g. "Paste this prompt and hit Enter"). Body is monospace. |
| `::: followup [label]` | `FollowupBlock.vue` | Follow-up prompt — visually distinct from a fresh prompt. Same shape, different accent. |
| `::: takeaway` | `TakeawayBlock.vue` | "Key Takeaway" callout at the end of a day. Label is fixed; no custom label needed. |
| `::: tab [label]` | `TabHeading.vue` | Inline divider for side-by-side comparison sections. Label is shown alongside a horizontal rule. Examples: `::: tab Tab 1`, `::: tab Tab 2`. |
| `::: note [label]` | `NoteBlock.vue` | Branching or troubleshooting aside (e.g. "Don't see your calendar?"). |
| `::: bonus [label]` | `BonusBlock.vue` | Optional "Take this further" aside — extra tip not required to complete the day. |

### Inline placeholder rule

Inside the body of a `prompt` or `followup` block, single-bracket lowercase tokens like `[your job title]`, `[where you work]`, `[your calendar or 3 lines]` are treated as user-fillable placeholders and rendered with an orange-highlighted `PromptPlaceholder.vue` span. Outside of prompt-like containers, brackets behave like normal markdown.

This means: don't use square brackets inside prompts for anything other than user-fillable spots, or they'll be highlighted unexpectedly.

## Day template

Use this as the starting point for a new day:

```markdown
---
day: <N>
title: "<one-line title>"
estimatedMinutes: <number>
focus: "<short tag>"
---

<Intro paragraph: 1–3 short paragraphs explaining why today's exercise matters and what the user will do.>

1. <First step.>
2. <Second step.>

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
<Prompt body. Use [your job title] / [where you work] / etc. for placeholders.>
:::

3. <Next step.>

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
<Tab 2 prompt body.>
:::

::: followup Follow up with this
<Follow-up prompt body.>
:::

4. <Closing step.>

You're done for the day. Tomorrow: <next topic>.

::: takeaway
<One-sentence summary of what the user just learned.>
:::

::: bonus Take this further
<Optional extra tip. Remove this block if not needed.>
:::
```

## Worked example

Below is what Day 1 (PM track) looks like in our format. Compare to the reference in [`../example-tips/week-1.md`](../example-tips/week-1.md) to see how loose source content translates to typed directives. Note that the prose below is paraphrased — we use the reference for structure and arc, not as text to copy verbatim.

````markdown
---
day: 1
title: "Align on what good looks like"
estimatedMinutes: 5
focus: "Prompting"
---

This week is about getting better work out of AI than you would without it. Today's technique: align on what "good" looks like before any work starts. Ask AI to define what world-class looks like, then ask it to produce the work.

1. Open claude.ai in two different browser tabs.
2. In each tab, choose the model selector and select Claude Opus.

::: tab Tab 1

::: prompt Paste this prompt and hit Enter
I'm a [your job title] at [where you work] and I send a weekly status update to my CEO every Friday. Write me a hypothetical example of this status update. Do not create an artifact.
:::

3. Don't read the output yet; switch to Tab 2.

::: tab Tab 2

::: prompt Paste this prompt and hit Enter
I'm a [your job title] at [where you work] and I send a weekly status update to my CEO every Friday. Before you write anything — what does a CEO actually need from a weekly update?
:::

::: followup Follow up with this
Now write a hypothetical status update based on what we just discussed. Do not create an artifact.
:::

4. Switch back to Tab 1. Read both status updates side by side.

You're done for the day. Tomorrow: the power of context.

::: takeaway
Asking the AI to set success criteria before it works can improve the quality of the output.
:::
````

## meta.ts

Each persona's `meta.ts` defines week groupings (which become the week pills) and any persona-level metadata.

```ts
import type { Section } from '@/types'

export const personaMeta = {
  intro: "From chatting with AI to running parts of your job with it.",
  sections: [
    { id: 'setup',  title: 'Setup',  days: [0] },
    { id: 'week-1', title: 'Week 1', days: [1, 2, 3, 4, 5, 6, 7] },
    { id: 'week-2', title: 'Week 2', days: [8, 9, 10, 11, 12, 13, 14] },
    { id: 'week-3', title: 'Week 3', days: [15, 16, 17, 18, 19, 20, 21] },
    { id: 'week-4', title: 'Week 4', days: [22, 23, 24, 25, 26, 27, 28] },
    { id: 'week-5', title: 'Week 5', days: [29, 30] },
  ] satisfies Section[],
}
```

The exact week boundaries are open — the reference material naturally groups into 4 weeks of ~7 days each (with day 0 in Setup), but a persona track can use whatever grouping makes sense. The `sections` array is the single source of truth; `WeekPills` and `ProgramView` render whatever it declares, so adjusting boundaries later is a content change, not a code change.

## Authoring workflow

1. Decide which persona and which day. Open the corresponding `.md` file.
2. If it's a new day, copy the template above into a new `day-NN.md` (zero-padded).
3. Fill in frontmatter first.
4. Write the intro, steps, blocks, takeaway.
5. Run `pnpm dev`, navigate to the persona, expand the day in the accordion, and visually proof.
6. Check both light and dark mode.
7. Commit with a message like `content(pm): write day 5 — teach to your standards`.

## Common pitfalls

- **Blank line after a directive opener** — `markdown-it-container` wants the body to start on the next line; mid-line content after the opener (`::: prompt Some prompt body here`) won't parse.
- **Closing fence must be alone on its line** — just `:::`, no trailing characters.
- **Nested directives** — supported but messy; if you find yourself nesting prompts inside notes, restructure the content instead.
- **Brackets in non-prompt prose** — fine, but inside `prompt`/`followup` blocks they'll always render as placeholder spans. If you need a literal `[`, escape it as `\[`.
- **Tab dividers don't pair** — `::: tab Tab 1` and `::: tab Tab 2` are independent dividers, not a real tab UI. Don't try to wrap content "inside" a tab.

## Adding a new persona

1. Add an entry to `src/content/personas.ts` with a unique `id`, label, tagline, and accent colour.
2. Create `src/content/<id>/` with `meta.ts` and at least `day-00.md`.
3. Author days. The day registry, accordion, and week pills will pick the new persona up automatically.

No router changes, no store changes, no component changes.
