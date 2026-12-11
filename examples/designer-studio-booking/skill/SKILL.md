---
name: design-review
description: Review a product-design flow against a brief and supplied evidence. Use for critique, recovery checks, and handoff review.
argument-hint: <evidence-file or scoped question>
disable-model-invocation: true
---

Review request: $ARGUMENTS

1. Read `evidence/brief.md` and the explicitly named local evidence. Use only that evidence and anything the learner supplied in this session. A screen proves visible content and layout. An interaction log proves only the steps and results it records. Report source IDs or filenames alongside each observation.
2. Check three criteria in order: what happened is clear, the original booking's status is clear, and the next valid action is available without starting over.
3. Return up to three findings ordered by user impact. For each, include the criterion, evidence, user consequence, and either a specific change or one interaction to test. Label uncertain behavior **Unverified**. Keep proposals separate from observations.
4. If the brief or requested evidence is missing, name the exact missing file or information and ask for it. If evidence sources disagree, identify both and name the check that could resolve the disagreement.
5. Finish with one acceptance check a person can execute and its expected result. Return the review in chat. Do not edit files or call external tools.
