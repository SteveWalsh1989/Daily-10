# 07 — Interview agenda

> **Status: Complete.** All questions in this agenda have been answered in the interview pass on 2026-04-29. The settled decisions live in [`00-decisions.md`](00-decisions.md), which supersedes this file. This doc is kept for historical context — see what was up for grabs and what was chosen.

These were the open questions before code is written. Most had a sensible default we'd fall back to if no strong preference.

Group them so the session is fast: scope → technical → content & UX → brand → policy.

---

## Scope

### Q0a. Program length per persona
The reference material runs Day 0 → Day 30 (31 cards). Our architecture isn't capped. Options:
- **A. 30 days for both personas** — mirror the reference exactly.
- **B. 30 days at launch, room to extend later** — ship 30, leave the door open to add an "Advanced" section per persona.
- **C. Different lengths per persona** — e.g. PM = 30 days, Dev = 21 days (or longer); each persona declares its own arc.

- **Default**: B. Same length at launch (30), unbounded architecture.

### Q0b. Reference fidelity
How closely should our content track `example-tips/`?
- **A. Loose adaptation** — same arc and key takeaways, but each day is rewritten in our voice; structure can drift where it makes the day clearer for the persona.
- **B. Close structural mirror** — same day numbers, same titles, same step count, same key takeaway intent — only the prose and examples are paraphrased.
- **C. Day-for-day clone of structure with PM as faithful as possible, Dev re-imagined freely**.

- **Default**: B for v1 (close structural mirror, paraphrased prose). Easier to write, easier to credit honestly. Loosen later if it makes a day land harder.

---

## Brand & domain

### Q1. Domain name
Will the app live at a custom domain (e.g. `thedaily10.app`, `the-daily-10.com`) or a Vercel subdomain (`the-daily-10.vercel.app`) for v1?

- **Default**: Vercel subdomain to ship; pick a custom domain later.

### Q2. Logo / favicon
Do you want a custom logo/wordmark, or a simple text wordmark + a generic glyph favicon (e.g. a "10")?

- **Default**: text wordmark "The Daily 10", favicon = stylized "10" on persona-neutral background.

### Q3. Typography
Inter is the default UI font in the spec. Anything else preferred — Geist, IBM Plex, JetBrains Mono for code blocks, etc.?

- **Default**: Inter for UI, system mono stack for code/prompt blocks.

### Q4. Persona accent colours
Spec says "blue for Developer, amber for PM" but the exact values aren't picked. Any colour preferences? Brand alignment with anything?

- **Default**: a calm blue (e.g. oklch-based ~teal-blue) for Developer, a warm amber for PM, both meeting WCAG AA against neutral surfaces in light and dark mode.

### Q5. Tone of voice — Developer track
The PM source content has a specific voice (calm, conversational, slightly direct). When re-imagining for Developer:
- Keep the same warm tone, just swap examples?
- Make it terser and more technical (closer to a senior engineer's docs)?
- Somewhere in between?

- **Default**: same warm tone, just swap examples. Drift toward terse only if it makes a specific instruction clearer.

---

## Content & UX

### Q6. Stored profile vs. inline placeholders
The PM source uses `[your job title]`, `[where you work]` placeholders the user fills in fresh on every prompt. Two alternatives:
- **A. Keep placeholders inline as-is** — simple, no UI, but the user re-types every time.
- **B. Add a tiny "Your profile" panel** somewhere (header dropdown, settings) where the user fills in `job title`, `company`, etc. once. We then auto-fill placeholders in displayed prompts and the copy button copies the resolved text.
- **C. Hybrid** — placeholders stay highlighted, but a small "Set your profile" link offers to remember inputs locally.

- **Default**: A (simplest). Revisit if friction is real.

### Q7. Day 0 skip behaviour
Day 0 is "Get a paid Claude account". The source explicitly says: "If your company provides Claude through Claude for Work / Team / Enterprise … skip to Day 1."
- Should the UI offer a "Skip Day 0" affordance that marks it complete in one click for company-plan users?
- Or just let them tap "Mark complete"?

- **Default**: just "Mark complete" — keeps the UI uniform.

### Q8. Mobile pill labels
On narrow screens, week-pill labels may overflow. Options:
- Shorten to "W1, W2, …"
- Keep full labels but allow horizontal scroll
- Truncate with ellipsis

- **Default**: keep full labels with horizontal scroll + snap. Looks more deliberate.

### Q9. "Next" behaviour after marking complete
After clicking "Mark Day X complete":
- Stay on the same open day (current default in the spec)
- Auto-collapse the day
- Auto-collapse and auto-open the next day
- Auto-collapse and (if last day in week) auto-advance to next week's first day

- **Default**: stay open, change button to "Mark incomplete". User opens the next day manually. Less surprise.

### Q10. Footer content
What should the footer contain?
- "Inspired by couchto5k.ai" credit
- Repo link
- A privacy line ("This site stores progress in your browser only.")
- About / contact?

- **Default**: just the inspiration credit + repo link. Add privacy line if Q14 says we collect anything.

---

## Technical

### Q11. Repo location
- New GitHub repo under your personal account?
- Under a Teamwork org?
- Private during build, public at launch?

- **Default**: new public repo under your personal GitHub. Easy for sharing.

### Q12. Vue app subdirectory vs. repo root
Two reasonable layouts:
- **A. App lives at `the-daily-10/` inside this `Claude-tips/` repo**, alongside `docs/`, `week-1.md`, etc. Single repo, mixed-purpose.
- **B. Move everything under one structure** — promote the Vue app to repo root, keep docs in `docs/` and source markdown in `docs/source/`.

- **Default**: B (promote app to root, keep `docs/` alongside). Cleaner repo, simpler deploy config.

### Q13. Package manager
- pnpm (your usual)?
- npm?
- yarn?

- **Default**: pnpm.

### Q14. Analytics?
- None (default, simplest, no privacy policy needed)
- Plausible / Fathom (privacy-friendly, paid)
- Vercel Analytics (free tier, basic)

- **Default**: none in v1.

---

## Policy / credits

### Q15. "Inspired by" credit
We are paralleling the format of couchto5k.ai. Do you want the credit:
- Subtle — small line in footer, "Inspired by couchto5k.ai"?
- Prominent — a one-line banner on the home page acknowledging it?
- Both?

- **Default**: subtle footer line + a sentence on the home page. Honest and respectful, not in your face.

### Q16. Source content licensing
The PM `week-1.md` and `week-2.md` files are content from the live site. Plan A is to use them only as the structural source for our own re-formatted markdown, not republish verbatim. Two specific decisions:
- Do you intend to **paraphrase the prose** for the PM track, or use the source text as-is (modulo our directive syntax)?
- If as-is, are you OK with that from a credit / permissions standpoint, or should we reach out to Hilary Gridley first?

- **Default**: paraphrase materially before publishing publicly. Use the source structure but write the prose in your own voice. Add a clear "Inspired by" credit. Reach out to Hilary as a courtesy if shipping publicly.

### Q17. Privacy / data
- Confirm: nothing leaves the user's browser in v1 (localStorage only, no analytics, no calls home).
- Add a small "Your progress is stored only in this browser" line somewhere (footer, home page)?

- **Default**: add the small line on the home page. Sets expectations clearly.

---

## After the interview — done

The interview is complete. Answers are committed in [`00-decisions.md`](00-decisions.md). Cascading doc updates have been applied to:

- `README.md` — neutral framing, no "fork of couchto5k.ai" language
- `01-concept.md` — reference (not source) framing; build-philosophy note
- `02-architecture.md` — full tech stack table including oxlint/Prettier/Vitest/reka-ui/@vueuse/core; `composables/` and `constants.ts` in the file structure
- `03-ui-spec.md` — footer privacy line; no inspiration credit
- `05-implementation-plan.md` — phases A–H; v1 ends at "running cleanly on localhost"; deploy is post-v1
- `06-roadmap.md` — Vercel deploy and content authoring framed as post-v1, not far-future

Two follow-ups for the post-v1 session and beyond, captured in `00-decisions.md`:

1. Real content authoring per persona, day by day.
2. Vercel deployment.
