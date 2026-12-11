# Manual workspace invite resend pilot

## Problem and evidence

First-time workspace admins can struggle to tell whether a teammate has accepted an invite. Two of three interviewed admins reported that difficulty, and one asked to resend from the pending-invites list. [R1] Seven of 12 tickets about pending invites during 23–31 March asked how to resend. The tally counts tickets and may include repeat contacts. [S1]

## Scope and non-goals

Run a limited pilot for workspace admins. Let an admin manually resend an eligible pending invite from the existing list. Reuse its invite ID and address. [D1] [E1] Require a 24-hour cooldown per invite ID after a resend queues. [D2] Exclude automatic reminders, address changes and expiry extension. [D1] [E1]

## Requirements and acceptance checks

| Requirement                                                                    | Given / when / then                                                                                                                                                                                                                               |
| ------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| RQ1. Queue a manual resend using the existing invite ID and address. [E1] [D1] | Given a workspace admin and a pending eligible invite, when the admin selects Resend, then a job is queued for the same invite ID and address.                                                                                                    |
| RQ2. Report queued status and provide a recoverable failure state. [D1] [E1]   | Given the queue confirms the job, when the response arrives, then show “Resend queued”. Given a queue failure, when the response arrives, then show a failure and let the admin retry.                                                            |
| RQ3. Prevent resend for accepted or expired invites. [E1]                      | Given an accepted or expired invite, when resend is attempted, then reject the request without queueing a job.                                                                                                                                    |
| RQ4. Enforce the cooldown only after a resend queues. [D2]                     | Given an invite with a queued resend less than 24 hours ago, when an admin tries again, then block the resend and show the next available time. Given a failed queue request, when the admin retries, then no cooldown from that failure applies. |

## Measurement and rollout

Track seven-day acceptance among unique eligible invite IDs with a full observation window. The descriptive March baseline is 32 of 80, or 40%. The worksheet cannot attribute an acceptance to a resend. [A1] Review email complaints as a guardrail. [D1] Count cooldown-blocked attempts separately from queued resends. Require the cooldown before pilot entry. [D2] **Open**: target uplift, delivery timing, complaint threshold and rollout date pending launch review. [D1]

## Conflicts and open decisions

Sales requested automatic reminders for a demo and suggested a 15-point acceptance increase without supporting analysis. [G1] The onboarding PM deferred that request for the pilot, and Engineering identified a separate scheduling dependency. [D1] [E1] **Open**: the onboarding PM should confirm the target uplift and rollout date with the launch reviewers. [D1]

## Revision notes

- Scope and pilot gate now require the 24-hour cooldown. [D2]
- RQ4 tests a blocked repeat attempt, the displayed next available time and retry after a failed queue request. [D2]
- Measurement distinguishes cooldown-blocked attempts from queued resends. [D2]
