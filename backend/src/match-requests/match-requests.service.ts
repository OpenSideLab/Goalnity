import { Injectable, NotImplementedException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

/** 다이렉트 매칭 요청 (FR-03 방식 B) */
@Injectable()
export class MatchRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  // TODO: 인증 도입 후 구현. expiresAt = 요청 시각 + 24시간
  create(): never {
    throw new NotImplementedException();
  }

  accept(): never {
    throw new NotImplementedException();
  }

  reject(): never {
    throw new NotImplementedException();
  }
}
