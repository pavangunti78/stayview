import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RoomsPage from "./page";

const featureFlag = vi.hoisted(() => ({ enabled: false }));

vi.mock("@/lib/feature-flags", () => ({
  isFeatureEnabled: vi.fn(() => featureFlag.enabled),
}));

vi.mock("@/lib/analytics", () => ({
  trackPageView: vi.fn(),
}));

vi.mock("@/components/FilterBar", () => ({
  FilterBar: () => <div data-testid="filter-bar" />,
}));

vi.mock("@/components/RoomCard", () => ({
  RoomCard: ({ room }: { room: { name: string } }) => <div>V1 card: {room.name}</div>,
}));

vi.mock("@/components/RoomCardV2", () => ({
  RoomCardV2: ({ room }: { room: { name: string } }) => <div>V2 card: {room.name}</div>,
}));

describe("RoomsPage feature-flag branch", () => {
  beforeEach(() => {
    featureFlag.enabled = false;
  });

  it("renders the V1 cards when the room-listing flag is off", () => {
    render(<RoomsPage />);

    expect(screen.getAllByText(/V1 card:/)).not.toHaveLength(0);
    expect(screen.queryByText(/V2 card:/)).not.toBeInTheDocument();
  });

  it("renders the V2 cards when the room-listing flag is on", () => {
    featureFlag.enabled = true;

    render(<RoomsPage />);

    expect(screen.getAllByText(/V2 card:/)).not.toHaveLength(0);
    expect(screen.queryByText(/V1 card:/)).not.toBeInTheDocument();
  });
});
