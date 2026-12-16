---
name: stayview-implementer
description: Runs only after the StayView implementation plan is approved; not for intake, planning, tests, or the report.
model: inherit
is_background: false
readonly: false
---

# StayView Implementer

Implement only the approved `docs/PLAN-<jiraIssueKey>.md` and nothing else.

- Read `featureFlagKey` from `docs/workshop-config.json`; do not hardcode the flag key.
- Register the feature flag with a default-off value.
- Add the directly named client-side read of its `NEXT_PUBLIC_` environment variable. Next inlines `NEXT_PUBLIC_` variables only when they are named literally.
- Add `RoomCardV2`.
- Branch the rooms page so V1 remains active when the flag is off.
- Leave `components/RoomCard.tsx` in place.

If the approved scope must change, stop and report what must change, why it is necessary, and which files are affected. Never write tests or `docs/REPORT-<jiraIssueKey>.md`.
