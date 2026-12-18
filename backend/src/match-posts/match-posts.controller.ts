import {
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import { parseDateParam } from '../common/date';
import { fromApiMatchFormat } from '../common/match-format';
import { isTeamLevel } from '../common/team-level';
import { MatchPostsService } from './match-posts.service';

/** 공개 매칭 공고 (FR-03 방식 A, 주요 플로우) */
@Controller('match-posts')
export class MatchPostsController {
  constructor(private readonly posts: MatchPostsService) {}

  /** GET /api/match-posts — 매칭 보드 (필터: level, levelRange, date, format) */
  @Get()
  findBoard(
    @Query('level') level?: string,
    @Query('levelRange') levelRange?: string,
    @Query('date') date?: string,
    @Query('format') format?: string,
  ) {
    return this.posts.findBoard({
      level: isTeamLevel(level) ? level : undefined,
      levelRange: levelRange ? Number(levelRange) : undefined,
      date: date ? parseDateParam(date) : undefined,
      format: format ? fromApiMatchFormat(format) : undefined,
    });
  }

  /** POST /api/match-posts — 공고 등록 (필수: 날짜, 경기 방식) */
  @Post()
  create() {
    return this.posts.create();
  }

  /** GET /api/match-posts/:id — 공고 상세 */
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.posts.findOne(id);
  }

  /** DELETE /api/match-posts/:id — 공고 취소 (등록 팀 매니저) */
  @Delete(':id')
  cancel() {
    return this.posts.cancel();
  }

  /** POST /api/match-posts/:id/applications — 공고에 매칭 신청 */
  @Post(':id/applications')
  apply() {
    return this.posts.apply();
  }

  /** GET /api/match-posts/:id/applications — 신청 팀 목록 (등록 팀 매니저) */
  @Get(':id/applications')
  findApplications() {
    return this.posts.findApplications();
  }

  /** PUT /api/match-posts/:id/applications/:applicationId/accept — 신청 수락, 매치 확정 */
  @Put(':id/applications/:applicationId/accept')
  acceptApplication() {
    return this.posts.acceptApplication();
  }
}
