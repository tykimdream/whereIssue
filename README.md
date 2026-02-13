# 📍 WhereIssue

> **요즘 뜨는 상품, 어디서 살 수 있을까?**

트렌디 간식·상품의 카페 및 소상공인 매장 재고를 크라우드소싱 제보 기반으로 실시간 추적하는 풀스택 서비스입니다.
두쫀쿠, 탕후루 같은 인기 상품이 내 주변 어느 매장에 있는지 한눈에 확인하고 직접 제보할 수 있습니다.

---

## ✨ 주요 기능

| 기능 | 설명 |
|------|------|
| 🔍 **상품·매장 검색** | 페이지네이션과 검색 기능을 통해 원하는 상품과 매장을 빠르게 탐색 |
| 📢 **실시간 재고 제보** | 재고 상태(있음/없음)와 수량(많음/적음)을 직접 제보 |
| 🔥 **트렌딩 상품** | 지금 가장 핫한 상품을 한눈에 확인 |
| 🔐 **소셜 로그인** | 카카오 OAuth를 통한 간편 로그인 (next-auth v5) |
| 🏅 **게이미피케이션** | 배지 시스템과 연속 제보 스트릭으로 참여 동기 부여 |
| 🗺️ **매장 지도** | Leaflet 기반 매장 위치 표시 + 네이버 지도 길찾기 연동 |
| 👤 **마이페이지** | 프로필, 활동 통계, 획득 배지, 제보 이력 조회 |

---

## 🏗️ 시스템 아키텍처

```mermaid
graph TB
    subgraph Client["🖥️ Client (Next.js 16)"]
        APP[App Router + React 19]
        TQ[TanStack Query]
        AUTH_C[next-auth v5 Client]
        MAP[Leaflet Map]
    end

    subgraph API["⚙️ API Server (NestJS 11)"]
        CTRL[Controllers]
        SVC[Services]
        GUARD[JWT Guard + Passport]
        THROTTLE[ThrottlerModule]
    end

    subgraph DB["🗄️ Database"]
        PG[(PostgreSQL 16)]
        PRISMA[Prisma 7.3 ORM]
    end

    subgraph External["🌐 External Services"]
        KAKAO[Kakao OAuth]
        OSM[OpenStreetMap Tiles]
        NAVER[네이버 지도 링크]
    end

    APP -->|API 요청| TQ
    TQ -->|HTTP /api/*| CTRL
    CTRL --> GUARD
    GUARD --> SVC
    SVC --> PRISMA
    PRISMA --> PG

    AUTH_C -->|OAuth 2.0| KAKAO
    KAKAO -->|인증 콜백| AUTH_C
    AUTH_C -->|JWT 발급| GUARD

    MAP -->|타일 로드| OSM
    MAP -->|길찾기 링크| NAVER

    style Client fill:#e0f2fe,stroke:#0284c7,color:#0c4a6e
    style API fill:#fef3c7,stroke:#d97706,color:#78350f
    style DB fill:#dcfce7,stroke:#16a34a,color:#14532d
    style External fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

---

## 🛠️ 기술 스택

### Frontend

![Next.js](https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack_Query-5-FF4154?style=flat-square&logo=reactquery&logoColor=white)
![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-Radix-000000?style=flat-square&logo=radixui&logoColor=white)
![Leaflet](https://img.shields.io/badge/Leaflet-Map-199900?style=flat-square&logo=leaflet&logoColor=white)

### Backend

![NestJS](https://img.shields.io/badge/NestJS-11-E0234E?style=flat-square&logo=nestjs&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-7.3-2D3748?style=flat-square&logo=prisma&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?style=flat-square&logo=postgresql&logoColor=white)
![Passport](https://img.shields.io/badge/Passport-JWT-34E27A?style=flat-square&logo=passport&logoColor=white)

### Infra & Tools

![Docker](https://img.shields.io/badge/Docker-Compose-2496ED?style=flat-square&logo=docker&logoColor=white)
![ESLint](https://img.shields.io/badge/ESLint-9-4B32C3?style=flat-square&logo=eslint&logoColor=white)
![Prettier](https://img.shields.io/badge/Prettier-3-F7B93E?style=flat-square&logo=prettier&logoColor=black)

---

## 📁 프로젝트 구조

```
WhereIssue/
├── frontend/                    # Next.js 16 프론트엔드
│   └── src/
│       ├── app/                 # App Router 페이지
│       │   ├── page.tsx         #   홈 (트렌딩 + 최근 제보)
│       │   ├── products/        #   상품 목록 / 상세
│       │   ├── stores/          #   매장 목록 / 상세
│       │   ├── report/          #   재고 제보
│       │   ├── mypage/          #   마이페이지
│       │   ├── chat/            #   채팅
│       │   └── api/             #   next-auth API Routes
│       ├── components/          # 재사용 UI 컴포넌트
│       │   ├── ui/              #   shadcn/ui 기본 컴포넌트
│       │   ├── product-card.tsx #   상품 카드
│       │   ├── store-card.tsx   #   매장 카드
│       │   ├── store-map.tsx    #   Leaflet 지도
│       │   ├── report-form.tsx  #   제보 폼
│       │   ├── badge-card.tsx   #   배지 카드
│       │   └── ...
│       ├── hooks/               # 커스텀 훅 (TanStack Query)
│       ├── lib/                 # 유틸리티 (API 클라이언트, 인증 등)
│       └── providers/           # Context Providers
│
├── backend/                     # NestJS 11 백엔드
│   ├── prisma/
│   │   ├── schema.prisma        #   DB 스키마 정의
│   │   ├── migrations/          #   마이그레이션 이력
│   │   └── seed.ts              #   시드 데이터
│   └── src/
│       ├── auth/                #   인증 (Kakao OAuth, JWT)
│       ├── products/            #   상품 CRUD
│       ├── stores/              #   매장 CRUD
│       ├── reports/             #   제보 CRUD
│       ├── users/               #   사용자 관리
│       ├── gamification/        #   배지 & 스트릭
│       ├── prisma/              #   Prisma 서비스
│       └── common/              #   공통 유틸, Guard, DTO
│
├── docker-compose.yml           # 로컬 PostgreSQL 컨테이너
└── package.json                 # 루트 스크립트 (모노레포)
```

---

## 🚀 시작하기

### 사전 요구사항

- **Node.js** 20 이상
- **Docker Desktop** (PostgreSQL 컨테이너용)
- **npm** (패키지 매니저)

### 1. 저장소 클론

```bash
git clone https://github.com/your-username/WhereIssue.git
cd WhereIssue
```

### 2. 의존성 설치

```bash
# 프론트엔드
cd frontend && npm install && cd ..

# 백엔드
cd backend && npm install && cd ..
```

### 3. 환경변수 설정

```bash
cp backend/.env.example backend/.env
```

`backend/.env` 파일을 열어 필요한 값을 설정합니다:

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/whereissue?schema=public"
PORT=4000
FRONTEND_URL="http://localhost:3000"
```

> 카카오 로그인을 사용하려면 [Kakao Developers](https://developers.kakao.com/)에서 애플리케이션을 등록하고 관련 키를 환경변수에 추가하세요.

### 4. 데이터베이스 설정

```bash
# PostgreSQL 컨테이너 실행
npm run db:up

# Prisma 클라이언트 생성
npm run prisma:generate

# 데이터베이스 마이그레이션
npm run prisma:migrate
```

### 5. 개발 서버 실행

```bash
# 백엔드 (http://localhost:4000)
npm run dev:backend

# 프론트엔드 (http://localhost:3000) — 별도 터미널에서 실행
npm run dev:frontend
```

### 헬스체크

```
http://localhost:4000/health        # 서버 상태
http://localhost:4000/health?db=1   # DB 연결 포함
```

---

## 📱 화면 구성

| 페이지 | 경로 | 설명 |
|--------|------|------|
| **홈** | `/` | 트렌딩 상품, 최근 제보 피드 |
| **상품 목록** | `/products` | 상품 검색, 필터링, 페이지네이션 |
| **상품 상세** | `/products/[slug]` | 상품 정보, 매장별 재고 현황, 제보 이력 |
| **매장 목록** | `/stores` | 매장 검색, 카드형 목록 |
| **매장 상세** | `/stores/[slug]` | 매장 정보, 지도, 상품 재고 현황 |
| **재고 제보** | `/report` | 재고 상태 제보 폼 (상품·매장 선택, 상태·수량 입력) |
| **마이페이지** | `/mypage` | 프로필, 제보 통계, 배지 컬렉션, 스트릭 현황 |

---

## 🗄️ 데이터 모델

```mermaid
erDiagram
    User ||--o{ Report : "제보"
    User ||--o{ UserBadge : "획득"
    User ||--o| UserStreak : "스트릭"
    Product ||--o{ StoreProduct : "입점"
    Store ||--o{ StoreProduct : "보유"
    StoreProduct ||--o{ Report : "대상"
    Badge ||--o{ UserBadge : "부여"
    Product ||--o{ Report : "관련"
    Store ||--o{ Report : "관련"

    User {
        string id PK
        string email
        string nickname
        string profileImage
        enum provider
        enum role
    }

    Product {
        string id PK
        string name
        string slug UK
        string category
        boolean isTrending
    }

    Store {
        string id PK
        string name
        string slug UK
        string address
        float latitude
        float longitude
    }

    StoreProduct {
        string id PK
        enum status
        datetime lastReportedAt
    }

    Report {
        string id PK
        enum status
        enum quantity
        string comment
        datetime createdAt
    }

    Badge {
        string id PK
        string code UK
        string name
        int threshold
    }
```

---

## 🗺️ 로드맵

- [x] **Phase 1 — MVP**: 스키마 설계, 상품/매장/제보 API, 프론트엔드 6개 페이지, 시드 데이터
- [x] **Phase 2 — 인증 & 게이미피케이션**: 카카오 소셜 로그인, 배지 시스템, 연속 제보 스트릭
- [x] **Phase 2.5 — 지도 연동**: Leaflet 임베드 지도, 네이버 지도 길찾기 링크
- [ ] **Phase 3 — 지도 고도화 & 수익화**: 주변 매장 탐색 (위치 기반), 카카오맵 API 연동, Google AdSense 광고 삽입
- [ ] **Phase 4 — 고도화**: 알림 기능 (재입고 알림), 상품 리뷰/평점, 매장 즐겨찾기, PWA 지원

---

## 📄 라이선스

이 프로젝트는 [MIT License](LICENSE) 하에 배포됩니다.
