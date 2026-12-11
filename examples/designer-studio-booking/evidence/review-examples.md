# Roomline worked review examples

## Recovery risks

| Risk                                                      | Fixture check                                              | Next evidence                                                                  |
| --------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------------------------ |
| The confirmed booking is lost after a time conflict.      | R-03 B1 and B2 show 10:00 after conflict and cancellation. | Verify the reservation record on the actual service after a concurrent change. |
| A member cannot choose a replacement after a failed save. | R-03 B1 shows alternatives disappear in the baseline.      | Trigger V1 and try the 15:00 replacement.                                      |

**Review first:** Keeping the confirmed booking protects the member from losing the session while rescheduling.

## Recovery standard

| Criterion                           | Baseline conflict · S-03                                | Recovery variant · S-04               |
| ----------------------------------- | ------------------------------------------------------- | ------------------------------------- |
| Names the unavailable time          | “Something went wrong.”                                 | “The 13:00 slot was just taken.”      |
| States what happens to the original | Booking card shows 10:00. The error leaves it implicit. | Error text explicitly confirms 10:00. |
| Offers the next valid action        | Cancel is the only visible route out.                   | 11:00 and 15:00 are visible choices.  |

**Still to check:** Confirm that selecting 15:00 succeeds and retains the booking ID.

## Working note

**Task:** Move the Studio B booking to 13:00.

**Observed:** Save returns “Something went wrong” and leaves 10:00 on the booking card. S-03 and R-03 B1.

**Open question:** Does the member understand that the original session is still theirs?

**Next check:** Show the conflict state in a usability session and ask the member which time they currently hold.

## Research themes

| Theme                                                   | Evidence                                     | Question for the next design                                    |
| ------------------------------------------------------- | -------------------------------------------- | --------------------------------------------------------------- |
| Members need the booking status spelled out.            | U-01 and U-04. U-03 read the card correctly. | Does placing the status in the message resolve the uncertainty? |
| Members want to choose a replacement from the conflict. | U-02 looked for 15:00 after the failed save. | Can a member choose 15:00 without starting over?                |

These four fictional observations support prototype questions. Frequency remains unknown.

## Booking journey

| Moment                | Baseline                                                         | Recovery variant                                |
| --------------------- | ---------------------------------------------------------------- | ----------------------------------------------- |
| Choose 13:00 and save | The conflict is triggered.                                       | The same conflict is triggered.                 |
| Read the outcome      | Generic error. Cancel is available.                              | 13:00 was taken. 10:00 is still confirmed.      |
| Try a replacement     | 15:00 is unavailable in this state. Start over after cancelling. | Choose 15:00 from the available times and save. |

**Missing transition:** Conflict → choose another time in place. Evidence: R-03 B1, B2, V1 and V2.

## Review sweep

**Verified today:** After a 13:00 conflict, choosing 15:00 confirms the replacement under booking RL-1042. R-03 V2.

**Still open:** Screen-reader announcement of the conflict message.

**Next action:** Trigger the conflict once using a screen reader. Record what is announced and when.

## Stakeholder decision

**For product:** Can the recovery variant enter a focused usability check?

**Evidence:** The local run can finish at 15:00 and cancel back to 10:00. R-03 V2 and V3.

**Remaining uncertainty:** We have not observed a studio member using the new flow.

**Ask:** Approve one scenario for the next usability round. Confirm booking-state behavior with engineering separately.

## Weekly update

**Change:** The variant names the conflict, confirms 10:00, and keeps valid alternatives selectable.

**Evidence:** 15:00 was confirmed on retry. Cancelling preserved 10:00. R-03 V2 and V3.

**Open check:** Screen-reader announcement in the conflict state.

**Decision:** Can we include the recovery variant in the next focused usability check?

## Update correction

| Draft claim                                       | Evidence-grounded replacement                                                                                        |
| ------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| Accessibility is confirmed for the conflict flow. | In the keyboard pass, focus moved to 11:00 after the conflict. The screen-reader announcement remains open. R-04 K2. |

**Review rule:** Name the interaction checked before claiming a verified accessibility outcome.

## Assistant scope

| Element          | First version                                                                                                   |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| Input            | Roomline brief and one named evidence file.                                                                     |
| Output           | Criterion, source, user consequence, and next check.                                                            |
| Missing evidence | Name the missing source and mark the interaction Unverified.                                                    |
| Acceptance check | With S-04 alone, the assistant can identify visible choices. The outcome of saving at 15:00 remains unverified. |

## Review comment

**On S-03 · Failed save**

The alert says “Something went wrong” and the only available action is Cancel. The member can't choose a different time from here. Name the lost slot, confirm the original booking, and keep the available times selectable.

**Check:** After 13:00 fails to save, choose 15:00 and confirm it under booking RL-1042.

## Evidence checker

| Claim                                               | Evidence ID | Status         |
| --------------------------------------------------- | ----------- | -------------- |
| Saving at 15:00 succeeds in the recovery prototype. | R-03 V2     | Source listed  |
| A screen reader announces the conflict.             |             | Needs evidence |

`=IF(B2="","Needs evidence","Source listed")`

**Manual check:** A source ID can be present without proving the claim. S-04 shows 15:00 as a choice. R-03 V2 records what happened on save.

## Review handoff

1. Open `index.html` from the extracted Roomline pack and choose **Recovery variant**.
2. Select **13:00–14:00** and click **Save new time**. The error should confirm the original 10:00 booking.
3. Choose **15:00–16:00** and save. Confirm that booking RL-1042 now shows 15:00.
4. Compare your observation with R-03 V1–V2. Review it with `/design-review evidence/R-03-interaction-log.md` or the browser route in the pack README.

**Open check:** Capture an actual screen-reader announcement before claiming that it works.
