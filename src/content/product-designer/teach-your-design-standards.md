Write one design standard that a reviewer can apply in minutes. This will become the core of your **design-review** skill.

1. Compare `screens/S-03-baseline-conflict.png` with `screens/S-04-recovery-conflict.png`.
2. Save this standard in your notes: a failed change names the unavailable choice, states whether the existing booking is safe, and makes the next valid action available.
3. Ask Claude to grade both screens. Supply the screen filenames with the images so it can cite them.

::: screenshot product-designer/recovery-standard

::: prompt Apply the same standard to both screens
Use the supplied standard to score each Roomline screen. For each criterion, give Met, Missing, or Unverified, and cite the text or control that led to that rating. For Unverified, tell me the interaction I should run. End with the highest-impact difference.
:::

**Done when** you can point to one criterion that the baseline fails and a visible change in the variant. Keep any check about successful saving for the interactive exercise.

::: bonus Try the practice skill now
If your approved setup includes Claude Code, open the extracted Roomline folder in it and run `/design-review evidence/R-01-screen-inventory.md`. Day 23 walks through this setup and also works with a browser-only copy of the instructions.
:::

::: takeaway
A design standard is reusable when reviewers can point to evidence for every rating.
:::
