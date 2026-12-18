import { Controller, Post, Put } from '@nestjs/common';
import { MatchRequestsService } from './match-requests.service';

@Controller('match-requests')
export class MatchRequestsController {
  constructor(private readonly requests: MatchRequestsService) {}

  /** POST /api/match-requests — 특정 팀에 매칭 요청 (필수: 날짜, 경기 방식) */
  @Post()
  create() {
    return this.requests.create();
  }

  /** PUT /api/match-requests/:id/accept — 요청 수락, 매치 확정 */
  @Put(':id/accept')
  accept() {
    return this.requests.accept();
  }

  /** PUT /api/match-requests/:id/reject — 요청 거절 */
  @Put(':id/reject')
  reject() {
    return this.requests.reject();
  }
}
