Figma context makes Claude more useful, but setup varies by team and tool permissions. Today you will connect what you can and learn a safe fallback if direct Figma access is not available. The practical benefit is knowing how to give Claude enough design context for critique without granting broad access or blocking the workflow on tooling.

1. Check whether your environment supports Figma MCP or another approved way to share Figma context with Claude.
2. If it does, connect it to a safe file or duplicated playground file.
3. If it does not, export a screenshot or copy a short frame description.

::: note Safe design context
Prefer a duplicate file, cropped screenshot, or redacted frame when the source contains customer names, private research, unreleased strategy, or broad workspace access. Claude usually needs the screen, task, constraints, and question; it rarely needs the whole file.
:::

4. Ask Claude to inspect the design context without making changes.

::: prompt Paste this with Figma context or a screenshot
I'm setting up a Claude workflow for product design critique.

Inspect this Figma context or screenshot without suggesting a full redesign yet.

Tell me:

- What screen or flow you think this is
- What information is missing before critique
- What context I should remove or redact before continuing
- Which visible design decisions matter most
- What you would need from me before recommending changes
  :::

5. If setup is confusing, use a screenshot of the setup screen.

::: followup Follow up with this
I hit this setup screen or error while trying to connect Figma context.

Tell me what I am looking at, what decision I need to make, and the safest next step. Do not assume I should grant broad permissions.
:::

You're done for the day. Tomorrow: creating your first design working note.

::: takeaway
Direct Figma context is useful, but a clear screenshot plus a short brief can still support strong design work.
:::
