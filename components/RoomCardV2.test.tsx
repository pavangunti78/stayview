import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { getRoomById } from "@/lib/rooms";
import { calculateLoyaltyPoints } from "@/lib/loyalty";
import { RoomCardV2 } from "./RoomCardV2";

vi.mock("@/lib/analytics", () => ({
  trackClick: vi.fn(),
  trackEvent: vi.fn(),
}));

describe("RoomCardV2", () => {
  it("renders the available-room hero, loyalty badge, and at most five amenities", () => {
    const room = getRoomById("rm-002");
    expect(room).toBeDefined();

    render(<RoomCardV2 room={room as NonNullable<typeof room>} />);

    expect(screen.getByText("City Skyline Suite")).toBeInTheDocument();
    expect(screen.getByText(`Earn ~${calculateLoyaltyPoints(room?.pricePerNight ?? 0).toLocaleString()} pts`)).toBeInTheDocument();
    expect(screen.getByLabelText("Room amenities").children).toHaveLength(5);
    expect(screen.getByText("View room")).toBeInTheDocument();
    expect(document.querySelector(".aspect-\\[16\\/9\\]")).toBeInTheDocument();
  });

  it("renders a muted sold-out card without loyalty points and with a waitlist CTA", () => {
    const room = getRoomById("rm-006");
    expect(room).toBeDefined();

    render(<RoomCardV2 room={room as NonNullable<typeof room>} />);

    expect(screen.getByText("Sold Out")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Get notified" })).toBeInTheDocument();
    expect(screen.queryByText(/Earn .* pts/)).not.toBeInTheDocument();
    expect(screen.getByText("Sold Out").parentElement).toHaveClass("bg-neutral-900/45");
    expect(screen.getByRole("button", { name: "Get notified" })).toBeInTheDocument();
  });

  it("tracks the sold-out waitlist interaction", async () => {
    const { trackClick } = await import("@/lib/analytics");
    const room = getRoomById("rm-006");
    expect(room).toBeDefined();

    render(<RoomCardV2 room={room as NonNullable<typeof room>} />);
    fireEvent.click(screen.getByRole("button", { name: "Get notified" }));

    expect(trackClick).toHaveBeenCalledWith("room_listing", "waitlist", expect.objectContaining({
      room_id: "rm-006",
    }));
  });
});
