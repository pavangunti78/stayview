import type { FeatureFlag } from "@/types";
import workshopConfig from "@/docs/workshop-config.json";

const ROOM_LISTING_V2_FLAG_KEY = workshopConfig.featureFlagKey;
const ROOM_LISTING_V2_ENV_VALUE = process.env.NEXT_PUBLIC_FF_ROOM_LISTING_V2;

const FLAGS: Record<string, FeatureFlag> = {
  "new-booking-flow": {
    key: "new-booking-flow",
    enabled: true,
    description: "Redesigned multi-step booking form",
  },
  "loyalty-points-display": {
    key: "loyalty-points-display",
    enabled: true,
    description: "Show loyalty points earning estimate on room cards",
  },
  "dynamic-pricing-badge": {
    key: "dynamic-pricing-badge",
    enabled: false,
    description: "Show dynamic pricing indicator when rates fluctuate",
  },
  [ROOM_LISTING_V2_FLAG_KEY]: {
    key: ROOM_LISTING_V2_FLAG_KEY,
    enabled: false,
    description: "Redesigned room listing experience",
  },
};

export function isFeatureEnabled(flagKey: string): boolean {
  if (flagKey === ROOM_LISTING_V2_FLAG_KEY) {
    if (ROOM_LISTING_V2_ENV_VALUE === "true") return true;
    if (ROOM_LISTING_V2_ENV_VALUE === "false") return false;
  }

  if (typeof process !== "undefined" && process.env) {
    const envKey = `NEXT_PUBLIC_FF_${flagKey.toUpperCase().replace(/-/g, "_")}`;
    const envVal = process.env[envKey];
    if (envVal === "true") return true;
    if (envVal === "false") return false;
  }
  const flag = FLAGS[flagKey];
  if (!flag) return false;
  return flag.enabled;
}

export function getAllFlags(): FeatureFlag[] {
  return Object.values(FLAGS);
}

export function getFlag(flagKey: string): FeatureFlag | undefined {
  return FLAGS[flagKey];
}
