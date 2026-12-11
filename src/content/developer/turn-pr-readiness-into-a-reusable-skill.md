Extend the `/pr-review` skill from Day 14. Use your own small diff or the practice task-list fix from Days 18–19.

::: prompt Upgrade the practice review skill
Propose one addition to `.claude/skills/pr-review/SKILL.md`: ask for a short PR draft when the diff has no verified blocker. Include the problem, user impact, and the exact check with its observed result. If evidence is missing, report that gap instead. Show the proposed skill edit and wait for approval.
:::

Run `/pr-review` on the same diff again. A useful draft for the sample explains that archived tasks were counted, describes the one-line rule change, and cites the passing archived-task assertion. A test command in the draft is only evidence after someone has run it.

If you are working in browser chat, reuse the skill text as a prompt and paste a sanitized diff plus the result. Once the draft meets the checklist, save it with the ticket context.

::: takeaway
A reusable review should make it easier for the next reviewer to trace the change back to evidence.
:::

::: bonus Separate readiness from publishing
Keep the project skill read-only. Decide whether to publish after checking the exact diff, the test result, and the intended branch. Day 25 explains what the native /ship and gstack workflows can do after that decision.
:::
