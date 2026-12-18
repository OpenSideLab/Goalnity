import {
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { TeamsService } from './teams.service';

@Controller('teams')
export class TeamsController {
  constructor(private readonly teams: TeamsService) {}

  /** POST /api/teams — 팀 등록 (필수: 팀명, 레벨) */
  @Post()
  create() {
    return this.teams.create();
  }

  /** GET /api/teams/:id — 팀 프로필 + 통계 */
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.teams.findOne(id);
  }

  /** PUT /api/teams/:id — 팀 정보 수정 */
  @Put(':id')
  update() {
    return this.teams.update();
  }

  /** POST /api/teams/:id/players — 선수 추가 (필수: 이름) */
  @Post(':id/players')
  addPlayer() {
    return this.teams.addPlayer();
  }

  /** DELETE /api/teams/:id/players/:pid — 선수 삭제 */
  @Delete(':id/players/:pid')
  removePlayer() {
    return this.teams.removePlayer();
  }
}
