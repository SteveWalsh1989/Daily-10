Take the task-list fix from Week 3. Two reviewers suggest changes: “Show 1 open task in the singular” and “Count archived tasks too so the badge matches the list.” Read the requirement that the badge counts open tasks. Use Superpowers' receiving-code-review instructions or read them as a checklist. [Receiving code review](https://github.com/obra/superpowers/blob/main/skills/receiving-code-review/SKILL.md)

::: prompt Decide which comments to act on
For each comment in [review feedback], state the implied requirement and an input that tests it. Check the implementation before agreeing to any edit. Draft a short, evidence-backed reply to each reviewer.
:::

Run `describeOpenCount(1)` and test a list containing only an archived task. The first comment exposes a label defect in the starter. The second would turn zero open tasks into one. Accept the label fix and reply to the counting suggestion with the example and the ticket's definition of open.

::: takeaway
A review reply is easier to resolve when it names the requirement and a reproducible example.
:::
