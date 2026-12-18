import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { isTeamLevel } from '../common/team-level';
import { MatchesService } from './matches.service';

@Controller('matches')
export class MatchesController {
  constructor(private readonly matches: MatchesService) {}

  /** GET /api/matches/search — 조건별 매칭 가능 팀 검색 (:id 라우트보다 먼저 선언) */
  @Get('search')
  searchTeams(
    @Query('level') level?: string,
    @Query('levelRange') levelRange?: string,
    @Query('region') region?: string,
  ) {
    return this.matches.searchTeams({
      level: isTeamLevel(level) ? level : undefined,
      levelRange: levelRange ? Number(levelRange) : undefined,
      region,
    });
  }

  /** GET /api/matches/:id — 매치 상세 */
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.matches.findOne(id);
  }

  /** GET /api/matches/:id/invite — 경기 초대 링크 조회 */
  @Get(':id/invite')
  getInvite() {
    return this.matches.getInvite();
  }

  /** POST /api/matches/:id/join — 초대 링크로 경기 참여 등록 */
  @Post(':id/join')
  join() {
    return this.matches.join();
  }

  /** PUT /api/matches/:id/result — 경기 결과 입력 (스코어 필수) */
  @Put(':id/result')
  submitResult() {
    return this.matches.submitResult();
  }

  /** PUT /api/matches/:id/confirm — 결과 확인 (맞음/다름) */
  @Put(':id/confirm')
  confirmResult() {
    return this.matches.confirmResult();
  }
}
