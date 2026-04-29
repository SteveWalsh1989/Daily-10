# 06 — Roadmap

## Out of scope (v1)

- **Backend / accounts / cross-device sync** — `localStorage` is fine for the MVP. URL is enough for sharing.
- **Email reminders / streak notifications** — deliberate friction reduction; users come back to the site directly.
- **Additional personas beyond Developer + PM** — structure supports adding more (drop a folder under `src/content/`), but v1 ships with two.
- **Filling all day files** for both personas — final scope decided after the interview agenda. Likely shipping at least PM days 0–30; Dev scope (full 30 vs partial) depends on time. Personas can extend past day 30 later without code changes.
- **Annotated screenshots inside steps** — the live couchto5k.ai site embeds annotated screenshots within numbered steps; v1 uses written instructions only.
- **Analytics** — none in v1 to keep things simple and avoid a privacy-policy requirement.
- **Per-persona UI customisation beyond accent colour** — content + accent only.
- **Authoring UI** — content lives in markdown files, edited directly in the repo.

## Out of v1 but not "future" (next session after v1)

These are the work items that move from v1 into the immediate post-v1 session, not the deferred backlog:

- **Real content authoring** — write the actual prose for each day, persona by persona, one day at a time. The skeleton lets us iterate against a working app.
- **Vercel deployment** — `vercel.json` SPA rewrite, push to GitHub, connect to Vercel, custom domain optional.

## Future enhancements (post-v1, prioritised)

### Tier 1 — likely worth doing soon

1. **Annotated screenshots inside steps**
   Match the live couchto5k.ai treatment. Implementation: a `::: figure` directive with caption + alt text + optional lightbox. Estimate: 1–2 days including authoring helpers. Most useful for Day 6+ where setup/install steps are visual.

2. **Polish on the copy button**
   v1 just copies the raw text. Add toast feedback ("Copied!"), a brief pulse animation, and possibly a "Copied X seconds ago" hover label. Estimate: half a day.

3. **More personas** — Designer, Data Analyst, Founder, Engineering Manager, Marketing.
   Each new persona = a content folder + a registry entry. The hard part is authoring 30 days of role-tailored content, not the code.

4. **Extending a persona past day 30** — the architecture supports unbounded length. Worth doing once a track has organic momentum and a clear "what comes after?" answer (e.g. an "Advanced workflows" or "Maintenance mode" section).

### Tier 2 — nice-to-have, post-launch

4. **Cross-device progress sync**
   Supabase or Cloudflare KV-backed progress with optional sign-in (passwordless email magic link). Worth it if users start asking; otherwise localStorage is fine.

5. **Streak tracking + light gamification**
   The progress store already exposes `currentStreak`. Surface it on the program view. Avoid heavy gamification (badges, leaderboards) — out of keeping with the calm tone.

6. **Email / notification reminders**
   Opt-in only. Daily nudge at a user-selected time. Requires a tiny backend or a third-party service. Defer until a clear demand signal.

7. **Content authoring helpers**
   A small CLI (`pnpm new-day developer 15`) or VSCode snippet that scaffolds the frontmatter and a typical day skeleton. Saves a few minutes per day; only pays off if multiple authors are contributing.

8. **Per-persona optional UI tweaks**
   E.g. a "Try this in your repo" block for devs (with a copyable git command), "Discussion prompts" for PMs (questions to take to a 1:1). Implementation: an optional `extras` array per persona registered components. Skipped from v1 per persona-model decision.

9. **Search across all days**
   A small client-side search (Fuse.js) over all days for both personas. Useful once content is filled in.

### Tier 3 — speculative

10. **Analytics**
    Privacy-friendly only — Plausible, Fathom, or Umami. Useful for understanding which days have drop-off; only worth the privacy-policy overhead if there's a concrete decision the data would inform.

11. **A "Today" view**
    A dedicated page that always shows the user's "next uncompleted day" as the primary content, no week selection. Good for daily-bookmark behaviour.

12. **Importable progress** (or shareable progress URL)
    A `/share/:token` URL that encodes progress, so a user can move between machines without an account.

13. **Localisation**
    English-only at launch. If demand exists later, the content is markdown — translatable per file. Architecture is ready but no infrastructure has been added.

14. **A printable "field guide" PDF**
    A single document containing all 30 days of a persona's track. Useful as a handout / reference. Requires a print stylesheet pass.

## Things explicitly *not* on the roadmap

- **A native app.** The web works. Don't add complexity without a reason.
- **A community / forum / comments.** Not the format. Stays calm and focused.
- **AI integration in the app itself** (e.g. "ask Claude a question right here").
  The whole point is the user goes to Claude and learns to use it. Embedding it would short-circuit the learning.
- **Paid tier / monetisation.** Free, like the inspiration.
