---
day: 11
title: 'Find gaps in a user journey'
estimatedMinutes: 10
focus: 'Context'
---

Flows break in the spaces between screens: unclear transitions, missing empty states, weak recovery paths, or assumptions about what the user already knows. Journey review is useful because it catches gaps that can stay invisible when you critique screens one at a time.

Today you will use Claude to inspect a user journey for gaps.

1. Pick a journey or flow.
2. List the steps from the user's point of view.
3. Ask Claude to find weak spots.

::: prompt Paste this prompt and hit Enter
Review this user journey as a product designer.

Journey:

[paste journey steps]

Find gaps across:

- Entry point
- User motivation
- Decision points
- Empty, loading, success, and error states
- Edge cases
- Accessibility
- Trust and reassurance
- Where users may need help
- What happens after the main action

Return a prioritized list with the smallest design fix for each gap.
:::

4. Pick one gap that would improve the experience quickly.

::: followup Follow up with this
Turn the top gap into a small design brief. Include the user problem, proposed change, states needed, copy needed, and how I would know it worked.
:::

You're done for the day. Tomorrow: planning a focused design day.

::: takeaway
Journey review helps Claude find missing states and transitions that are easy to miss on individual screens.
:::
