---
day: 29
title: 'Build the first version'
estimatedMinutes: 10
focus: 'Tools'
---

Today you will build the simplest version of the workflow tool you scoped yesterday. This turns the previous day's brief into a real artifact you can try, which is the fastest way to learn whether the workflow is useful or just tidy on paper.

Keep the build constrained. If the tool is useful only as a script, build a script. If it is useful as a markdown command, build that. If it needs UI, make the first UI plain.

1. Open Claude Code in the repo or folder where this tool should live.
2. Paste the build brief from yesterday.

::: prompt Paste this in Claude Code
Build the first version of this developer workflow tool:

[paste build brief]

Rules:

- Start by inspecting the repo and naming the files you expect to edit.
- Keep the implementation to the simplest useful version.
- Do not add dependencies unless you explain why the standard library or existing dependencies are not enough.
- Add a small usage note.
- Run the relevant verification.
  :::

3. Review the plan before edits.
4. Let it build.
5. Try the tool yourself with a real input.
6. If something fails, paste the exact error back.

::: followup Follow up with this
This is what happened when I tried it:

[paste output, error, or what felt wrong]

Diagnose the issue first, then make the smallest fix.
:::

You're done for the day. Tomorrow: improving it with feedback.

::: takeaway
The first version should prove the workflow, not the architecture. Build the smallest thing you can actually try.
:::
