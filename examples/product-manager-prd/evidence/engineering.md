# Engineering review · E1 · 2026-04-06

The existing admin-only resend job reuses the pending invite ID and its delivery address. It can be called from the pending-invites list. The service flags already-accepted and expired invites as ineligible. A queued send is distinct from confirmed delivery. A send-job retry uses the same job ID.

Resetting the invite expiry from a resend is not supported. An address change requires issuing a new invite. Automatic reminders need a separate scheduling service and are outside the pilot.
