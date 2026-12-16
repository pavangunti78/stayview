# STAY-4 Validation Report

## Inputs and sources

- Jira issue: `STAY-4`, retrieved with Atlassian MCP `getAccessibleAtlassianResources` and `getJiraIssue`.
- Config: `docs/workshop-config.json`.
- Config keys referenced: `jiraIssueKey`, `figmaDesignUrl`, `figmaFrameName`, `featureFlagKey`.
- Figma tools used: `create_session` and `get_screenshot` for the configured file/frame. `get_design_context` was attempted but could not run because no Figma layer was selected.
- App artifact: `docs/screenshot-room-listing-v2.png`.
- Figma artifact: captured MCP screenshot for the configured `Room Listing Page V2` frame.

## Validation

### Feature flag defaults off

- Command: `npm test` (including `lib/feature-flags.test.ts`).
- Expected: `room-listing-v2` is disabled by default.
- Observed: Feature flag tests passed; `lib/feature-flags.ts` registers the configured key with `enabled: false` and uses the literal `NEXT_PUBLIC_FF_ROOM_LISTING_V2` override.
- Evidence: `lib/feature-flags.ts`; 8 feature-flag tests passed in the unit-test run.
- Status: PASS

### V1 renders when flag is off

- Command: `npm run dev` with no `NEXT_PUBLIC_FF_ROOM_LISTING_V2`, then `curl http://localhost:3000/rooms`.
- Expected: The existing `RoomCard` V1 path renders and V2-only loyalty/waitlist UI is absent.
- Observed: Default-off HTML contained `Sold Out` and `Room service`, but no `Earn ~` or `Get notified`; `app/rooms/page.tsx` branches to `RoomCard` when `isFeatureEnabled(...)` is false.
- Evidence: Command output and `app/rooms/page.tsx`.
- Status: PASS

### V2 renders only when enabled

- Command: `NEXT_PUBLIC_FF_ROOM_LISTING_V2=true npm run dev`; browser navigation to `http://localhost:3000/rooms`.
- Expected: The V2 card path renders only with the derived variable `NEXT_PUBLIC_FF_ROOM_LISTING_V2=true`.
- Observed: Enabled route exposed V2 amenity controls, `Get notified`, and loyalty badge behavior; V2 screenshot was saved.
- Evidence: `docs/screenshot-room-listing-v2.png`; browser accessibility snapshot; `app/rooms/page.tsx`.
- Status: PASS

### Unit tests

- Command: `npm test`.
- Expected: All unit and component tests pass.
- Observed: 7 test files passed; 38 tests passed.
- Evidence: `docs/../.cursor/projects/Users-pgunt887-Documents-stayview/terminals/940328.txt`.
- Status: PASS

### Lint

- Command: `npm run lint`.
- Expected: ESLint completes successfully.
- Observed: Pass after the generated `test-results` directory existed. The first invocation was blocked by ESLint trying to scan a not-yet-created `test-results` directory; no source lint errors were reported.
- Evidence: successful command exit; terminal record for the rerun.
- Status: PASS

### TypeScript

- Command: `npx tsc --noEmit`.
- Expected: No TypeScript errors.
- Observed: Exit code 0.
- Evidence: `docs/../.cursor/projects/Users-pgunt887-Documents-stayview/terminals/940330.txt`.
- Status: PASS

### Production build

- Command: `npm run build`.
- Expected: Production build completes successfully.
- Observed: Next.js compiled successfully, generated all six static pages, and exited 0.
- Evidence: `docs/../.cursor/projects/Users-pgunt887-Documents-stayview/terminals/940334.txt`.
- Status: PASS

### V1 E2E gate

- Command: `env -u NEXT_PUBLIC_FF_ROOM_LISTING_V2 npm run test:e2e -- e2e/rooms.spec.ts`.
- Expected: Existing V1 E2E suite passes.
- Observed: Tester-supplied gate evidence reports PASS. Validator rerun was blocked before test execution because the Playwright Chromium executable was missing.
- Evidence: Supplied tester gate row; validator terminal output identifies the missing executable at `.../playwright/chromium_headless_shell...`.
- Status: PASS (supplied evidence; validator rerun BLOCKED)

### V2 E2E gate

- Command: `NEXT_PUBLIC_FF_ROOM_LISTING_V2=true npm run test:e2e -- e2e/rooms-v2.spec.ts`.
- Expected: V2 E2E suite passes behind the flag.
- Observed: Tester-supplied gate evidence reports PASS. Validator rerun was blocked before test execution because the Playwright Chromium executable was missing.
- Evidence: Supplied tester gate row; validator terminal output identifies the missing executable at `.../playwright/chromium_headless_shell...`.
- Status: PASS (supplied evidence; validator rerun BLOCKED)

### Figma visual comparison

- Command: Capture `/rooms` with `NEXT_PUBLIC_FF_ROOM_LISTING_V2=true` and compare `docs/screenshot-room-listing-v2.png` with the configured Figma frame screenshot.
- Expected: V2 layout visually matches the configured `Room Listing Page V2` frame.
- Observed: The captured app uses the existing brown StayView mobile header and filter/card presentation, while the Figma frame uses a blue `stayview` header, different desktop layout, illustrated card heroes, icon-only amenity row, and different card content. This is a material visual mismatch.
- Evidence: `docs/screenshot-room-listing-v2.png`; Figma MCP `get_screenshot` capture for `figmaDesignUrl`.
- Status: FAIL

### Mobile Lighthouse LCP and CLS

- Command: `npx --yes lighthouse http://localhost:3000/rooms --preset=perf --form-factor=mobile --screenEmulation.mobile=true --output=json --output-path=/tmp/stayview-lighthouse.json --chrome-path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' --chrome-flags='--headless --no-sandbox'`.
- Expected: LCP < 2.5 s and CLS < 0.1.
- Observed: LCP `1.496 s` (displayed `1.5 s`); CLS `0`; both met thresholds. The navigation completed against `/rooms` with HTTP 200.
- Evidence: `/tmp/stayview-lighthouse.json` and Lighthouse command output.
- Status: PASS

### Mobile Lighthouse INP

- Command: Same mobile Lighthouse navigation, followed by one click on the visible `WiFi` amenity control and `performance.getEntriesByType('event')`.
- Expected: INP < 200 ms, or record the longest event-timing duration when Lighthouse has no INP.
- Observed: Lighthouse had no INP audit value, and the click produced zero event-timing entries, so no duration was available.
- Evidence: Browser click on `WiFi`; CDP result `[]`.
- Status: BLOCKED

## Gate summary

The supplied six tester gate rows are included above. Unit tests, lint, TypeScript, build, flag behavior, and Lighthouse LCP/CLS passed. The V1/V2 E2E rows retain the supplied PASS evidence but could not be independently rerun because Chromium is unavailable. Visual validation failed against the captured Figma frame, and INP is blocked because no event-timing duration was produced.
