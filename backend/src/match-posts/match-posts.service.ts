import {
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { toApiMatchFormat } from '../common/match-format';
import { levelsWithin } from '../common/team-level';
import { MatchFormat, TeamLevel } from '../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';

export interface MatchPostBoardQuery {
  /** 기준 레벨. 지정 시 ±levelRange 레벨 팀의 공고만 */
  level?: TeamLevel;
  levelRange?: number;
  date?: Date;
  format?: MatchFormat;
}

@Injectable()
export class MatchPostsService {
  constructor(private readonly prisma: PrismaService) {}

  /** 매칭 보드: 열려 있고 만료되지 않은 공고 */
  async findBoard(query: MatchPostBoardQuery, now = new Date()) {
    const posts = await this.prisma.matchPost.findMany({
      where: {
        status: 'open',
        expiresAt: { gt: now },
        date: query.date,
        format: query.format,
        team: query.level
          ? { level: { in: levelsWithin(query.level, query.levelRange ?? 1) } }
          : undefined,
      },
      include: { team: true, preferredVenue: true },
      orderBy: [{ date: 'asc' }, { createdAt: 'desc' }],
    });
    return posts.map(withApiFormat);
  }

  async findOne(id: string) {
    const post = await this.prisma.matchPost.findUnique({
      where: { id },
      include: { team: true, preferredVenue: true },
    });
    if (!post) throw new NotFoundException('매칭 공고를 찾을 수 없습니다.');
    return withApiFormat(post);
  }

  // TODO: 인증 도입 후 구현. expiresAt = 등록 시각 + 24시간
  create(): never {
    throw new NotImplementedException();
  }

  cancel(): never {
    throw new NotImplementedException();
  }

  apply(): never {
    throw new NotImplementedException();
  }

  findApplications(): never {
    throw new NotImplementedException();
  }

  // TODO: 한 트랜잭션에서 신청 수락 → 나머지 신청 rejected → Match·MatchInvite 생성 → 공고 matched
  acceptApplication(): never {
    throw new NotImplementedException();
  }
}

/** 응답의 format을 PRD 표기("5v5")로 바꾼다 */
function withApiFormat<T extends { format: MatchFormat }>(post: T) {
  return { ...post, format: toApiMatchFormat(post.format) };
}
