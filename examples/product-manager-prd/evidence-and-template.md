# Evidence and PRD template

## Read the snapshots

| Snapshot | Files in scope                                                                                                                                                               |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `v1`     | `evidence/support.md` (S1), `evidence/research.md` (R1), `evidence/analytics.md` (A1), `evidence/engineering.md` (E1), `evidence/sales.md` (G1), `evidence/decision.md` (D1) |
| `v2`     | All six v1 files plus `evidence/update.md` (D2). Use the approved v1 draft to explain the revision.                                                                          |

The evidence packet represents a fictional workspace onboarding team. Keep the two snapshots distinct so reviewers can see which fact arrived when. A real team can replace this table with a list of explicitly approved files and a named decision owner.

## Draft format

Use one compact Markdown document with these headings, in order.

- **Problem and evidence** includes affected user, friction, and the denominator or sample behind any baseline.
- **Scope and non-goals** separates the approved audience, behaviour and exclusions from suggestions and open choices.
- **Requirements and acceptance checks** pairs each observable requirement with a given/when/then check.
- **Measurement and rollout** includes event meaning, metric window and denominator, guardrail, pilot gate, and open targets or dates.
- **Conflicts and open decisions** names conflicting sources and states who decides or what is already ruled out by the approved decision.
- **Revision notes** only when a previous draft is available. List each changed requirement, acceptance check and metric with its new source.

Use source IDs near material claims. In regular prose put citation IDs in square brackets, like [R1]. Use **Proposed** for a recommendation, **Open** for a decision without approval, and **Unknown** when information is missing. A good spec makes each status obvious.
