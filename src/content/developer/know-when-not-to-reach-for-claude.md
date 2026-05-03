A mature Claude workflow includes restraint. Some tasks should be done manually, discussed with a human, or handled with Claude only as a coach. Stop rules protect sensitive work, high-risk changes, and the moments where doing the work yourself makes you better.

Today you will define your own stop rules so Claude usage stays deliberate instead of becoming a reflex.

1. Pick three tasks: one low-risk, one ambiguous, and one sensitive or high-stakes.
2. Before you paste anything, write down the context you would need and the context you should not share.

::: note Sensitive context boundary
For sensitive tasks, use a sanitized summary first. Do not paste secrets, credentials, private customer records, unreleased incidents, or internal material that your company policy does not allow in AI tools.
:::

3. Ask Claude to classify whether it belongs in the workflow.

::: prompt Paste this prompt and hit Enter
Classify these tasks by how I should use Claude:

[tasks]

Use these categories:

- Use Claude directly
- Use Claude as a coach or reviewer only
- Do the work manually first, then use Claude to improve clarity
- Do not use Claude for this task
- Ask a human before using Claude

For each task, explain the reason. Consider privacy, secrets, customer data, production risk, learning value, unclear requirements, and whether a human conversation would be faster.
:::

4. Turn the result into personal stop rules.

::: followup Follow up with this
Turn this into a short "when not to use Claude" checklist for my developer workflow. Keep it practical and strict.
:::

::: followup Follow up with this
For each rule, add a safe alternative: use a sanitized summary, ask a human, do the first pass manually, or use Claude only as a reviewer.
:::

5. Save the checklist in your notes or repo instructions if appropriate.
6. Use it before demos, high-risk changes, and anything involving sensitive information.

You're done for the day. Tomorrow: teaching another developer what you built.

::: takeaway
The goal is not maximum Claude usage. The goal is better engineering judgment.
:::
