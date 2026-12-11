Turn a loose request for feedback into a brief a reviewer can use. Keep the decision visible and give the reviewer the smallest set of facts needed to make it.

1. Open `evidence/brief.md` and `screens/S-03-baseline-conflict.png` in the [Roomline pack](/practice/designer-studio-booking.zip). Read the user task and the original-booking constraint aloud.
2. Attach the brief and screenshot in a fresh chat. Ask Claude to identify the evidence needed to answer the brief's decision.

::: screenshot product-designer/review-brief

::: prompt Check that the brief is answerable
Use the attached brief and conflict screenshot. Write a three-line reviewer brief with the decision, the user task, and the constraint. Then identify the one missing observation that would most affect the decision. Cite your inputs.
:::

**Done when** a reviewer has enough context to ask for a specific interaction check. A strong answer asks whether someone can select 15:00 after the failed save while the original booking stays intact. A collection of all the app's screens would still leave that transition unverified.

::: takeaway
A decision, user task, constraint, and evidence reference give a critique its scope.
:::
