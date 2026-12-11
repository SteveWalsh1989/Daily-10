Record one choice that someone might otherwise reopen. For the practice task list, the choice is where to define which statuses count as open.

::: prompt Record the counting decision
Draft a tiny decision record for [question]. Include the chosen rule and its owner, one alternative with a trade-off, and the observation that would make us revisit it. Use [evidence] and mark unresolved questions.
:::

A useful practice record chooses `countOpenTasks` in `task-count.ts` as the owner of the counting rule. The alternative puts the status logic directly in `App.vue`, where the component can still render the result but the rule is harder to exercise in a focused dependency-free test. Keep the record to four lines.

### Map larger decisions with Wayfinder

[Matt Pocock's Wayfinder](https://raw.githubusercontent.com/mattpocock/skills/main/skills/engineering/wayfinder/SKILL.md) uses the manually invoked `/wayfinder` skill to plan work that spans several sessions. It gives the effort a destination and tracks the decisions that must be resolved first. Rehearse the workflow locally with a synthetic project.

| Item               | Practice example                                                               |
| ------------------ | ------------------------------------------------------------------------------ |
| Destination        | Agree on an archive policy shared by the task list and an upcoming CSV export. |
| First decision     | Which task statuses count in the export summary?                               |
| Dependant decision | Where should the list and export share the approved rule?                      |

Write the first decision locally. Keep the second open until the counting rule is agreed. The real skill can write to a configured issue tracker, so use a local rehearsal or an approved tracker.

::: screenshot developer/archive-decision-record

::: takeaway
Write down one decision and its revisit trigger. Map dependencies when several decisions have to be made in order.
:::
