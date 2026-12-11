# Roomline design practice

Roomline is a fictional studio-booking product. The example uses synthetic bookings. The prototype runs locally in a browser with no server, sign-in or network requests.

1. Extract the practice download and open `index.html`.
2. In **Baseline**, choose **13:00–14:00** and click **Save new time**. The chosen time was taken while you were editing. The original 10:00 booking survives, but the flow gives you no in-place recovery.
3. Switch to **Recovery variant** and repeat. Choose **15:00–16:00** and save. To check the cancellation branch, start over, trigger the conflict again and choose **Cancel**.
4. Find the brief and numbered evidence in `evidence/`. The course downloads include browser captures in `screens/` and the Claude Code skill at `.claude/skills/design-review/SKILL.md`. In the source repository, the skill draft lives at `skill/SKILL.md`.
5. With Claude Code available, enter the extracted project folder, start `claude`, and type `/design-review evidence/R-03-interaction-log.md`. For a browser-only pass, copy the skill's body below the frontmatter into a fresh Claude chat, and attach `evidence/brief.md` and your chosen evidence.

Roomline's reset control recreates the initial fixture. Use the actual clicked or keyboard-driven workflow for interaction findings. The supplied captures and notes have their own evidence IDs.
