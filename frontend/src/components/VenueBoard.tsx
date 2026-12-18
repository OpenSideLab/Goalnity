"use client";

import { useMemo, useState } from "react";
import { formatDateChip, formatSyncedAt } from "@/lib/date";
import { getAvailability, getVenues, IS_SAMPLE_DATA } from "@/lib/venues";
import type { VenueType } from "@/types/venue";
import { VenueCard, isSlotInRange } from "./VenueCard";

const TIME_FILTERS: { label: string; range: [number, number] | null }[] = [
  { label: "전체", range: null },
  { label: "오전", range: [6, 12] },
  { label: "오후", range: [12, 18] },
  { label: "저녁", range: [18, 22] },
];

const TYPE_FILTERS: { label: string; value: VenueType | null }[] = [
  { label: "전체", value: null },
  { label: "풋살", value: "futsal" },
  { label: "축구", value: "soccer" },
];

const INDOOR_FILTERS: { label: string; value: boolean | null }[] = [
  { label: "전체", value: null },
  { label: "실내", value: true },
  { label: "실외", value: false },
];

function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`h-8 shrink-0 rounded-full px-3 text-sm font-medium transition-colors ${
        active ? "bg-strong text-on-strong" : "bg-surface text-ink-soft ring-1 ring-line"
      }`}
    >
      {children}
    </button>
  );
}

export function VenueBoard({ dates }: { dates: string[] }) {
  const [date, setDate] = useState(dates[0]);
  const [timeIdx, setTimeIdx] = useState(0);
  const [type, setType] = useState<VenueType | null>(null);
  const [indoor, setIndoor] = useState<boolean | null>(null);

  const timeRange = TIME_FILTERS[timeIdx].range;

  const rows = useMemo(() => {
    return getVenues()
      .filter((v) => (type ? v.type === type : true))
      .filter((v) => (indoor === null ? true : v.indoor === indoor))
      .map((venue) => {
        const availability = getAvailability(venue, date);
        const available = availability.surfaces
          .flatMap((s) => s.slots)
          .filter((s) => isSlotInRange(s, timeRange) && s.status === "available").length;
        return { venue, availability, available };
      })
      .sort((a, b) => b.available - a.available);
  }, [date, type, indoor, timeRange]);

  const openCount = rows.filter((r) => r.available > 0).length;
  const syncedAt = rows[0]?.availability.syncedAt;
  const dateIdx = dates.indexOf(date);
  const { label: dateLabel, day } = formatDateChip(date, dateIdx);

  return (
    <section className="flex flex-col gap-4">
      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {dates.map((d, i) => {
          const chip = formatDateChip(d, i);
          const active = d === date;
          return (
            <button
              key={d}
              type="button"
              onClick={() => setDate(d)}
              aria-pressed={active}
              className={`flex w-14 shrink-0 flex-col items-center rounded-xl py-2 text-xs ${
                active
                  ? "bg-brand text-on-strong"
                  : `bg-surface ring-1 ring-line ${
                      chip.weekday === "토"
                        ? "text-saturday"
                        : chip.weekday === "일"
                          ? "text-sunday"
                          : "text-ink-soft"
                    }`
              }`}
            >
              <span className="font-semibold">{chip.label}</span>
              <span className={active ? "text-on-strong/80" : "text-ink-faint"}>{chip.day}</span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-col gap-2">
        <FilterRow label="시간">
          {TIME_FILTERS.map((f, i) => (
            <Chip key={f.label} active={timeIdx === i} onClick={() => setTimeIdx(i)}>
              {f.label}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="유형">
          {TYPE_FILTERS.map((f) => (
            <Chip key={f.label} active={type === f.value} onClick={() => setType(f.value)}>
              {f.label}
            </Chip>
          ))}
        </FilterRow>
        <FilterRow label="장소">
          {INDOOR_FILTERS.map((f) => (
            <Chip key={f.label} active={indoor === f.value} onClick={() => setIndoor(f.value)}>
              {f.label}
            </Chip>
          ))}
        </FilterRow>
      </div>

      <div className="flex items-end justify-between gap-2">
        <h2 className="text-lg font-bold text-ink">
          📅 {dateLabel} ({day}) 예약 가능한 구장
          <span className="ml-1.5 text-brand">{openCount}</span>
          <span className="text-ink-faint">/{rows.length}</span>
        </h2>
      </div>

      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
        <Legend className="bg-slot-available" label="가능" />
        <Legend className="bg-slot-reserved" label="마감" />
        <Legend className="bg-slot-closed" label="미운영" />
        {syncedAt && (
          <span className="ml-auto">
            {IS_SAMPLE_DATA ? "샘플 데이터 · " : ""}
            {formatSyncedAt(syncedAt)} 기준
          </span>
        )}
      </div>

      {rows.length === 0 ? (
        <p className="rounded-2xl bg-surface p-8 text-center text-sm text-ink-muted ring-1 ring-line">
          조건에 맞는 구장이 없어요. 필터를 바꿔 보세요.
        </p>
      ) : (
        <div className="grid gap-3 md:grid-cols-2">
          {rows.map(({ venue, availability }) => (
            <VenueCard key={venue.id} venue={venue} availability={availability} timeRange={timeRange} />
          ))}
        </div>
      )}
    </section>
  );
}

function FilterRow({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-2">
      <span className="w-8 shrink-0 text-xs font-medium text-ink-muted">{label}</span>
      <div className="-mr-4 flex items-center gap-1.5 overflow-x-auto pr-4">{children}</div>
    </div>
  );
}

function Legend({ className, label }: { className: string; label: string }) {
  return (
    <span className="flex items-center gap-1">
      <span className={`inline-block h-2.5 w-2.5 rounded-sm ${className}`} aria-hidden />
      {label}
    </span>
  );
}
