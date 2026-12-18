import { fromApiMatchFormat, toApiMatchFormat } from './match-format';

describe('match-format', () => {
  it('API 표기와 enum을 서로 변환한다', () => {
    expect(fromApiMatchFormat('7v7')).toBe('F7V7');
    expect(toApiMatchFormat('F11V11')).toBe('11v11');
  });

  it('모르는 값은 undefined', () => {
    expect(fromApiMatchFormat('6v6')).toBeUndefined();
  });
});
