“Add an archive feature” sounds implementable. Two developers can agree to it and still disagree about the number in the task list header. Today you'll settle that decision before writing code.

### Get interviewed about the requirement

Matt Pocock's [grill-me skill](https://github.com/mattpocock/skills/blob/main/skills/productivity/grill-me/SKILL.md) interviews you about a plan. If you have it installed, start with `/grill-me I want to add an archive feature to a task list.` For an interview in a repository where the decisions should be recorded, Matt provides [grill-with-docs](https://github.com/mattpocock/skills/blob/main/skills/engineering/grill-with-docs/SKILL.md). Both are available in [Matt Pocock's skills collection](https://github.com/mattpocock/skills).

::: screenshot developer/grill-me-menu

For today's browser exercise, try the same technique with this prompt:

::: prompt Find the missing product decision
I want to add an archive feature to a task list. Interview me one question at a time. Start with what the user should see change, and wait for my answer before suggesting implementation.
:::

### Turn one answer into a check

Suppose the interviewer asks, “When I archive an open task, should the open count change?” Choose a rule. For this course, archiving removes the task from the open count. Start with two open tasks and one completed task. Archive one open task. **The displayed count should fall from two to one.** The completed task should stay completed.

Write a second check for a boundary case such as archiving the last open task. Include the starting state, action, and visible result. If you're working on Day 2's wording change instead, make those checks cover `1 open task` and `2 open tasks` while keeping the counting rule unchanged.

::: screenshot developer/archive-acceptance-checks

::: takeaway
An interview earns its time when one answer becomes a testable product decision. Keep the question and its acceptance check together.
:::
