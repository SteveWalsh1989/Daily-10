---
day: 26
title: 'Write a tiny decision record'
estimatedMinutes: 10
focus: 'Communication'
---

Many engineering decisions are small but expensive to rediscover: why a dependency was chosen, why a route shape changed, why an abstraction was avoided. A tiny decision record keeps the tradeoff attached to the work so future reviewers do not have to reverse-engineer it.

Today you will draft one with Claude, then decide whether it belongs in the repo, a PR comment, or nowhere permanent.

1. Pick a decision from recent work. It can be small.
2. Open a chat.

::: prompt Paste this prompt and hit Enter
Help me write a tiny engineering decision record.

Decision:
[what was decided]

Context:
[why this came up]

Options considered:
[option 1]
[option 2]
[option 3]

Constraints:
[technical, product, team, or time constraints]

Write a concise note with:

- Decision
- Why
- Alternatives considered
- Consequences and tradeoffs
- When to revisit
  :::

3. Edit the note so it sounds like your team, not a formal committee.
4. Ask if the decision is important enough to commit.

::: followup Follow up with this
Challenge whether this is worth documenting. If yes, where should it live? If no, compress it into a PR comment instead.
:::

5. Save it only if it will prevent real confusion later.

You're done for the day. Tomorrow: deciding what to automate and what to practice.

::: takeaway
Decision notes earn their place when they prevent future confusion. Claude can draft the note; you decide whether the decision is worth preserving.
:::
