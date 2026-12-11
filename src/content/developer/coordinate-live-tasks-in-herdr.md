Use the two-worktree setup from Day 36. Open one Herdr pane in the implementation worktree and another in the review worktree. Check `git branch --show-current` in each. Label the panes for the singular-label fix and a read-only review of the archived-count rule. [Herdr agent tracking](https://herdr.dev/tui/docs/agents/)

::: prompt Create a decision in one pane
Inspect describeOpenCount in this worktree. Before editing, ask me how the zero case should read and wait for my answer. Keep the change to count labels and their assertions.
:::

Start the independent review in the other pane. Use Herdr's agent status to locate the waiting session, confirm its branch, and answer “0 open tasks.” Collect the review separately. With ordinary terminals, practise the same handoff using branch names as pane labels.

::: takeaway
Agent status tells you which session needs attention. The branch tells you where your answer will take effect.
:::
