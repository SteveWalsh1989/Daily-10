Use the wording bug from Day 2. The app displays `1 open tasks`. Your job is to give Claude just enough evidence to propose a fix and make its answer easy to act on.

::: prompt Try a small, reproducible brief
The app displays "1 open tasks". I expect "1 open task". The formatter is describeOpenCount(count), which currently returns the count followed by " open tasks". The existing test checks a count of two. Give me the likely cause, the next edit, and one check that would prove the fix. Keep the response read-only.
:::

Read the reply once. Can you point to the function, the missing case, and the check? In the starter, `task-count.ts` contains the formatter and `task-count.test.mjs` contains the plural case. If the reply asks for the whole app, ask what specific uncertainty the extra files would resolve.

::: screenshot developer/label-input-comparison

### Try an action-first response

[ayghri's i-have-adhd](https://github.com/ayghri/i-have-adhd) is a community skill for shorter, action-first replies. Keep your first answer. In a fresh chat, try the same brief with the skill enabled and compare how quickly you can find the next edit and the test. Keep an eye on accuracy too: both answers should preserve the plural case.

If Claude Code is already installed, follow [ayghri's setup instructions](https://github.com/ayghri/i-have-adhd/blob/main/INSTALL.md). After installation, run `claude plugin list` in your terminal to verify it. In the new chat, prefix the brief with `/i-have-adhd`. To switch the plugin off later, run `claude plugin disable i-have-adhd` in the terminal.

For the browser exercise, try this formatting instruction at the end of the brief: “Lead with the next edit. Give me one line of evidence and one test.” Save whichever format makes the next action easiest to identify.

::: screenshot developer/i-have-adhd-menu

::: takeaway
Give the agent the smallest example that exposes the problem. Keep the answer format that helps you find the action and check its evidence.
:::
