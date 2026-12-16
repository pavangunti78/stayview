---
name: stayview-story-intake
description: Intake StayView room listing stories before planning by reading docs/workshop-config.json, retrieving the live story through Atlassian MCP and the design through Figma MCP when available, and comparing the design with the room listing implementation. It does not implement code and does not create a subagent.
---

# StayView Story Intake

Use this skill for StayView room listing story intake before planning. This skill only gathers and compares requirements; it does not implement code, write a plan, or create Jira or Figma assets.

## Source configuration

1. Read `docs/workshop-config.json`.
2. Read `jiraIssueKey`, `figmaDesignUrl`, and `figmaFrameName` from that file.
3. Do not hardcode those values or edit `docs/workshop-config.json`.
4. Quote the exact `jiraIssueKey` value read from the configuration in the response.

## MCP path

When Atlassian MCP and Figma MCP are available:

1. Call Atlassian MCP to retrieve the Jira issue identified by the configured `jiraIssueKey`.
2. Call Figma MCP to retrieve the design identified by the configured `figmaDesignUrl`, using the configured `figmaFrameName` to identify the intended frame when needed.
3. Compare the retrieved design with `components/RoomCard.tsx`.

## No-MCP path

When MCP is unavailable, do not call MCP. Read these local artifacts instead:

- `docs/jira_figma_artifacts/JIRA-4.md`
- `docs/jira_figma_artifacts/figma-stay4-spec.md`
- `docs/jira_figma_artifacts/figma-stay4-design.png`

Then compare the local design artifacts with `components/RoomCard.tsx`.

## Response contract

Reply with exactly these three sections, in this order, and no other sections:

1. `acceptance criteria`
2. `file-impact map`
3. `design deltas`

Include the quoted configured Jira key in the `acceptance criteria` section. Do not implement code, write the plan, or create Jira or Figma assets. Do not create a subagent.
