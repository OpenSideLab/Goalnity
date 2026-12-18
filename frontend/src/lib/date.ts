const KST_OFFSET_MS = 9 * 60 * 60 * 1000;

/** 한국 시간 기준 오늘부터 days일치 날짜 ("YYYY-MM-DD") */
export function upcomingKstDates(days: number, now = new Date()): string[] {
  const base = new Date(now.getTime() + KST_OFFSET_MS);
  base.setUTCHours(0, 0, 0, 0);
  return Array.from({ length: days }, (_, i) => {
    const d = new Date(base.getTime() + i * 24 * 60 * 60 * 1000);
    return d.toISOString().slice(0, 10);
  });
}

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

export function formatDateChip(date: string, index: number) {
  const d = new Date(`${date}T00:00:00Z`);
  const weekday = WEEKDAYS[d.getUTCDay()];
  const label = index === 0 ? "오늘" : index === 1 ? "내일" : weekday;
  return { label, day: `${d.getUTCMonth() + 1}/${d.getUTCDate()}`, weekday };
}

export function formatSyncedAt(iso: string) {
  const d = new Date(new Date(iso).getTime() + KST_OFFSET_MS);
  const hh = String(d.getUTCHours()).padStart(2, "0");
  const mm = String(d.getUTCMinutes()).padStart(2, "0");
  return `${d.getUTCMonth() + 1}/${d.getUTCDate()} ${hh}:${mm}`;
}
