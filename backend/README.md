# Goalnity Backend

NestJS 11 + Prisma 7 + PostgreSQL. 데이터 모델은 [`docs/PRD.md`](../docs/PRD.md) 9장 기준입니다.

## 로컬 실행

```bash
npm install                 # postinstall에서 Prisma Client 생성 (src/generated/prisma)
cp .env.example .env        # DATABASE_URL 설정
docker compose up -d db     # 로컬 PostgreSQL 16
npm run prisma:migrate      # 마이그레이션 적용 (prisma migrate dev)
npm run start:dev           # http://localhost:3000/api
```

운영 배포 시에는 `npm run prisma:deploy`(prisma migrate deploy)로 마이그레이션을 적용합니다.

## 구조

| 경로 | 내용 |
|------|------|
| `prisma/schema.prisma` | DB 스키마. `[추정]` 주석은 PRD에 없어 임의로 정한 부분 |
| `prisma/migrations/` | SQL 마이그레이션 |
| `src/prisma/` | 전역 `PrismaService` |
| `src/venues/` | 구장 목록·상세·대관 현황 |
| `src/teams/` | 팀·선수 |
| `src/match-posts/` | 공개 매칭 공고와 신청 (주요 플로우) |
| `src/match-requests/` | 다이렉트 매칭 요청 |
| `src/matches/` | 팀 검색, 매치 상세, 초대 링크, 결과 입력·확인 |
| `src/common/` | 팀 레벨(±1 범위), 경기 방식 표기 변환 등 |

조회 API는 Prisma로 동작하고, 쓰기 API는 인증 도입 전이라 `501 Not Implemented`를 돌려줍니다.

## 테스트

```bash
npm test           # 단위 테스트 (DB 불필요)
npm run test:e2e
npm run lint
```
