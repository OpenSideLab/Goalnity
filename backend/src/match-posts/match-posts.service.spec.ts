import { NotFoundException } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { PrismaService } from '../prisma/prisma.service';
import { MatchPostsService } from './match-posts.service';

describe('MatchPostsService', () => {
  const prisma = {
    matchPost: {
      findMany: jest.fn<
        Promise<unknown[]>,
        [{ where: Record<string, unknown> }]
      >(),
      findUnique: jest.fn<Promise<unknown>, [unknown]>(),
    },
  };
  let service: MatchPostsService;

  beforeEach(async () => {
    jest.resetAllMocks();
    const moduleRef = await Test.createTestingModule({
      providers: [
        MatchPostsService,
        { provide: PrismaService, useValue: prisma },
      ],
    }).compile();
    service = moduleRef.get(MatchPostsService);
  });

  it('매칭 보드는 열린·미만료 공고를 ±1 레벨로 거른다', async () => {
    prisma.matchPost.findMany.mockResolvedValue([]);
    const now = new Date('2026-12-18T00:00:00Z');

    await service.findBoard({ level: 'intermediate', format: 'F5V5' }, now);

    const args = prisma.matchPost.findMany.mock.calls[0][0];
    expect(args.where).toMatchObject({
      status: 'open',
      expiresAt: { gt: now },
      format: 'F5V5',
      team: { level: { in: ['novice', 'intermediate', 'advanced'] } },
    });
  });

  it('레벨을 주지 않으면 팀 조건을 걸지 않는다', async () => {
    prisma.matchPost.findMany.mockResolvedValue([]);
    await service.findBoard({});
    expect(
      prisma.matchPost.findMany.mock.calls[0][0].where.team,
    ).toBeUndefined();
  });

  it('응답의 경기 방식은 PRD 표기로 돌려준다', async () => {
    prisma.matchPost.findMany.mockResolvedValue([{ id: 'p1', format: 'F7V7' }]);
    await expect(service.findBoard({})).resolves.toEqual([
      { id: 'p1', format: '7v7' },
    ]);
  });

  it('없는 공고는 404', async () => {
    prisma.matchPost.findUnique.mockResolvedValue(null);
    await expect(service.findOne('x')).rejects.toBeInstanceOf(
      NotFoundException,
    );
  });
});
