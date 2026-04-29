# 01 — Concept

## Vision

A free, ~10-minute-a-day, 30-day program that takes someone from "I chat with AI sometimes" to "AI is a real, daily part of how I do my job." The structure follows the same behaviour-change principles that make a daily-habit program work — small wins → confidence → momentum.

The angle: **content is role-tailored**. Generic AI tutorials get abstract fast. By writing the daily examples for a specific role, the lesson lands harder and feels relevant from minute one.

## Personas (v1)

Two roles to launch with:

### Software Developer
Going from chatting with AI in a browser to actually shipping with Claude Code. Examples are pulled from a developer's daily reality:
- code review and refactors
- debugging
- test generation
- triaging open PRs
- writing engineering updates / standups
- working in a real repo, not a toy example

### Product Manager
Using AI for the parts of PM work that benefit most from a thoughtful collaborator:
- research and competitive scans
- spec writing and review
- customer interview synthesis
- prioritisation
- lightweight prototyping
- executive comms (the source content leans heavily here)

### Adding more personas later
The persona model is intentionally simple in v1: a persona is a folder of markdown files plus a registry entry (`id`, `label`, `tagline`, `accent` colour). Adding Designer, Data Analyst, Founder, etc. later is a content task, not a code task. See [`02-architecture.md`](02-architecture.md#personas) for the registry shape.

## Reference

We have reference material in [`../example-tips/`](../example-tips/) that informs:

- **The arc**: a 30-day progression from prompting fundamentals → context → research → catching mistakes → teaching standards → tools → automation → people profiles → skill-building → demo.
- **Per-day structure**: intro paragraph, numbered steps, copyable prompt blocks, follow-ups, key takeaway, optional bonus.
- **Visual treatment** (via `/screenshots/`): warm tinted prompt panels, yellow takeaway boxes, "Tab 1 / Tab 2" dividers for side-by-side exercises, copy buttons.

Important: this is **reference, not source**. The shipping content will be substantially rewritten — different phrasing, role-specific examples, and freedom to reorder, merge, or add days where it makes the persona content land harder. The end product won't reflect the reference material directly. No "inspired by" credit is planned (see [`00-decisions.md`](00-decisions.md)).

## Reference materials we have

- [`../example-tips/`](../example-tips/) — reference content for **Days 0–30** across four files: `week-1.md` (Day 0 + Days 1–7), `week-2.md` (Days 8–14), `week-3.md` (Days 15–21), `week-4.md` (Days 22–30)
- [`../screenshots/`](../screenshots/) — eight screenshots showing the visual treatment of typical days

The complete 30-day arc is captured as reference. Our shipping content will be substantially rewritten per persona — different prose, role-specific examples, with freedom to reorder, merge, or add days. The reference is a starting point for arc and per-day structure, not a script to follow.

### Day count

We launch both personas with **30 days** (Day 0 + Days 1–30 = 31 cards). The architecture isn't capped — `meta.ts` per persona declares its own `sections` array and the UI renders whatever it finds, so a persona can be extended later (e.g. an "Advanced workflows" section) without code changes.

### Build philosophy

**Infrastructure first, content last.** v1 ships when the app runs cleanly on localhost with all the plumbing in place — theming, accordion, content pipeline, progress tracking, persona switching. The day-by-day content polish happens after, one day at a time, against the working app. This avoids spending early effort writing prose we'll have to retrofit when the schema settles.

### What the source confirms

**Day 0 is a prerequisite** ("Get a paid Claude account") — the program is really day 0 → day N, with Day 0 sitting in a "Setup" section above Week 1 in the program view.

**Per-day structure is consistent** across all 31 reference days:

1. **Intro paragraph** (1–3 short paragraphs) — sets up the why and what
2. **Numbered steps** — primary content, with embedded blocks:
   - Copyable **prompt block** ("Paste this prompt and hit Enter" / "Copy this")
   - **Follow-up block** ("Follow up with this")
   - **Tab dividers** ("Tab 1" / "Tab 2") for side-by-side comparison exercises (used heavily in early days)
   - **Note / branching** asides for troubleshooting (e.g. "Don't see your calendar?")
3. **Closer** — "You're done for the day. Tomorrow: [next topic]."
4. **Key Takeaway** — highlighted summary at the bottom
5. **(optional) Bonus / "Take this further"** — extra tip or aside

**Inline elements**: user-fillable placeholders inside prompts (`[your job title]`, `[where you work]`, `[your calendar or 3 lines]`) — rendered as orange-highlighted spans.

See [`04-content-authoring.md`](04-content-authoring.md) for the full block grammar.

## Goals

- **Easy to share** — no signup, no install, just a URL.
- **Fast to deploy** — Vercel + GitHub auto-deploy.
- **Easy to author** — a new day is a single markdown file, a new persona is a folder.
- **Clean, minimal UI** — light + dark mode, lots of whitespace, single accent per persona, no AI-aesthetic gradients.
- **Local progress tracking** — localStorage is enough for v1; cross-device sync is post-v1.

## Non-goals (v1)

- Accounts, sign-in, or backend
- Email reminders or streak notifications
- Annotated screenshots inside steps (the live site does this; we're skipping for v1 to keep authoring fast)
- Analytics
- Per-persona UI customisation beyond an accent colour

See [`06-roadmap.md`](06-roadmap.md) for the full out-of-scope list and the prioritised post-v1 backlog.
