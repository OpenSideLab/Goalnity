import { connection } from "next/server";
import { VenueBoard } from "@/components/VenueBoard";
import { upcomingKstDates } from "@/lib/date";

const TABS = [
  { label: "구장 찾기", active: true },
  { label: "매칭", active: false },
  { label: "커뮤니티", active: false },
];

export default async function Home() {
  // "오늘"이 빌드 시점으로 고정되지 않도록 요청마다 렌더링
  await connection();
  const dates = upcomingKstDates(7);

  return (
    <div className="min-h-dvh bg-canvas">
      <header className="sticky top-0 z-10 border-b border-line bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-4">
          <h1 className="text-lg font-extrabold tracking-tight text-ink">⚽ Goalnity</h1>
          <span className="text-xs text-ink-muted">서울 노원구</span>
        </div>
        <nav className="mx-auto flex max-w-3xl px-2" aria-label="주요 메뉴">
          {TABS.map((tab) => (
            <span
              key={tab.label}
              aria-current={tab.active ? "page" : undefined}
              aria-disabled={!tab.active || undefined}
              className={`flex-1 border-b-2 py-2.5 text-center text-sm font-semibold ${
                tab.active ? "border-brand text-ink" : "border-transparent text-ink-faint"
              }`}
            >
              {tab.label}
              {!tab.active && <span className="ml-1 text-[10px] font-normal">준비 중</span>}
            </span>
          ))}
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-4">
        <VenueBoard dates={dates} />
        <p className="mt-6 text-center text-xs leading-5 text-ink-faint">
          예약과 결제는 각 구장의 공식 예약 페이지에서 진행됩니다.
          <br />
          Goalnity는 예약 현황만 보여드려요.
        </p>
      </main>
    </div>
  );
}
