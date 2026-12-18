import { TeamLevel } from '../generated/prisma/enums';

/** 실력 순서 (DB enum 선언 순서와 동일) */
export const TEAM_LEVELS: readonly TeamLevel[] = [
  TeamLevel.beginner,
  TeamLevel.novice,
  TeamLevel.intermediate,
  TeamLevel.advanced,
];

/** 화면 표시용 한글 라벨 */
export const TEAM_LEVEL_LABELS: Record<TeamLevel, string> = {
  beginner: '입문',
  novice: '초급',
  intermediate: '중급',
  advanced: '상급',
};

export function isTeamLevel(value: unknown): value is TeamLevel {
  return TEAM_LEVELS.includes(value as TeamLevel);
}

/** FR-03 "±N 레벨 내 팀만 기본 표시" 필터에 쓸 레벨 목록 */
export function levelsWithin(level: TeamLevel, range = 1): TeamLevel[] {
  const index = TEAM_LEVELS.indexOf(level);
  return TEAM_LEVELS.slice(Math.max(0, index - range), index + range + 1);
}
