# STAY-4 Room Listing V2 Implementation Plan

## Scope and sources

This plan follows the completed `stayview-story-intake` using the configured Jira story and local no-MCP design artifacts. The configured feature flag is `room-listing-v2`.

## Feature-flag behavior

- Default `room-listing-v2` to off in `lib/feature-flags.ts`.
- The `/rooms` page branches only through `isFeatureEnabled("room-listing-v2")`; it must not read environment variables directly.
- The `NEXT_PUBLIC_FF_ROOM_LISTING_V2` environment variable is read by its literal name in the feature-flag implementation because Next inlines `NEXT_PUBLIC_` variables only when they are referenced directly.
- When the flag is off, preserve the current V1 `RoomsPage`, `FilterBar`, `RoomCard`, filtering behavior, analytics, and layout.
- When the flag is on, render the V2 page/card/filter behavior while continuing to use the existing room data and routes.

## Files to add or change

- `app/rooms/page.tsx` — add the flag branch, preserve the V1 path, and render the V2 listing path.
- `components/RoomCardV2.tsx` — add the 16:9 hero, title/price overlay, category and loyalty badges, five-icon maximum, sold-out veil, waitlist CTA, room details, and existing room-card click analytics.
- `components/FilterBar.tsx` — add amenity multi-select chips or dropdown behavior without regressing existing category, bed, price, and guest filters.
- `lib/feature-flags.ts` — register `room-listing-v2` as off by default and expose the literal `NEXT_PUBLIC_FF_ROOM_LISTING_V2` override through `isFeatureEnabled`.
- `lib/rooms.ts` — extend the existing filter path for amenity selections with AND semantics.
- `lib/analytics.ts` — use the existing analytics client; add only a helper needed for hover tracking if the current helpers cannot express the event consistently.
- `lib/loyalty.ts` — add or centralize `pricePerNight * 10` loyalty-point calculation if no existing reusable calculation is available.
- `components/AmenityIcon.tsx` — add only if the existing component set has no suitable amenity icon abstraction.
- Unit and component test files beside their units — cover the V2 card, amenity filtering, loyalty math, and flag behavior.
- `e2e/rooms-v2.spec.ts` — add V2 scenarios behind the flag.

## Files that must not change

- `components/RoomCard.tsx` — preserve the V1 card implementation.
- `e2e/rooms.spec.ts` — leave existing V1 cases intact.
- Backend/API and static room-data contracts — no backend changes are in scope.
- Room detail routes and global header/navigation — outside this story.
- `docs/workshop-config.json` — instructor-maintained configuration.

## Analytics

Keep existing room listing page-view and room-card click events. Add:

- `room_listing_amenity_filter_click` when an amenity is toggled.
- `room_listing_loyalty_badge_hover` when an available-room loyalty badge is hovered.
- `room_listing_waitlist_click` when a sold-out waitlist CTA is clicked.

Use `lib/analytics.ts` only from client components and do not introduce a second analytics client. Pass page and element to existing helper APIs so the action suffix is appended consistently. Preserve the existing event properties and add room/amenity context where useful.

## Tester-owned coverage

- Unit test V2 card rendering for available and sold-out rooms.
- Verify 16:9 hero structure, up to five amenity icons, loyalty calculation, absent loyalty badge for sold-out rooms, muted sold-out state, and waitlist CTA.
- Test amenity multi-select and AND filtering.
- Test `isFeatureEnabled` with flag on and flag off, including V1 fallback rendering.
- Test loyalty points as `pricePerNight * 10`.
- Keep all existing V1 E2E cases in `e2e/rooms.spec.ts`.
- Add V2 E2E coverage in `e2e/rooms-v2.spec.ts` for the flag, amenity filtering, loyalty badge, and waitlist interaction.

## Core Web Vitals

Preserve or improve the current baseline: LCP 1.8s, CLS 0.04, and INP 120ms. The merge thresholds are LCP < 2.5s, CLS < 0.1, and INP < 200ms. Investigate any regression, especially image loading/layout shifts from the new hero cards and interaction latency from amenity filtering.

## Subagent owners

1. **UI implementation owner** — `app/rooms/page.tsx`, `RoomCardV2`, responsive V2 layout, sold-out state, and flag-controlled rendering.
2. **Analytics and filtering owner** — `FilterBar`, amenity filtering, loyalty calculation, feature-flag integration details, and all new analytics events through `lib/analytics.ts`.
3. **Testing and performance owner** — unit tests, `e2e/rooms-v2.spec.ts`, V1 regression protection, and Core Web Vitals validation against `docs/cwv-baseline.json`.
