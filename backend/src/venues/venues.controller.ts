import { Controller, Get, Param, ParseUUIDPipe, Query } from '@nestjs/common';
import { parseDateParam } from '../common/date';
import { VenueType } from '../generated/prisma/enums';
import { VenuesService } from './venues.service';

@Controller('venues')
export class VenuesController {
  constructor(private readonly venues: VenuesService) {}

  /** GET /api/venues — 구장 목록 (필터: 지역, 유형, 실내 여부) */
  @Get()
  findAll(
    @Query('region') region?: string,
    @Query('type') type?: string,
    @Query('indoor') indoor?: string,
  ) {
    return this.venues.findAll({
      region,
      type:
        type === 'futsal' || type === 'soccer'
          ? (type as VenueType)
          : undefined,
      indoor: indoor === undefined ? undefined : indoor === 'true',
    });
  }

  /** GET /api/venues/:id — 구장 상세 + 공식 예약 페이지 URL */
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.venues.findOne(id);
  }

  /** GET /api/venues/:id/availability?date=YYYY-MM-DD — 동기화된 대관 현황 */
  @Get(':id/availability')
  findAvailability(
    @Param('id', ParseUUIDPipe) id: string,
    @Query('date') date: string,
  ) {
    return this.venues.findAvailability(id, parseDateParam(date ?? ''));
  }
}
