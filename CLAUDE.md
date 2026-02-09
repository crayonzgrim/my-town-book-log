# BookLog - 프로젝트 가이드

## 프로젝트 개요

Goodreads를 벤치마킹한 독서 기록/관리 웹 애플리케이션(PWA).
사용자가 읽은 책을 기록하고, 카테고리별로 정리하며, 독서 그룹 활동을 할 수 있는 서비스.

- **앱 형태**: Web + PWA (Responsive)
- **지원 언어**: 한국어, English (i18n)
- **타겟**: 모바일 퍼스트, 데스크톱 대응

## 기술 스택

| 영역 | 기술 |
|------|------|
| Frontend | Next.js 16 + React 19 + Tailwind CSS + shadcn/ui + Aceternity UI |
| Backend | NestJS 11 |
| Database | PostgreSQL |
| Auth | JWT (NestJS 직접 구현) |
| Deploy | AWS (EC2/ECS) |
| Monorepo | Turborepo + pnpm |
| i18n | next-intl |

## 프로젝트 구조

```
book-log-turbo/
├── apps/
│   ├── web/          # Next.js 프론트엔드
│   └── backend/      # NestJS 백엔드
├── packages/
│   ├── ui/           # 공유 UI 컴포넌트 (shadcn/ui 기반)
│   ├── typescript-config/  # 공유 TS 설정
│   └── eslint-config/      # 공유 ESLint 설정
├── CLAUDE.md         # 이 파일 (프로젝트 지침서)
├── AGENT.md          # Claude 행동 지침
└── turbo.json        # Turborepo 설정
```

## 메뉴 구조

| 메뉴 | 설명 |
|------|------|
| Home | 최근 읽은 책, 추천, 독서 통계 |
| Categories | 장르/카테고리별 책 탐색 |
| Groups | 독서 모임/그룹 활동 |
| Search | 책 검색 (제목, 저자, ISBN) |

## 코딩 컨벤션

### TypeScript
- strict 모드 사용
- `any` 사용 금지, 타입 명시
- interface 우선 (type은 유니온/인터섹션에만)

### Tailwind CSS
- 클래스 순서: layout → sizing → spacing → typography → visual → interactive
  - 예: `flex items-center w-full p-4 text-sm text-gray-700 bg-white hover:bg-gray-50`
- mobile-first 반응형: `base` → `sm` → `md` → `lg` → `xl`

### 파일/폴더 네이밍
- 컴포넌트: PascalCase (`BookCard.tsx`)
- 유틸/훅: camelCase (`useBookSearch.ts`)
- 폴더: kebab-case (`book-detail/`)
- 상수: UPPER_SNAKE_CASE

### 아이콘
- **lucide-react만 사용** (`import { Star, BookCheck, ... } from "lucide-react"`)
- 커스텀 SVG 아이콘 직접 만들지 않기
- `components/icons.tsx`의 기존 커스텀 아이콘은 점진적으로 lucide-react로 교체

### Import 순서
1. React/Next.js
2. 외부 라이브러리
3. 내부 패키지 (`@repo/ui`)
4. 상대 경로

## 개발 순서 원칙

> **프론트엔드 먼저, API/DB 나중에**

1. UI/UX 설계 및 프론트엔드 구현 (mock 데이터 사용)
2. API 인터페이스 정의
3. DB 스키마 설계
4. 백엔드 API 구현
5. 프론트엔드-백엔드 연동
6. 테스트 및 배포

## MVP 범위

### Phase 1 - 기본 UI
- [ ] 홈 화면 레이아웃
- [ ] 네비게이션 (Header/Bottom Tab)
- [ ] 책 카드 컴포넌트
- [ ] 책 상세 페이지

### Phase 2 - 핵심 기능
- [ ] 책 검색 (Open Library API 연동)
- [ ] 독서 상태 관리 (읽고 싶은/읽는 중/완독)
- [ ] 별점 및 리뷰 작성
- [ ] 사용자 서재 (My Library)

### Phase 3 - 소셜 기능
- [ ] 사용자 인증 (회원가입/로그인)
- [ ] 독서 그룹 생성/참여
- [ ] 독서 통계 대시보드

### Phase 4 - 고도화
- [ ] PWA 오프라인 지원
- [ ] i18n (한국어/영어)
- [ ] 알림 시스템
- [ ] AWS 배포

## 커뮤니케이션

- **언어**: 한국어 사용, 기술 용어는 영어 유지
- **설명 스타일**: 간결하고 실용적으로
- **코드 리뷰**: 변경 이유를 항상 설명

## 작업 규칙

- **반복 문제 보고**: 같은 문제가 2번 이상 발생하면 즉시 사용자에게 알리고 함께 해결한다
- **적극적 질문**: 구현 중 어려움이 있거나 선택이 필요하면 맥락이 이해될 때까지 추가 질문한다
- **기존 코드 참고 필수**: 새로운 파일/컴포넌트를 만들 때 반드시 기존 코드를 충분히 읽고, 동일한 패턴과 스타일을 따른다
