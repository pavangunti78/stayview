"use client";

import Link from "next/link";
import { useState, type ReactElement } from "react";
import type { Amenity, Room } from "@/types";
import { calculateLoyaltyPoints } from "@/lib/loyalty";
import { trackClick, trackEvent } from "@/lib/analytics";
import { StarRating } from "./StarRating";
import { PriceTag } from "./PriceTag";

interface RoomCardV2Props {
  room: Room;
}

const AMENITY_LABELS: Record<string, string> = {
  wifi: "WiFi",
  parking: "Parking",
  pool: "Pool",
  spa: "Spa",
  gym: "Fitness",
  restaurant: "Restaurant",
  bar: "Bar",
  "room-service": "Room service",
  concierge: "Concierge",
  "ocean-view": "Ocean view",
  balcony: "Balcony",
  minibar: "Minibar",
  kitchen: "Kitchen",
  "pet-friendly": "Pet friendly",
};

const AMENITY_ICONS: Record<Amenity, string> = {
  wifi: "⌁",
  parking: "P",
  pool: "◌",
  spa: "✦",
  gym: "✚",
  restaurant: "♨",
  bar: "◒",
  "room-service": "⌂",
  concierge: "✧",
  "ocean-view": "≈",
  balcony: "⌗",
  minibar: "▣",
  kitchen: "◇",
  "pet-friendly": "♥",
};

export function RoomCardV2({ room }: RoomCardV2Props): ReactElement {
  const [imageFailed, setImageFailed] = useState(false);
  const loyaltyPoints = calculateLoyaltyPoints(room.pricePerNight);
  const visibleAmenities = room.amenities.slice(0, 5);

  function handleRoomClick(): void {
    trackClick("room_listing", "room_card", {
      room_id: room.id,
      room_name: room.name,
      room_category: room.category,
      price: room.pricePerNight,
    });
  }

  function handleWaitlistClick(): void {
    trackClick("room_listing", "waitlist", {
      room_id: room.id,
      room_name: room.name,
      room_category: room.category,
    });
  }

  return (
    <article className={`group overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm transition-shadow hover:shadow-lg ${!room.available ? "opacity-80" : ""}`}>
      <div className="relative aspect-[16/9] overflow-hidden bg-neutral-200">
        {!imageFailed && room.images[0] ? (
          <img
            src={room.images[0]}
            alt=""
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            onError={() => setImageFailed(true)}
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-brand-100 via-neutral-100 to-brand-200 text-brand-700">
            <svg className="h-14 w-14" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        )}

        <div className="absolute inset-x-0 bottom-0 bg-neutral-850/90 px-4 py-3 text-white">
          <div className="flex items-end justify-between gap-3">
            <h3 className="font-heading text-xl">{room.name}</h3>
            <PriceTag amount={room.pricePerNight} currency={room.currency} size="sm" className="[&>span]:text-white [&>span:last-child]:text-neutral-300" />
          </div>
        </div>

        <span className="absolute left-3 top-3 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold capitalize text-neutral-800">
          {room.category}
        </span>

        {room.available && (
          <span
            className="absolute right-3 top-3 rounded-full bg-brand-400 px-3 py-1 text-xs font-semibold text-white"
            onMouseEnter={() => trackEvent("room_listing_loyalty_badge_hover", {
              room_id: room.id,
              points: loyaltyPoints,
            })}
          >
            Earn ~{loyaltyPoints.toLocaleString()} pts
          </span>
        )}

        {!room.available && (
          <div className="absolute inset-0 flex items-center justify-center bg-neutral-900/45">
            <span className="rounded-full bg-neutral-900/80 px-4 py-2 text-sm font-semibold text-white">Sold Out</span>
          </div>
        )}
      </div>

      <div className="p-4">
        <p className="mb-4 line-clamp-2 text-sm text-neutral-600">{room.shortDescription}</p>

        <div className="mb-4 flex items-center gap-3 text-sm text-neutral-500">
          <span>{room.sqft} sq ft</span>
          <span className="capitalize">{room.bedType} bed</span>
          <span>Up to {room.maxGuests} guests</span>
        </div>

        <div className="mb-4 flex flex-wrap gap-2" aria-label="Room amenities">
          {visibleAmenities.map((amenity) => (
            <span
              key={amenity}
              title={AMENITY_LABELS[amenity] ?? amenity}
              className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2 py-1 text-xs text-neutral-600"
            >
              <span aria-hidden="true" className="font-semibold text-brand-600">{AMENITY_ICONS[amenity]}</span>
              <span>{AMENITY_LABELS[amenity] ?? amenity}</span>
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-neutral-100 pt-3">
          <StarRating rating={room.rating} reviewCount={room.reviewCount} size="sm" />
          {room.available ? (
            <Link href={`/rooms/${room.slug}`} onClick={handleRoomClick} className="text-sm font-semibold text-brand-700 hover:text-brand-900">
              View room
            </Link>
          ) : (
            <button type="button" onClick={handleWaitlistClick} className="rounded-md bg-brand-600 px-3 py-2 text-sm font-semibold text-white hover:bg-brand-700">
              Get notified
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
