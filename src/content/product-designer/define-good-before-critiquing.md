Compare two passes on the same error screen. A useful critique should help you decide whether a studio member can recover after a time becomes unavailable.

1. Open two Claude chats and attach `screens/S-03-baseline-conflict.png` to each. Use the screenshot from the [Roomline practice pack](/practice/designer-studio-booking.zip) or a comparable approved screen.
2. In the first chat, ask for a general critique.

::: screenshot product-designer/baseline-conflict

::: prompt Ask for a general critique
Critique the attached booking-change screen. Give me the single most important improvement and explain why it matters.
:::

3. In the second chat, give Claude the task and three criteria. For Roomline, the target user is a studio member with an existing booking.

::: prompt Set the review criteria first
Before critiquing this screen, restate the three checks below in one line each.

- User: [target user]
- Task: move an existing booking after the chosen time becomes unavailable.
- Checks: the outcome is clear, the original booking's status is clear, and the next valid action is available without starting over.

Then give one finding. Cite the visible evidence and label any behavior you cannot verify.
:::

**Done when** you can underline a concrete observation in each response and say which finding would lead to a testable change. In Roomline, an actionable finding is that the screen offers **Cancel** while giving no direct way to choose another time.

::: takeaway
Ask Claude to name the design standard before it critiques the design.
:::
