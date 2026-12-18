import { MatchFormat } from '../generated/prisma/enums';

/** API·PRD 표기("5v5")와 Prisma enum(F5V5) 사이 변환 */
export type ApiMatchFormat = '5v5' | '7v7' | '11v11';

const TO_API: Record<MatchFormat, ApiMatchFormat> = {
  F5V5: '5v5',
  F7V7: '7v7',
  F11V11: '11v11',
};

const FROM_API: Record<ApiMatchFormat, MatchFormat> = {
  '5v5': MatchFormat.F5V5,
  '7v7': MatchFormat.F7V7,
  '11v11': MatchFormat.F11V11,
};

export function toApiMatchFormat(format: MatchFormat): ApiMatchFormat {
  return TO_API[format];
}

export function fromApiMatchFormat(value: string): MatchFormat | undefined {
  return FROM_API[value as ApiMatchFormat];
}
