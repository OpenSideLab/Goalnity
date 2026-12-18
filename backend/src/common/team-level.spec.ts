import { isTeamLevel, levelsWithin, TEAM_LEVEL_LABELS } from './team-level';

describe('team-level', () => {
  it('±1 레벨 범위를 실력 순서대로 돌려준다', () => {
    expect(levelsWithin('novice')).toEqual([
      'beginner',
      'novice',
      'intermediate',
    ]);
  });

  it('양 끝 레벨에서는 범위를 잘라낸다', () => {
    expect(levelsWithin('beginner')).toEqual(['beginner', 'novice']);
    expect(levelsWithin('advanced')).toEqual(['intermediate', 'advanced']);
  });

  it('range 0이면 같은 레벨만', () => {
    expect(levelsWithin('intermediate', 0)).toEqual(['intermediate']);
  });

  it('PRD 한글 단계와 1:1로 대응한다', () => {
    expect(TEAM_LEVEL_LABELS).toEqual({
      beginner: '입문',
      novice: '초급',
      intermediate: '중급',
      advanced: '상급',
    });
  });

  it('이전 데이터 모델 값 amateur는 유효하지 않다', () => {
    expect(isTeamLevel('amateur')).toBe(false);
    expect(isTeamLevel('novice')).toBe(true);
  });
});
