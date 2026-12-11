# R-06 · Worked review from the brief and interaction log

**Finding:** The baseline fails the criterion “Offer the next valid action in the same flow.”

**Evidence:** R-03 B1 records that the alternatives disappear after the failed 13:00 save. R-03 B2 records that Cancel returns the member to the original booking, and that trying a replacement requires starting over.

**User consequence:** A member who can take 15:00 must abandon the current attempt before selecting it.

**Change to test:** Keep available alternatives selectable after the conflict and state that the original 10:00 reservation is still confirmed.

**Acceptance check:** In the recovery variant, attempt 13:00 under RL-1042, choose 15:00 after the conflict, then save. The confirmation shows 15:00 under the same ID. R-03 V2 records this result for the local fixture.

**Open:** Screen-reader announcement and the behavior of any production booking service.
