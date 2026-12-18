// docs/PRD.md 9장 Data Model 기준 타입 (화면에서 쓰는 필드만 우선 정의)

export type VenueType = "futsal" | "soccer";

export type SlotStatus = "available" | "reserved" | "closed";

export interface AvailabilitySlot {
  startTime: string; // "HH:mm"
  endTime: string; // "HH:mm"
  status: SlotStatus;
}

export interface VenueSurface {
  label: string; // 예: "1면"
  slots: AvailabilitySlot[];
}

export interface Venue {
  id: string;
  name: string;
  address: string;
  region: string;
  type: VenueType;
  indoor: boolean;
  surfaceCount: number;
  lighting: boolean;
  bookingUrl: string; // 공식 예약 페이지 (외부 링크)
}

export interface VenueAvailability {
  venueId: string;
  date: string; // "YYYY-MM-DD"
  surfaces: VenueSurface[];
  syncedAt: string; // ISO 8601
}
