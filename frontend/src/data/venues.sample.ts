/**
 * ⚠️ 샘플 데이터입니다. 실제 노원구 구장 정보·예약 현황이 아닙니다.
 *
 * 화면 개발용 고정 데이터이며, 실제 데이터 소스(백엔드 /api/venues,
 * 노원구 공식 예약 시스템 동기화)가 준비되면 src/lib/venues.ts 에서
 * 이 파일 대신 API를 호출하도록 바꾸면 됩니다.
 */
import type { SlotStatus, Venue } from "@/types/venue";

// TODO: 노원구 공식 예약 페이지 URL 확인 후 구장별로 교체
const SAMPLE_BOOKING_URL = "https://yeyak.seoul.go.kr/";

export const SAMPLE_VENUES: Venue[] = [
  {
    id: "venue_sanggye_futsal",
    name: "상계 풋살장",
    address: "서울 노원구 상계동 (샘플 주소)",
    region: "서울 노원구",
    type: "futsal",
    indoor: false,
    surfaceCount: 2,
    lighting: true,
    bookingUrl: SAMPLE_BOOKING_URL,
  },
  {
    id: "venue_nowon_public",
    name: "노원 공설 운동장",
    address: "서울 노원구 공릉동 (샘플 주소)",
    region: "서울 노원구",
    type: "soccer",
    indoor: false,
    surfaceCount: 2,
    lighting: true,
    bookingUrl: SAMPLE_BOOKING_URL,
  },
  {
    id: "venue_junggye_indoor",
    name: "중계 실내 풋살장",
    address: "서울 노원구 중계동 (샘플 주소)",
    region: "서울 노원구",
    type: "futsal",
    indoor: true,
    surfaceCount: 1,
    lighting: true,
    bookingUrl: SAMPLE_BOOKING_URL,
  },
  {
    id: "venue_wolgye_soccer",
    name: "월계 축구장",
    address: "서울 노원구 월계동 (샘플 주소)",
    region: "서울 노원구",
    type: "soccer",
    indoor: false,
    surfaceCount: 1,
    lighting: false,
    bookingUrl: SAMPLE_BOOKING_URL,
  },
  {
    id: "venue_hagye_futsal",
    name: "하계 풋살장",
    address: "서울 노원구 하계동 (샘플 주소)",
    region: "서울 노원구",
    type: "futsal",
    indoor: false,
    surfaceCount: 3,
    lighting: true,
    bookingUrl: SAMPLE_BOOKING_URL,
  },
];

/** 2시간 단위 운영 시간대 (06:00 ~ 22:00) */
export const SAMPLE_TIME_SLOTS: { startTime: string; endTime: string }[] = [
  { startTime: "06:00", endTime: "08:00" },
  { startTime: "08:00", endTime: "10:00" },
  { startTime: "10:00", endTime: "12:00" },
  { startTime: "12:00", endTime: "14:00" },
  { startTime: "14:00", endTime: "16:00" },
  { startTime: "16:00", endTime: "18:00" },
  { startTime: "18:00", endTime: "20:00" },
  { startTime: "20:00", endTime: "22:00" },
];

/**
 * 날짜·구장·면마다 달라 보이도록 만든 결정적(항상 같은 결과) 샘플 현황.
 * 조명이 없는 구장은 18시 이후 미운영으로 표시합니다.
 */
export function sampleSlotStatus(
  venue: Venue,
  date: string,
  surfaceIndex: number,
  slotIndex: number,
): SlotStatus {
  const startHour = Number(SAMPLE_TIME_SLOTS[slotIndex].startTime.slice(0, 2));
  if (!venue.lighting && startHour >= 18) return "closed";

  const seed = `${venue.id}|${date}|${surfaceIndex}|${slotIndex}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const roll = hash % 10;
  if (roll < 1) return "closed";
  // 저녁 시간대는 마감이 더 많도록
  return roll < (startHour >= 18 ? 8 : 5) ? "reserved" : "available";
}

export const SAMPLE_SYNCED_AT = "2026-12-18T09:00:00+09:00";
