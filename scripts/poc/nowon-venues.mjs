#!/usr/bin/env node
/**
 * Goalnity F-01 가능성 검증 PoC — 노원구시설관리공단 통합예약시스템
 *
 * 하는 일 (모두 로그인 없이 공개된 페이지만, 요청 간 2초 대기, 총 6회 이하 요청):
 *   1. 축구장·풋살장 목록 페이지에서 구장 메타데이터(이름, 주소, 운영시간, 규모, 예약 URL) 추출
 *   2. 각 구장의 "대관현황" 페이지가 로그인 없이 열리는지 확인 (열리지 않으면 login_required 로 표시)
 *   3. 공지사항 1페이지에서 축구장·풋살장 "예약불가 안내" 공지(월별 이용불가 시간 PDF)를 찾아 링크 목록 출력
 *
 * 하지 않는 일: 로그인, 로그인 우회, 예약 시도, 첨부 PDF 대량 다운로드.
 *
 * 사용법:
 *   node scripts/poc/nowon-venues.mjs              # 실제 사이트 조회 (Node 18+)
 *   node scripts/poc/nowon-venues.mjs --fixture    # 저장된 HTML 샘플로 파서만 검사 (네트워크 없음)
 */
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const BASE = 'https://reservation.nowonsc.kr';
const UA = 'GoalnityFeasibilityBot/0.1 (+https://github.com/OpenSideLab/Goalnity; low-rate research)';
const DELAY_MS = 2000;
const LIST_PAGES = { soccer: '/sports/soccer_list', futsal: '/sports/futsal_list' };

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const decode = (s) =>
  s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;/g, "'");
const text = (s) => decode(s.replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

let requestCount = 0;
async function get(urlPath, { followRedirect = true } = {}) {
  if (requestCount > 0) await sleep(DELAY_MS);
  requestCount += 1;
  const res = await fetch(BASE + urlPath, {
    headers: { 'User-Agent': UA, 'Accept-Language': 'ko' },
    redirect: followRedirect ? 'follow' : 'manual',
  });
  return { status: res.status, location: res.headers.get('location'), url: res.url, body: await res.text() };
}

/** 목록 페이지 HTML → 구장 배열. 주석 처리된(운영 종료) 블록은 제외한다. */
export function parseVenueList(html, type) {
  const clean = html.replace(/<!--[\s\S]*?-->/g, '');
  const blocks = clean.split(/<div class="s_list">/).slice(1);
  return blocks
    .map((b) => {
      const name = text((b.match(/<p class="content_tit">([\s\S]*?)<\/p>/) || [])[1] || '');
      const field = (label) => {
        const m = b.match(new RegExp(`<th[^>]*>\\s*${label}\\s*</th>\\s*<td[^>]*>([\\s\\S]*?)</td>`));
        return m ? text(m[1]) : null;
      };
      const href = (label) => {
        const m = b.match(new RegExp(`<a href="([^"]+)"[^>]*>\\s*${label}\\s*</a>`));
        return m ? decode(m[1]) : null;
      };
      const statePath = href('대관현황');
      const cate2 = statePath ? new URL(statePath, BASE).searchParams.get('cate2') : null;
      return {
        id: cate2 ? `nowonsc-${cate2}` : null,
        type,
        name,
        address: field('주소'),
        phone: field('전화'),
        operatingHours: field('운영시간'),
        size: field('규모') ?? field('면적'),
        surface: field('코트재질'),
        facilities: field('주요시설'),
        bookingUrl: href('대관신청') ? BASE + href('대관신청') : null,
        availabilityPath: statePath,
      };
    })
    .filter((v) => v.name);
}

/** 공지 목록 HTML → "예약불가" 공지 배열 */
export function parseClosureNotices(html) {
  const rows = html.match(/<tr>[\s\S]*?<\/tr>/g) || [];
  return rows
    .map((r) => {
      const a = r.match(/<a href="(\/notice\/view\?[^"]+)"[^>]*>([\s\S]*?)<\/a>/);
      if (!a) return null;
      const title = text(a[2]);
      if (!/예약불가|이용불가/.test(title) || !/축구|풋살/.test(title)) return null;
      const date = (r.match(/class="date">([^<]+)</) || [])[1] || null;
      const file = r.match(/fileDownLoad\('([^']+)','([^']+)','([^']+)'\)/);
      return { title, date, url: BASE + decode(a[1]), attachment: file ? file[3] : null };
    })
    .filter(Boolean);
}

async function runFixture() {
  const dir = path.dirname(fileURLToPath(import.meta.url));
  const html = await readFile(path.join(dir, 'fixtures/futsal_list.html'), 'utf8');
  const venues = parseVenueList(html, 'futsal');
  const notices = parseClosureNotices(html);
  console.log(JSON.stringify({ mode: 'fixture', venues, notices }, null, 2));
  const ok = venues.length === 2 && venues[0].id === 'nowonsc-108' && notices.length === 1;
  console.error(ok ? 'fixture check: OK' : 'fixture check: FAILED');
  process.exit(ok ? 0 : 1);
}

async function runLive() {
  const venues = [];
  for (const [type, p] of Object.entries(LIST_PAGES)) {
    const res = await get(p);
    venues.push(...parseVenueList(res.body, type));
  }

  // 대관현황 접근 가능 여부는 대표 구장 2곳만 확인 (요청 수 최소화)
  const probes = [venues.find((v) => v.type === 'soccer'), venues.find((v) => v.type === 'futsal')].filter(Boolean);
  for (const v of probes) {
    const res = await get(v.availabilityPath, { followRedirect: false });
    const loc = res.location || '';
    const loginWall = (res.status >= 300 && res.status < 400 && /member\/login/.test(loc)) || /회원 로그인/.test(res.body);
    v.availabilityAccess = loginWall ? 'login_required' : `public(status ${res.status})`;
  }

  const notices = parseClosureNotices((await get('/notice/list')).body);

  console.log(
    JSON.stringify(
      { mode: 'live', fetchedAt: new Date().toISOString(), requests: requestCount, venues, closureNotices: notices },
      null,
      2,
    ),
  );
}

(process.argv.includes('--fixture') ? runFixture() : runLive()).catch((e) => {
  console.error(e);
  process.exit(1);
});
