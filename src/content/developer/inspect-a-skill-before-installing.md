Open your Day 14 `/pr-review` skill alongside the published gstack ship skill. Follow one referenced script or instruction file from each. Make a two-column note: what the skill asks Claude to do, and what tools or credentials it would need to succeed. [gstack ship skill](https://github.com/garrytan/gstack/blob/main/ship/SKILL.md)

::: prompt Predict the effects
Read [skill text and referenced script]. Trace one path from invocation to its final action. Quote the instruction that authorizes a file edit, local command, or remote write. Flag any effects you cannot determine from these files.
:::

Use a disposable local diff with the read-only review skill. Compare `git status --short` and `git diff` before and after. For the shipping skill, identify the first remote write from source. Save both predictions beside the observed result.

::: takeaway
A skill description tells you its purpose. Its instructions, scripts, and available tools tell you what it can change.
:::
