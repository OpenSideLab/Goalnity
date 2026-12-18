/**
 * 구장·현황 데이터 접근 계층.
 * 지금은 샘플 데이터를 돌려주고, 나중에 백엔드 API
 * (GET /api/venues, GET /api/venues/:id/availability?date=) 호출로 교체합니다.
 */
import {
  SAMPLE_SYNCED_AT,
  SAMPLE_TIME_SLOTS,
  SAMPLE_VENUES,
  sampleSlotStatus,
} from "@/data/venues.sample";
import type { Venue, VenueAvailability } from "@/types/venue";

export function getVenues(): Venue[] {
  return SAMPLE_VENUES;
}

export function getAvailability(venue: Venue, date: string): VenueAvailability {
  return {
    venueId: venue.id,
    date,
    syncedAt: SAMPLE_SYNCED_AT,
    surfaces: Array.from({ length: venue.surfaceCount }, (_, s) => ({
      label: `${s + 1}면`,
      slots: SAMPLE_TIME_SLOTS.map((t, i) => ({
        ...t,
        status: sampleSlotStatus(venue, date, s, i),
      })),
    })),
  };
}

export const IS_SAMPLE_DATA = true;
