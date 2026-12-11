Open the `/pr-review` skill you extended on Day 26. Prepare three input packets for the same archived-task diff: a clean, passing result; a failing archived-task assertion; and the test command without any output. Keep the diff identical so only the evidence changes.

::: prompt Evaluate the review skill
Apply [review skill] to [diff and check evidence]. Give the readiness decision, cite the observation that supports it, and identify any missing evidence. Use only this packet.
:::

Write the expected decisions before running each packet in a fresh chat: ready for review, blocker, and check outstanding. If the third run claims success, change one sentence in the skill and rerun all three. Save the packets and decisions together.

::: takeaway
Test the missing-evidence case whenever a skill can declare work ready.
:::
