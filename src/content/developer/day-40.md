---
day: 40
title: 'Prepare a clean demo'
estimatedMinutes: 10
focus: 'Delivery'
---

Tomorrow you will wrap the program. Today you will prepare a demo that shows the workflow without exposing private code, secrets, customer names, or internal strategy. A strong demo shows judgment and verification clearly; it does not need private details to feel credible.

Good demos are specific and safe. Do the cleanup now.

1. Choose what you will demo. Good options: PR readiness, bug reproduction, failing-test-first, code review feedback, or the small tool you built.
2. Ask Claude to help choose the clearest path.

::: prompt Paste this prompt and hit Enter
I need to demo my Claude-assisted developer workflow without exposing private information.

Here are the workflows I could show:
[list options]

Recommend the best demo. Consider clarity, safety, technical credibility, and whether the audience can understand it in five minutes.
:::

3. Prepare sanitized inputs.

::: followup Follow up with this
For the demo you recommended, list every piece of information I should sanitize: file names, customer names, secrets, URLs, issue titles, branch names, screenshots, and data values. Then suggest safe replacements.
:::

4. Draft the talk track.

::: followup Follow up with this
Draft a short talk track:

- What problem I was solving
- How Claude helped
- Where I kept human review in the loop
- What verification proved
- What I would not trust Claude to do alone
  :::

5. Rehearse once. Remove anything that feels like a magic trick and keep the engineering decisions visible.

You're done for the day. Tomorrow: deciding what your developer workflow looks like after this program.

::: takeaway
A strong Claude workflow demo shows judgment, verification, and boundaries. It should not need surprise or private context to work.
:::
