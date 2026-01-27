# WhereIssue

실시간으로 “요즘 뜨는 간식/상품”을 수집·분석해 보여주는 서비스(풀스택) 프로젝트입니다.

## 폴더 구조

- `frontend/`: Next.js + Tailwind (웹)
- `backend/`: NestJS + Prisma (API)
- `docker-compose.yml`: 로컬 PostgreSQL

## 로컬 실행

### 1) DB 실행

```bash
npm run db:up
```

### 2) Prisma 마이그레이션/클라이언트 생성

```bash
npm run prisma:generate
npm run prisma:migrate
```

### 3) 백엔드 실행 (포트 4000)

```bash
npm run dev:backend
```

헬스체크:
- `http://localhost:4000/health`
- DB 체크 포함: `http://localhost:4000/health?db=1`

### 4) 프론트 실행 (포트 3000)

```bash
npm run dev:frontend
```

## 환경변수

- `backend/.env`
  - `DATABASE_URL="postgresql://postgres:postgres@localhost:5432/whereissue?schema=public"`

### 로컬 세팅

```bash
cp backend/.env.example backend/.env
```

### 운영/배포 환경에서의 관리

- **원칙**: `.env`는 커밋하지 않고(현재 `.gitignore`로 차단), 배포 환경의 “환경변수”로 주입한다.
- **배포 예시**
  - **Vercel/Render/Fly.io/Railway**: 대시보드의 Environment Variables에 `DATABASE_URL` 등록
  - **GitHub Actions**: Repository → Settings → Secrets and variables → Actions 에 `DATABASE_URL` 저장 후 workflow에서 사용

## PostgreSQL 연결/접속 방법(로컬)

### 1) Docker로 DB 띄우기(추천)

사전 설치: Docker Desktop

```bash
npm run db:up
```

기본 접속 정보:
- **host**: `localhost`
- **port**: `5432`
- **user**: `postgres`
- **password**: `postgres`
- **database**: `whereissue`

### 2) DB GUI 툴로 접속

아래 중 아무거나 사용하면 된다:
- TablePlus / DBeaver / pgAdmin

새 연결을 만들 때 위 “기본 접속 정보” 그대로 넣으면 접속된다.

