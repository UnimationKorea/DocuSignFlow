# EduCore Platform

> 확장 가능하고 안전한 교육용 액티비티 플랫폼

EduCore는 Core-Template 아키텍처를 기반으로 구축된 교육용 액티비티 관리 시스템입니다. 교사는 다양한 학습 활동을 생성하고 관리할 수 있으며, 템플릿 기반 시스템을 통해 새로운 활동 유형을 쉽게 추가할 수 있습니다.

## 🌟 주요 기능

### 교사 콘솔
- **템플릿 관리**: 활동 템플릿 업로드, 편집, 배포
- **액티비티 생성**: 템플릿 기반 학습 활동 생성 및 관리
- **A/B 실험**: 교육 효과 측정을 위한 실험 설정
- **진단 대시보드**: 성능 모니터링 및 분석

### 보안 및 격리
- **샌드박스 환경**: iframe을 통한 템플릿 격리 실행
- **PostMessage 통신**: 안전한 Core-Template 간 통신
- **CSP 정책**: 개발/프로덕션 환경별 보안 정책
- **Origin 검증**: 모든 메시지에 대한 출처 확인

### 리소스 관리
- **Google Drive 연동**: 동적 리소스 관리
- **버전 기반 캐싱**: 자동 캐시 무효화
- **TTL 관리**: 1시간 캐시 유지 시간

## 🚀 기술 스택

### Frontend
- **React 18** + **TypeScript** - 타입 안전한 UI 개발
- **Vite** - 빠른 개발 서버 및 빌드
- **TanStack Query** - 서버 상태 관리
- **Shadcn/ui** + **Radix UI** - 접근성 좋은 UI 컴포넌트
- **Tailwind CSS** - 유틸리티 우선 스타일링
- **Wouter** - 경량 클라이언트 라우팅

### Backend
- **Express.js** - Node.js 웹 프레임워크
- **TypeScript** - 타입 안전한 서버 개발
- **Drizzle ORM** - PostgreSQL ORM
- **Neon Serverless** - 서버리스 PostgreSQL

### 개발 도구
- **ESBuild** - 프로덕션 빌드
- **Drizzle Kit** - 데이터베이스 마이그레이션
- **Zod** - 런타임 타입 검증

## 📦 시작하기

### 필수 요구사항
- Node.js 20.x 이상
- PostgreSQL (Neon Serverless 권장)

### 설치

```bash
# 의존성 설치
npm install

# 환경 변수 설정
# .env 파일에 다음 변수 추가:
# - DATABASE_URL: PostgreSQL 연결 문자열
# - SESSION_SECRET: 세션 암호화 키
# - Google Drive API 키 (선택사항)

# 개발 서버 실행
npm run dev
```

서버는 `http://localhost:5000`에서 실행됩니다.

## 📁 프로젝트 구조

```
educore-platform/
├── client/                    # 프론트엔드 소스
│   ├── src/
│   │   ├── components/       # React 컴포넌트
│   │   │   ├── ui/          # Shadcn UI 컴포넌트
│   │   │   ├── activity-card.tsx
│   │   │   ├── template-sandbox.tsx
│   │   │   └── ...
│   │   ├── pages/           # 페이지 컴포넌트
│   │   │   ├── activities.tsx
│   │   │   ├── templates.tsx
│   │   │   ├── experiments.tsx
│   │   │   └── diagnostics.tsx
│   │   ├── lib/             # 유틸리티 함수
│   │   └── index.css        # 전역 스타일
│   └── index.html
├── server/                   # 백엔드 소스
│   ├── public/
│   │   └── templates/       # 템플릿 HTML 파일
│   ├── routes.ts            # API 라우트
│   ├── storage.ts           # 데이터 저장소
│   ├── middleware/          # 미들웨어
│   └── services/            # 비즈니스 로직
├── shared/                   # 공유 타입 정의
│   └── schema.ts
└── package.json
```

## 🎯 사용 방법

### 1. 템플릿 업로드
1. Templates 페이지로 이동
2. "Upload Template" 버튼 클릭
3. 템플릿 정보 입력 (ID, 이름, 버전, 번들 URL)
4. 업로드 완료

### 2. 액티비티 생성
1. Activities 페이지로 이동
2. "Create Activity" 버튼 클릭
3. 템플릿 선택 및 활동 정보 입력
4. 생성 완료

### 3. 액티비티 실행
1. Activities 목록에서 원하는 활동 카드 클릭
2. 상세 페이지에서 템플릿이 로드됨
3. 학생은 템플릿과 상호작용하여 학습

## 🔧 개발 가이드

### 새 템플릿 개발

템플릿은 다음 4가지 메서드를 구현해야 합니다:

```javascript
class TemplateSDK {
  // 1. 초기화
  init(context) {
    // 컨텍스트 검증 및 초기화
    return true; // 성공 시
  }

  // 2. 렌더링
  render(container, data) {
    // DOM 업데이트
  }

  // 3. 이벤트 처리
  onEvent(event) {
    // Core로부터 받은 이벤트 처리
  }

  // 4. 정리
  dispose() {
    // 리소스 정리
  }
}
```

### PostMessage 통신

**템플릿 → Core:**
```javascript
window.parent.postMessage({
  type: 'template:ready',
  payload: { templateId: 'my-template', version: '1.0.0' }
}, window.location.origin);
```

**Core → 템플릿:**
```javascript
iframe.contentWindow.postMessage({
  type: 'core:init',
  payload: activityData
}, window.location.origin);
```

### API 엔드포인트

#### Templates
- `GET /api/templates` - 모든 템플릿 조회
- `GET /api/templates/:id` - 특정 템플릿 조회
- `POST /api/templates` - 템플릿 생성
- `PATCH /api/templates/:id` - 템플릿 수정
- `DELETE /api/templates/:id` - 템플릿 삭제

#### Activities
- `GET /api/activities` - 모든 활동 조회
- `GET /api/activities/:id` - 특정 활동 조회
- `POST /api/activities` - 활동 생성
- `PATCH /api/activities/:id` - 활동 수정
- `DELETE /api/activities/:id` - 활동 삭제

#### Experiments
- `GET /api/experiments` - 모든 실험 조회
- `POST /api/experiments` - 실험 생성
- `PATCH /api/experiments/:id` - 실험 수정

#### Diagnostics
- `GET /api/diagnostics` - 진단 데이터 조회
- `GET /api/manifest` - 리소스 매니페스트 조회
- `POST /api/cache/invalidate` - 캐시 무효화

## 🎨 디자인 시스템

### 색상 팔레트
- **Primary**: 교육용 블루 (#2B7DE9)
- **Chart Colors**: 데이터 시각화용 5가지 색상
- **Semantic Colors**: Success, Warning, Error, Info

### 타이포그래피
- **UI**: Inter (시스템 폰트)
- **Learning Content**: Lexend (가독성 최적화)
- **Code**: JetBrains Mono

### 접근성
- WCAG AAA 준수 (7:1 대비)
- 키보드 네비게이션 지원
- 스크린 리더 호환

## 🔒 보안

### CSP (Content Security Policy)
- **개발 환경**: `unsafe-inline`, `unsafe-eval` 허용 (개발 편의성)
- **프로덕션**: 엄격한 CSP 정책 적용

### 템플릿 샌드박스
- iframe sandbox 속성으로 격리
- `allow-scripts allow-same-origin`만 허용
- 상위 window 접근 차단

### Origin 검증
모든 PostMessage 이벤트는 출처를 검증합니다:
```javascript
if (event.origin !== window.location.origin) {
  console.warn("Rejected message from untrusted origin");
  return;
}
```

## 📊 데이터베이스 스키마

### 핵심 테이블

**templates**
- `id`: 템플릿 고유 ID
- `name`: 템플릿 이름
- `version`: 버전 (SemVer)
- `status`: active | beta | draft
- `bundleUrl`: 템플릿 파일 경로
- `contractVersion`: Contract 버전

**activities**
- `id`: 활동 고유 ID
- `templateId`: 사용할 템플릿 ID
- `title`: 활동 제목
- `difficulty`: easy | medium | hard
- `duration`: 소요 시간 (분)
- `data`: 템플릿별 데이터 (JSON)

**experiments**
- `id`: 실험 고유 ID
- `name`: 실험 이름
- `enabled`: 활성화 여부
- `confidence`: 신뢰도 점수
- `variants`: 실험 변형 목록 (JSON)

**attempts**
- `id`: 시도 고유 ID
- `activityId`: 활동 ID
- `userId`: 사용자 ID
- `score`: 점수
- `completed`: 완료 여부
- `startedAt`: 시작 시간
- `completedAt`: 완료 시간

## 🚢 배포

### 프로덕션 빌드

```bash
# 프론트엔드 빌드
npm run build

# 프로덕션 서버 실행
npm start
```

### 환경 변수

필수 환경 변수:
- `DATABASE_URL`: PostgreSQL 연결 문자열
- `SESSION_SECRET`: 세션 암호화 키
- `PORT`: 서버 포트 (기본값: 5000)

선택 환경 변수:
- Google Drive API 관련 키

## 📝 라이선스

이 프로젝트는 교육 목적으로 개발되었습니다.

## 🤝 기여

이슈 및 풀 리퀘스트를 환영합니다!

## 📧 문의

프로젝트 관련 문의사항이 있으시면 이슈를 등록해주세요.

---

**Built with ❤️ for Education**
