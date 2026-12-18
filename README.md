# ⚽ Goalnity

> 축구를 더 쉽게, 함께

## 소개

**Goalnity**는 아마추어 축구 동호인을 위한 팀 매칭 및 구장 현황 안내 통합 플랫폼입니다.
구장 예약 현황을 한눈에 확인하고, 실력이 검증된 상대 팀과 매칭하고, 경기 기록을 쌓아가세요.

구장 예약은 각 지역 공식 예약 채널에서 진행하며, Goalnity는 예약 현황 조회와 공식 예약 페이지 바로가기를 제공합니다.
MVP는 **서울 노원구**에서 시작해 서울 전 자치구, 수도권, 전국으로 확장할 예정입니다.

---

## 주요 기능

### 🏟️ 구장 현황 안내
- 노원구 공설 풋살장·축구장의 날짜·시간대별 예약 가능 현황 조회
- 날짜, 시간대, 구장 유형(풋살/축구), 실내/실외 필터
- 노원구 공식 예약 페이지 바로가기 (앱 내 예약·결제 없음)

### ⚽ 팀 매칭
- 공개 매칭 공고 보드와 특정 팀에게 직접 보내는 다이렉트 매칭
- 레벨 · 날짜 · 경기 방식(5vs5 / 7vs7 / 11vs11) 기반 매칭
- 경기 이력 기반 레벨 자동 조정과 미검증 팀 배지로 실력 속임 방지
- 매치 확정 시 경기 초대 링크 자동 생성

### 📊 경기 기록
- 스코어만 입력하면 상대 팀 확인 후 결과 확정
- 팀 전적(승·무·패, 득실점)과 선수 개인 기록 자동 누적
- 팀 승점, 득점왕, 어시스트 리더보드

### 👥 커뮤니티
- 용병 구인 / 팀원 모집 / 자유게시판 / 장비 거래
- 1:1 DM, 신고 및 차단

> 자동 매칭 추천, 리그·토너먼트, 구장 리뷰, 모바일 앱 등은 이후 버전에서 제공할 예정입니다.
> 자세한 내용은 [PRD](docs/PRD.md)와 [Business Model](docs/BUSINESS_MODEL.md)을 참고하세요.

---

## 시작하기

> 기술 스택 및 환경 설정 방법은 추후 업데이트될 예정입니다.

```bash
# 저장소 클론
git clone https://github.com/OpenSideLab/Goalnity.git
cd Goalnity
```

---

## 프로젝트 구조

```
Goalnity/
├── 📁 backend/       # 서버 & API
├── 📁 frontend/      # 웹 클라이언트
├── 📁 mobile/        # 모바일 앱 (예정)
└── 📁 docs/          # 문서 (PRD, 비즈니스 모델)
```

---

## 개발 흐름

1. `main`에서 새 브랜치를 생성합니다 (`git checkout -b feature/새기능`)
2. 변경사항을 커밋합니다 (`git commit -m 'feat: 새기능 추가'`)
3. 브랜치에 Push 합니다 (`git push origin feature/새기능`)
4. Pull Request를 생성합니다

버그 리포트나 기능 제안은 [Issues](https://github.com/OpenSideLab/Goalnity/issues)를 이용해 주세요.

---

## 저작권

Copyright © OpenSideLab. All rights reserved.

이 저장소의 코드와 문서는 오픈소스 라이선스로 배포되지 않습니다. 허가 없이 복제, 수정, 배포, 상업적으로 이용할 수 없습니다.

---

<div align="center">
  <b>OpenSideLab</b> &nbsp;|&nbsp; Made with ❤️ for football lovers
</div>
