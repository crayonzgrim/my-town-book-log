# Frontend Development Skill

프론트엔드 코드를 직접 작성하는 스킬. 이 스킬이 활성화되면 Claude는 완성된 코드를 제공한다.

## UI 컴포넌트 가이드라인

### shadcn/ui (기본 컴포넌트)
- Button, Input, Card, Dialog, Sheet, Toast 등 기본 UI에 사용
- `@repo/ui` 패키지에 설치하여 앱 간 공유
- 커스터마이징은 Tailwind CSS로 수행
- 테마 변수는 CSS variables 활용

### Aceternity UI (인터랙션/애니메이션)
- Hero 섹션, 카드 호버 효과, 스크롤 애니메이션 등에 사용
- 성능에 주의: `framer-motion` 의존성 관리
- 핵심 페이지에만 선택적으로 적용 (과도한 애니메이션 지양)

## Tailwind CSS 컨벤션

### 클래스 순서
```
layout(flex, grid) → position → sizing(w, h) → spacing(m, p) → typography → visual(bg, border, shadow) → interactive(hover, focus)
```

### 반응형 브레이크포인트
```
base: 0px~     (모바일, 기본)
sm:   640px~   (큰 모바일)
md:   768px~   (태블릿)
lg:   1024px~  (데스크톱)
xl:   1280px~  (와이드)
```

### 자주 쓰는 패턴
```tsx
// 반응형 그리드
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

// 반응형 패딩
<div className="px-4 sm:px-6 lg:px-8">

// 반응형 텍스트
<h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">
```

## 반응형 디자인 (Mobile-First)

### 레이아웃 전략
- **모바일**: 단일 컬럼, Bottom Tab Navigation
- **태블릿**: 2컬럼 그리드, 사이드바 옵션
- **데스크톱**: 3컬럼 그리드, Header Navigation + 사이드바

### 네비게이션
- 모바일: Bottom Tab Bar (Home, Categories, Search, My Library)
- 데스크톱: Top Header with 사이드 패널

## PWA 체크리스트

- [ ] `manifest.json` 설정 (앱 이름, 아이콘, 테마 색상)
- [ ] Service Worker 등록 (`next-pwa` 또는 커스텀)
- [ ] 오프라인 폴백 페이지
- [ ] 앱 아이콘 세트 (192x192, 512x512)
- [ ] `<meta name="theme-color">` 설정
- [ ] Lighthouse PWA 점수 확인

## i18n 구현 패턴

### next-intl 사용
```
apps/web/
├── messages/
│   ├── ko.json
│   └── en.json
├── i18n/
│   ├── request.ts
│   └── routing.ts
└── app/
    └── [locale]/
        ├── layout.tsx
        └── page.tsx
```

### 번역 키 네이밍
```json
{
  "common": {
    "save": "저장",
    "cancel": "취소"
  },
  "book": {
    "title": "제목",
    "author": "저자",
    "status": {
      "want_to_read": "읽고 싶은",
      "reading": "읽는 중",
      "read": "완독"
    }
  }
}
```

## 컴포넌트 작성 템플릿

```tsx
// 서버 컴포넌트 (기본)
interface BookCardProps {
  title: string;
  author: string;
  coverUrl: string;
}

export function BookCard({ title, author, coverUrl }: BookCardProps) {
  return (
    <div className="flex flex-col rounded-lg border bg-card p-4 shadow-sm">
      {/* ... */}
    </div>
  );
}
```

```tsx
// 클라이언트 컴포넌트 (상태/이벤트 필요시)
'use client';

import { useState } from 'react';

export function BookRating({ bookId }: { bookId: string }) {
  const [rating, setRating] = useState(0);
  // ...
}
```
