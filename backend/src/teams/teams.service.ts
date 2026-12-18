import {
  Injectable,
  NotFoundException,
  NotImplementedException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TeamsService {
  constructor(private readonly prisma: PrismaService) {}

  async findOne(id: string) {
    const team = await this.prisma.team.findUnique({
      where: { id },
      include: { players: true },
    });
    if (!team) throw new NotFoundException('팀을 찾을 수 없습니다.');
    return team;
  }

  // TODO: 인증 도입 후 구현 (요청자 = 팀 매니저, 팀 고유번호 발급)
  create(): never {
    throw new NotImplementedException();
  }

  update(): never {
    throw new NotImplementedException();
  }

  addPlayer(): never {
    throw new NotImplementedException();
  }

  removePlayer(): never {
    throw new NotImplementedException();
  }
}
