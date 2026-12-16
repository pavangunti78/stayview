import { describe, expect, it } from "vitest";
import { calculateLoyaltyPoints } from "./loyalty";

describe("calculateLoyaltyPoints", () => {
  it("calculates points as ten times the nightly price", () => {
    expect(calculateLoyaltyPoints(3000)).toBe(30000);
    expect(calculateLoyaltyPoints(4290)).toBe(42900);
  });

  it("returns zero points for a zero price", () => {
    expect(calculateLoyaltyPoints(0)).toBe(0);
  });
});
