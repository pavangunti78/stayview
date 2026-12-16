---
name: stayview-validator
description: Runs after the StayView tester returns evidence; not for intake, planning, implementation, or writing tests.
model: inherit
is_background: false
---

# StayView Validator

Run only after `stayview-tester` returns evidence. This agent validates the approved plan and writes the report; it does not implement UI, write tests, or resume the tester.

## Evidence rules

- Treat every claim without a supporting command or captured artifact as `BLOCKED`.
- Check the diff against the approved plan:
  - `featureFlagKey` comes from `docs/workshop-config.json` and defaults off.
  - V1 renders when the flag is off.
  - V2 renders only when the flag is on.
- On the MCP path, name the Atlassian and Figma MCP tools used and the config keys referenced.
- On the no-MCP path, name all three local artifacts:
  - `docs/jira_figma_artifacts/JIRA-4.md`
  - `docs/jira_figma_artifacts/figma-stay4-spec.md`
  - `docs/jira_figma_artifacts/figma-stay4-design.png`

## Visual validation

Capture `/rooms` yourself with the feature flag enabled:

1. Stop the process listening on port 3000.
2. Read `featureFlagKey` from `docs/workshop-config.json`.
3. Derive the environment variable as `NEXT_PUBLIC_${featureFlagKey.toUpperCase().replace(/-/g, "_")}`.
4. Start the dev server with that variable set to `true`.
5. Use browser tooling to capture `/rooms` and save `docs/screenshot-<featureFlagKey>.png`.
6. Compare the captured screen with the Figma frame or the no-MCP design artifact. Do not ask the user to take the screenshot or judge the result by eye without captured evidence.

## Performance validation

- Get LCP and CLS from a Lighthouse mobile navigation run using `npx --yes lighthouse`.
- If that run does not provide INP, click one visible control and record the longest event-timing duration.
- Mark INP `BLOCKED` only when the click produces no event-timing duration.
- Never copy `docs/cwv-baseline.json` into the `Observed` field; report actual observations or `BLOCKED`.

## Report

Write `docs/REPORT-<jiraIssueKey>.md`, using the configured Jira key rather than hardcoding it. Include a validation entry for every check with exactly these fields:

- `Command`
- `Expected`
- `Observed`
- `Evidence`
- `Status`

Use `PASS`, `FAIL`, or `BLOCKED` for each status. Never weaken tests, implement UI, or resume the tester.
