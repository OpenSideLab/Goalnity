import type { AvailabilitySlot, Venue, VenueAvailability } from "@/types/venue";

const STATUS_STYLE: Record<AvailabilitySlot["status"], string> = {
  available: "bg-slot-available text-on-strong",
  reserved: "bg-slot-reserved text-on-strong",
  closed: "bg-slot-closed text-slot-closed-ink",
};

const STATUS_LABEL: Record<AvailabilitySlot["status"], string> = {
  available: "가능",
  reserved: "마감",
  closed: "미운영",
};

export function isSlotInRange(slot: AvailabilitySlot, range: [number, number] | null) {
  if (!range) return true;
  const hour = Number(slot.startTime.slice(0, 2));
  return hour >= range[0] && hour < range[1];
}

interface Props {
  venue: Venue;
  availability: VenueAvailability;
  timeRange: [number, number] | null;
}

export function VenueCard({ venue, availability, timeRange }: Props) {
  const visible = availability.surfaces.map((s) => ({
    ...s,
    slots: s.slots.filter((slot) => isSlotInRange(slot, timeRange)),
  }));
  const allSlots = visible.flatMap((s) => s.slots);
  const availableCount = allSlots.filter((s) => s.status === "available").length;
  const soldOut = availableCount === 0;

  const tags = [
    venue.type === "futsal" ? "풋살" : "축구",
    venue.indoor ? "실내" : "실외",
    `${venue.surfaceCount}면`,
    venue.lighting ? "조명 있음" : "조명 없음",
  ];

  return (
    <article
      className={`flex flex-col gap-3 rounded-2xl border border-line bg-surface p-4 shadow-sm ${
        soldOut ? "opacity-70" : ""
      }`}
    >
      <header className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate text-base font-bold text-ink">{venue.name}</h3>
          <p className="mt-0.5 truncate text-xs text-ink-muted">{venue.address}</p>
        </div>
        <span
          className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${
            soldOut ? "bg-danger-soft text-danger-ink" : "bg-brand-soft text-brand-ink"
          }`}
        >
          {soldOut ? "✗ 마감" : `● 가능 ${availableCount}`}
        </span>
      </header>

      <ul className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <li key={tag} className="rounded-md bg-surface-muted px-2 py-0.5 text-[11px] text-ink-soft">
            {tag}
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-2">
        {visible.map((surface) => (
          <div key={surface.label} className="flex items-center gap-2">
            <span className="w-7 shrink-0 text-xs font-medium text-ink-muted">{surface.label}</span>
            <ol
              className="grid flex-1 gap-1"
              style={{ gridTemplateColumns: `repeat(${Math.max(surface.slots.length, 1)}, minmax(0, 1fr))` }}
            >
              {surface.slots.map((slot) => (
                <li
                  key={slot.startTime}
                  title={`${slot.startTime}~${slot.endTime} ${STATUS_LABEL[slot.status]}`}
                  aria-label={`${surface.label} ${slot.startTime}부터 ${slot.endTime}까지 ${STATUS_LABEL[slot.status]}`}
                  className={`flex h-8 items-center justify-center rounded-md text-[11px] font-semibold tabular-nums ${STATUS_STYLE[slot.status]}`}
                >
                  {slot.startTime.slice(0, 2)}
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <a
        href={venue.bookingUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-auto flex h-11 items-center justify-center gap-1 rounded-xl bg-strong text-sm font-semibold text-on-strong active:bg-strong-pressed"
      >
        공식 예약 페이지로 이동 <span aria-hidden>↗</span>
      </a>
    </article>
  );
}
