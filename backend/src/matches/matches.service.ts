import {
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { toApiMatchFormat } from '../common/match-format';
import { levelsWithin } from '../common/team-level';
import { TeamLevel } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';

export interface TeamSearchQuery {
  level?: TeamLevel;
  levelRange?: number;
  region?: string;
}

@Injectable()
export class MatchesService {
  constructor(private readonly prisma: PrismaService) {}

  /** 다이렉트 매칭용 팀 검색 (레벨 ±range, 지역) */
  searchTeams(query: TeamSearchQuery) {
    return this.prisma.team.findMany({
      where: {
        level: query.level
          ? { in: levelsWithin(query.level, query.levelRange ?? 1) }
          : undefined,
        region: query.region ? { contains: query.region } : undefined,
      },
      orderBy: { points: 'desc' },
      take: 50,
    });
  }

  async findOne(id: string) {
    const match = await this.prisma.match.findUnique({
      where: { id },
      include: {
        homeTeam: true,
        awayTeam: true,
        venue: true,
        result: true,
        goals: true,
      },
    });
    if (!match) throw new NotFoundException('매치를 찾을 수 없습니다.');
    return { ...match, format: toApiMatchFormat(match.format) };
  }

  // TODO: 인증 도입 후 구현
  getInvite(): never {
    throw new NotImplementedException();
  }

  join(): never {
    throw new NotImplementedException();
  }

  // TODO: autoConfirmAt = 입력 시각 + 6시간, 확정 시 팀·선수 통계 갱신
  submitResult(): never {
    throw new NotImplementedException();
  }

  confirmResult(): never {
    throw new NotImplementedException();
  }
}
