import { BadRequestException } from '@nestjs/common';

/** "YYYY-MM-DD" 쿼리 값을 Date(@db.Date 비교용)로 변환 */
export function parseDateParam(value: string, name = 'date'): Date {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) {
    throw new BadRequestException(`${name}는 YYYY-MM-DD 형식이어야 합니다.`);
  }
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) {
    throw new BadRequestException(`${name}가 올바른 날짜가 아닙니다.`);
  }
  return date;
}
