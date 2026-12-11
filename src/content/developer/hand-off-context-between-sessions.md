Make a fresh Claude session useful in one turn. Write a note with the goal, the repository state, the last verification, and the next step. Use a practice change or your own approved repo.

::: prompt Write a handoff for a fresh session
Turn [goal], [current branch and files], [last command and observed result], and [next decision] into a four-line handoff. Mark anything you did not observe. Return a note that a new session can use without the previous chat.
:::

Paste the note into a fresh session and ask it to restate the next check before editing. The practice handoff should point it to the count fix and the archived-case assertion. If it asks which branch or what failed before, add that specific missing detail.

::: screenshot developer/archive-session-handoff

::: bonus Resume with the right context
In a local Claude Code terminal, `claude --resume` reopens a saved session. `/compact` summarises the current conversation and accepts a focus like `/compact keep the regression test result and open decisions`. A file you can open in a fresh session keeps the handoff independently useful. [Anthropic's session guide](https://code.claude.com/docs/en/how-claude-code-works)
:::

Before compacting, run `/context` to identify what occupies the window. Try `/btw Which test establishes our baseline?` for a side question. To explore an alternative in a separate conversation, use `/branch alternate-count-rule`, discuss the option without editing, then return to the original with `/resume`. Conversation branches share the working directory. [Claude Code commands](https://code.claude.com/docs/en/commands)

::: takeaway
Test a handoff in a fresh session and add only the detail it needs to continue correctly.
:::
