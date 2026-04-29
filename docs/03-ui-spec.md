# 03 — UI spec

## Style direction

- **Clean, minimal, lots of whitespace.** Generous line-height. Single accent per persona. No gradients. No drop shadows except a subtle one on cards.
- **Typography**: Inter for UI, a system mono stack for code/prompt blocks. Type scale is tight — body, small, label, h1-h3 only.
- **Colour**: neutral surfaces (light/dark), one accent per persona. Block backgrounds (prompt, followup, takeaway) are tinted but muted; in dark mode they get the same tint at lower saturation.
- **Reference**: the screenshots in `/screenshots/` show how the live couchto5k.ai treats prompt panels (warm orange), takeaway boxes (yellow), tab labels, and copy buttons. Match the *feeling* (warm, friendly, clear), not the exact palette — we adapt to a neutral base with persona accents.

## Header

Sticky, full width.

| Side | Content |
|---|---|
| Left | App name **The Daily 10** + tagline "Ten minutes a day to build a real AI practice." (tagline hidden on small screens) |
| Right | Persona switcher (compact dropdown), theme toggle (light/dark/system) |

The tagline is the only hero copy — there's no separate marketing block on the program view.

## HomeView (`/`)

Hero with name + tagline + a one-paragraph "what this is", followed by **persona cards**:

- Two large cards side by side (stack on mobile), each with persona label, persona tagline, accent dot, and "Start the program →".
- Clicking a card routes to `/:persona`.
- A small line below the cards: "Your progress is stored only in this browser."

## ProgramView (`/:persona` and `/:persona/week/:weekNum`)

Top to bottom:

### 1. Persona context strip
- Persona label + accent dot
- Progress bar: `12 / N days complete` where N is the total days the persona declares (Day 0 + however many real days follow)
- Optional small "reset progress" affordance behind a settings icon

### 2. Week pills (horizontal bar)
- Items as declared by `meta.ts` `sections` array: e.g. `Setup · Week 1 · Week 2 · Week 3 · Week 4 · Week 5`
- Active pill uses persona accent; others are neutral
- Clicking a pill updates the route to `/:persona/week/:n` and replaces the day list below
- On mobile (<= 640px): horizontally scrollable strip with snap, no scrollbar visible

### 3. Day list (accordion)
For the active week, render each day as a collapsable card.

**Header (always visible):**
- Day number badge — "Day 3"
- Day title
- Focus tag — small pill, e.g. "Prompting", "Context", "Tools"
- Estimated minutes — "~5 min" (small, muted)
- Completion checkmark on the right if marked complete

**Body (when open):**
- Rendered markdown content (intro, numbered steps, prompt blocks, follow-ups, tab dividers, notes, key takeaway, bonus)
- Ends with a **"Mark Day X complete"** button using persona accent
- After marking complete, the card stays open with the button toggled to "Mark incomplete" — the user can collapse manually or click another day

**Behaviour:**
- **Single-open accordion** — only one day expanded at a time. Opening a new day collapses any previously-open day.
- **First-day-of-week opens by default** — when the week pill changes, the first day in the new week is the one that opens.
- **Hash deep-link** — direct-loading `/:persona/week/2#day-10` opens that week with Day 10 expanded (overriding the first-day-of-week default).
- **Clicking the open day's header** collapses it, leaving all days closed.

### 4. Footer
- Repo link
- Privacy line: "Your progress is stored only in this browser."
- No inspiration credit (per [`00-decisions.md`](00-decisions.md))

## Block components inside a day

These are rendered from `:::` markdown directives. See [`04-content-authoring.md`](04-content-authoring.md) for the authoring grammar.

| Component | Visual treatment |
|---|---|
| **PromptBlock** | Tinted panel with a small uppercase label header (e.g. "Paste this prompt and hit Enter"), monospace body, copy button top-right. Rounded corners, subtle border. |
| **FollowupBlock** | Same shape as PromptBlock but a different accent / slightly lighter tint, so the eye registers it as a follow-up rather than a fresh prompt. |
| **TakeawayBlock** | Yellow-tinted callout (or a warm equivalent in dark mode), bold "Key Takeaway" header, body is one short paragraph. Sits at the bottom of a day, before the Mark-complete button. |
| **TabHeading** | Inline divider with a left-aligned label (e.g. "Tab 1") and a horizontal rule. Used to mark side-by-side comparison sections. Not a real interactive tab — just a visual divider. |
| **NoteBlock** | Less prominent than a takeaway. Italics + left border, used for branching/troubleshooting asides. |
| **BonusBlock** | "Take this further" header, neutral panel. Distinct from a note — implies optional extra action. |
| **PromptPlaceholder** | Inline span with orange highlight, e.g. `[your job title]`. Sits inline within prompt body text. |

All blocks honour light/dark mode via CSS vars.

## Mobile (<= 640px)

- Header: tagline collapses, persona switcher becomes an icon-button with menu, theme toggle stays visible.
- Week pills: horizontally scrollable, snap-aligned. Pill labels shorten if needed (e.g. "W1" instead of "Week 1") — TBD via [`07-interview-agenda.md`](07-interview-agenda.md).
- Accordion cards: full width, reduced horizontal padding, tighter vertical rhythm.

## Accessibility

- Accordion headers are `<button>` elements with `aria-expanded`, `aria-controls`, and a region landmark for the body.
- Tab/Shift-Tab cycles through accordion headers; Enter/Space toggles open state.
- Focus rings visible at all times (no `outline: none` without replacement).
- Colour contrast: minimum WCAG AA on body text in both themes; AAA where it's cheap to hit.
- Theme toggle is keyboard-operable; persona switcher is a real `<select>` or a fully-keyboarded combobox.

## Empty / edge states

| State | Treatment |
|---|---|
| Persona slug invalid | Redirect to `/` |
| Week with no days (defensive) | "No days here yet" placeholder |
| Day with TODO body (placeholder content) | Card opens normally but body shows a "Coming soon — content in progress" panel; title and metadata still render so the user sees the arc |
| All days in week complete | Subtle banner: "Week complete. Onward." with a link to the next week |
| All days in program complete | Subtle banner on ProgramView: "You've finished. Now go and use it." (final copy TBD) |

## What's intentionally not in v1

- Annotated screenshots inside steps (skipped per Steve's direction; on the roadmap)
- Per-persona UI tweaks beyond accent colour
- Animations beyond a soft accordion height transition and a fade on tab/week change
- A "settings" page — only a small reset-progress affordance
