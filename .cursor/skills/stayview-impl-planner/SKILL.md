---
name: stayview-impl-planner
description: Write the StayView room-listing implementation plan for the jiraIssueKey in docs/workshop-config.json to docs/PLAN-<jiraIssueKey>.md. This is plan only; use it after stayview-story-intake or fetch the story and frame first. It does not implement application code or launch a subagent.
---

# StayView Implementation Planner

This is a plan-only skill. Do not edit application source, implement code, create Jira or Figma assets, or launch a subagent.

## Workflow

1. Read `docs/workshop-config.json`.
2. Read `jiraIssueKey` from the config. Do not hardcode it or edit the config.
3. Use a completed `stayview-story-intake`, or fetch the story and design frame yourself.
   - On the no-MCP path, use the artifacts in `docs/jira_figma_artifacts/`.
4. Read:
   - `app/rooms/page.tsx`
   - the relevant `RoomCard` component
   - `FilterBar`
   - `lib/feature-flags.ts`
   - `lib/analytics.ts`
   - `docs/cwv-baseline.json`
5. Write the plan to `docs/PLAN-<jiraIssueKey>.md`.
6. Stop after writing the plan.

## Required plan content

The plan must include:

- The `featureFlagKey` read from config, defaulting off.
- A flag branch only through `isFeatureEnabled`.
- A note that the `NEXT_PUBLIC_` environment variable is read by its literal name because Next inlines those variables only when referenced directly.
- V1 behavior when the flag is off.
- Files to add or change.
- Files that must not change.
- Analytics events and integration points, using the existing analytics client.
- Tests the tester will add, including flag-on and flag-off coverage where applicable.
- Core Web Vitals thresholds from the story and the baseline: LCP < 2.5s, CLS < 0.1, and INP < 200ms.
- Exactly three subagent owners with clear responsibilities for implementation, analytics/filtering, and testing/performance validation.

Keep the output implementation-ready but limited to planning. Do not write application code or create a subagent.
