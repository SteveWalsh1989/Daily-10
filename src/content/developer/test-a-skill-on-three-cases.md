Open the `/pr-review` skill you extended on Day 26. Prepare three input packets for the same archived-task diff: a clean, passing result; a failing archived-task assertion; and the test command without any output. Keep the diff identical so only the evidence changes.

::: prompt Evaluate the review skill
Apply [review skill] to [diff and check evidence]. Give the readiness decision, cite the observation that supports it, and identify any missing evidence. Use only this packet.
:::

Write the expected decisions before running each packet in a fresh chat: ready for review, blocker, and check outstanding. If the third run claims success, change one sentence in the skill and rerun all three. Save the packets and decisions together.

For a skill with automatic invocation enabled, test its description too. Try “Is this ticket ready for engineering?” and “Rewrite this ready ticket in a friendlier tone” in separate fresh sessions without naming the skill. Record whether the checker activated on each. A manually invoked `/pr-review` with `disable-model-invocation: true` stays manual; use the [ticket checker](/product-manager/week/7#day-41) for this comparison. [Anthropic’s trigger evaluations](https://github.com/anthropics/skills/blob/main/skills/skill-creator/SKILL.md)

::: takeaway
Test the missing-evidence case whenever a skill can declare work ready.
:::
