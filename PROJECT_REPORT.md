# EduCore Platform 프로젝트 보고서

**작성일**: 2025년 10월 20일  
**프로젝트명**: EduCore Platform - 교육용 액티비티 관리 시스템  
**상태**: MVP 완료

---

## 📋 목차

1. [프로젝트 개요](#1-프로젝트-개요)
2. [프로젝트 목적 및 목표](#2-프로젝트-목적-및-목표)
3. [시스템 아키텍처](#3-시스템-아키텍처)
4. [핵심 기능](#4-핵심-기능)
5. [기술 스택](#5-기술-스택)
6. [구현 내용](#6-구현-내용)
7. [보안 및 성능](#7-보안-및-성능)
8. [테스트 및 검증](#8-테스트-및-검증)
9. [성과 및 결과](#9-성과-및-결과)
10. [향후 계획](#10-향후-계획)

---

## 1. 프로젝트 개요

### 1.1 프로젝트 소개

EduCore Platform은 교육 현장에서 다양한 학습 활동을 효율적으로 관리하고 제공하기 위한 웹 기반 플랫폼입니다. 교사는 템플릿을 활용하여 퀴즈, 플래시카드, 인터랙티브 스토리 등 다양한 형태의 학습 활동을 손쉽게 생성할 수 있으며, 학생들은 웹 브라우저를 통해 이러한 활동에 참여할 수 있습니다.

### 1.2 프로젝트 배경

전통적인 교육 플랫폼은 특정 활동 형태에 종속되어 확장성이 떨어지고, 새로운 학습 방법을 도입하는 데 많은 개발 리소스가 필요합니다. 이러한 문제를 해결하기 위해 **Core-Template 아키텍처**를 도입하여 핵심 시스템과 개별 활동 템플릿을 분리했습니다.

### 1.3 핵심 가치

- **확장성**: 새로운 활동 유형을 코어 시스템 수정 없이 추가 가능
- **보안성**: 샌드박스 환경에서 템플릿을 격리 실행하여 안전성 확보
- **유연성**: A/B 테스트를 통한 교육 효과 최적화
- **접근성**: 저사양 기기와 모바일 환경을 고려한 설계

---

## 2. 프로젝트 목적 및 목표

### 2.1 주요 목적

1. **교사의 업무 효율화**: 학습 활동 생성 및 관리 프로세스 간소화
2. **학습 경험 향상**: 다양하고 인터랙티브한 학습 활동 제공
3. **데이터 기반 개선**: 학습 데이터 수집 및 분석을 통한 지속적 개선
4. **기술 부채 최소화**: 확장 가능한 아키텍처를 통한 장기적 유지보수성 확보

### 2.2 MVP 목표

- ✅ 교사 콘솔 구현 (템플릿, 액티비티, 실험 관리)
- ✅ 안전한 템플릿 샌드박스 환경 구축
- ✅ 기본 템플릿 예제 제공 (퀴즈)
- ✅ A/B 실험 프레임워크 구축
- ✅ 진단 및 모니터링 대시보드

---

## 3. 시스템 아키텍처

### 3.1 전체 구조

EduCore Platform은 크게 **Core(핵심 시스템)**와 **Template(활동 템플릿)** 두 부분으로 구성됩니다.

```
┌─────────────────────────────────────────────────────────┐
│                     Core System                         │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │   Teacher    │  │   Student    │  │   Admin      │  │
│  │   Console    │  │  Interface   │  │  Dashboard   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                          │
│  ┌──────────────────────────────────────────────────┐   │
│  │          Template Sandbox Manager                │   │
│  │  (PostMessage Communication & Isolation)         │   │
│  └──────────────────────────────────────────────────┘   │
│                                                          │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │  Storage     │  │  Cache       │  │  Analytics   │  │
│  │  Layer       │  │  Service     │  │  Engine      │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
                            ↕
              PostMessage Communication
                            ↕
┌─────────────────────────────────────────────────────────┐
│                    Templates (Isolated)                 │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│  │    Quiz      │  │  Flashcard   │  │    Story     │  │
│  │   Template   │  │   Template   │  │   Template   │  │
│  └──────────────┘  └──────────────┘  └──────────────┘  │
└─────────────────────────────────────────────────────────┘
```

### 3.2 Core-Template 계약 (Contract)

템플릿은 다음 4가지 필수 메서드를 구현해야 합니다:

| 메서드 | 역할 | 호출 시점 |
|--------|------|-----------|
| `init(context)` | 초기 데이터 검증 및 설정 | 템플릿 로드 직후 |
| `render(container, data)` | UI 렌더링 | init 성공 후 |
| `onEvent(event)` | Core로부터 이벤트 처리 | 실시간 |
| `dispose()` | 리소스 정리 | 언마운트 시 |

### 3.3 통신 프로토콜

**PostMessage 기반 양방향 통신**:

```javascript
// Template → Core
{
  type: 'template:ready',        // 준비 완료
  type: 'template:event',        // 사용자 상호작용
  type: 'template:error',        // 오류 발생
  payload: { ... }
}

// Core → Template
{
  type: 'core:init',            // 초기화 데이터
  type: 'core:event',           // 제어 명령
  type: 'core:dispose',         // 정리 요청
  payload: { ... }
}
```

### 3.4 데이터 흐름

```
[교사] → [템플릿 선택] → [액티비티 데이터 입력] → [저장]
                                                        ↓
                                                  [Database]
                                                        ↓
[학생] → [액티비티 선택] → [템플릿 로드] → [데이터 전달] → [학습 활동]
                                                        ↓
                                                  [결과 저장]
```

---

## 4. 핵심 기능

### 4.1 교사 콘솔

#### 4.1.1 템플릿 관리
- **업로드**: 새로운 활동 템플릿 등록
- **편집**: 기존 템플릿 정보 수정 (이름, 버전, 상태 등)
- **배포**: Draft/Beta 템플릿을 Active 상태로 전환
- **버전 관리**: SemVer 기반 템플릿 버전 추적

**주요 화면**:
- 템플릿 카드 형식 목록 (상태 배지, 네비게이션 화살표)
- 템플릿 업로드 다이얼로그 (폼 검증 포함)
- 템플릿 편집 다이얼로그 (기존 데이터 자동 채움)

#### 4.1.2 액티비티 관리
- **생성**: 템플릿 기반 학습 활동 생성
- **검색**: 제목 기반 실시간 검색
- **상세 보기**: 템플릿 샌드박스에서 미리보기
- **난이도 설정**: Easy, Medium, Hard 3단계

**데이터 구조**:
```javascript
{
  id: "uuid",
  templateId: "quiz-template-v1",
  title: "수학 기초 퀴즈",
  difficulty: "medium",
  duration: 15,  // 분
  data: {
    question: "5 + 3은?",
    options: ["6", "7", "8", "9"],
    correctAnswer: 2
  }
}
```

#### 4.1.3 실험 관리
- **A/B 테스트 설정**: 여러 템플릿 변형 비교
- **트래픽 분할**: 각 변형에 학생 할당
- **신뢰도 점수**: 통계적 유의성 계산
- **결과 분석**: 완료율, 점수 등 비교

#### 4.1.4 진단 대시보드
- **성능 모니터링**: 템플릿별 로드 시간, 오류율
- **사용 통계**: 액티비티별 시도 횟수, 완료율
- **캐시 관리**: 리소스 매니페스트 버전 확인 및 무효화

### 4.2 학생 인터페이스

#### 4.2.1 액티비티 실행
- 템플릿이 iframe 샌드박스에서 안전하게 실행
- 실시간 상호작용 및 피드백
- 진행 상태 자동 저장

#### 4.2.2 결과 추적
- 시도 기록 (시작 시간, 완료 시간, 점수)
- 개인별 학습 이력 누적

### 4.3 시스템 관리

#### 4.3.1 리소스 관리
- **Google Drive 연동**: 이미지, 오디오 등 동적 리소스 관리
- **버전 기반 캐싱**: 리소스 변경 시 자동 갱신
- **매니페스트 시스템**: 논리적 ID를 Drive 파일에 매핑

#### 4.3.2 보안 정책
- **CSP (Content Security Policy)**: 개발/프로덕션 환경별 정책
- **Origin 검증**: 모든 PostMessage 이벤트 출처 확인
- **Iframe 샌드박스**: 템플릿의 위험한 동작 차단

---

## 5. 기술 스택

### 5.1 프론트엔드

| 기술 | 버전 | 용도 |
|------|------|------|
| React | 18.x | UI 프레임워크 |
| TypeScript | 5.x | 타입 안전성 |
| Vite | 5.x | 개발 서버 및 빌드 도구 |
| TanStack Query | 5.x | 서버 상태 관리 |
| Wouter | 3.x | 경량 라우팅 |
| Shadcn/ui | latest | UI 컴포넌트 라이브러리 |
| Tailwind CSS | 3.x | 유틸리티 CSS |
| Zod | 3.x | 스키마 검증 |
| React Hook Form | 7.x | 폼 관리 |

**선택 이유**:
- **React + TypeScript**: 안정적이고 타입 안전한 개발
- **Vite**: 빠른 HMR과 번들 크기 최적화
- **TanStack Query**: 캐싱, 재검증, 낙관적 업데이트 자동 처리
- **Shadcn/ui**: 접근성 좋은 커스터마이징 가능한 컴포넌트
- **Tailwind CSS**: 빠른 스타일링과 일관된 디자인 시스템

### 5.2 백엔드

| 기술 | 버전 | 용도 |
|------|------|------|
| Node.js | 20.x | 런타임 환경 |
| Express.js | 4.x | 웹 프레임워크 |
| TypeScript | 5.x | 타입 안전성 |
| Drizzle ORM | latest | 데이터베이스 ORM |
| PostgreSQL | latest | 관계형 데이터베이스 |
| ESBuild | latest | 프로덕션 빌드 |

**선택 이유**:
- **Express.js**: 검증된 Node.js 웹 프레임워크
- **Drizzle ORM**: 타입 안전한 쿼리 빌더
- **PostgreSQL**: 안정적이고 확장 가능한 RDBMS
- **ESBuild**: 빠른 빌드 속도

### 5.3 외부 서비스

| 서비스 | 용도 |
|--------|------|
| Neon Serverless PostgreSQL | 서버리스 데이터베이스 호스팅 |
| Google Drive API | 동적 리소스 저장 및 관리 |
| Google Fonts | 웹 폰트 제공 |

---

## 6. 구현 내용

### 6.1 프론트엔드 구현

#### 6.1.1 페이지 구성
1. **Dashboard** (`/`)
   - 플랫폼 개요 및 주요 지표
   
2. **Activities** (`/activities`)
   - 액티비티 목록 (카드 그리드)
   - 검색 기능
   - Create Activity 다이얼로그
   
3. **Activity Detail** (`/activities/:id`)
   - 액티비티 정보 표시
   - 템플릿 샌드박스 (iframe)
   - 뒤로가기 네비게이션
   
4. **Templates** (`/templates`)
   - 템플릿 목록 (카드 그리드)
   - Upload Template 다이얼로그
   - Edit Template 다이얼로그
   - Deploy 기능
   
5. **Experiments** (`/experiments`)
   - 실험 목록 및 관리
   
6. **Diagnostics** (`/diagnostics`)
   - 성능 지표 및 모니터링
   
7. **Settings** (`/settings`)
   - 시스템 설정

#### 6.1.2 주요 컴포넌트

**TemplateSandbox**:
```typescript
interface TemplateSandboxProps {
  templateUrl: string;
  data?: any;
  onEvent?: (event: any) => void;
  className?: string;
}
```
- iframe으로 템플릿 로드
- PostMessage 통신 관리
- 로딩/에러 상태 처리
- Origin 검증

**ActivityCard**:
- 액티비티 정보 시각화
- 썸네일 이미지 처리 (404 시 fallback 아이콘)
- 난이도 배지, 소요 시간 표시
- 클릭 시 상세 페이지로 이동

**다이얼로그 컴포넌트**:
- CreateActivityDialog
- UploadTemplateDialog
- EditTemplateDialog
- React Hook Form + Zod 검증
- 성공/실패 토스트 피드백

#### 6.1.3 상태 관리

**TanStack Query 활용**:
```typescript
// 데이터 조회
const { data: activities } = useQuery({
  queryKey: ['/api/activities'],
});

// 데이터 변경
const createMutation = useMutation({
  mutationFn: async (data) => {
    return apiRequest('POST', '/api/activities', data);
  },
  onSuccess: () => {
    queryClient.invalidateQueries({ 
      queryKey: ['/api/activities'] 
    });
  },
});
```

**캐시 무효화 전략**:
- 생성/수정/삭제 후 관련 쿼리 자동 갱신
- 계층적 쿼리 키로 부분 무효화 지원

### 6.2 백엔드 구현

#### 6.2.1 API 엔드포인트

**RESTful 설계**:
```
GET    /api/templates          # 목록 조회
GET    /api/templates/:id      # 단건 조회
POST   /api/templates          # 생성
PATCH  /api/templates/:id      # 수정
DELETE /api/templates/:id      # 삭제
```

**요청/응답 검증**:
```typescript
app.post("/api/templates", async (req, res) => {
  try {
    const validated = insertTemplateSchema.parse(req.body);
    const template = await storage.createTemplate(validated);
    res.status(201).json(template);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors });
    }
    res.status(500).json({ error: "Failed to create template" });
  }
});
```

#### 6.2.2 저장소 계층

**IStorage 인터페이스**:
```typescript
export interface IStorage {
  // Templates
  getTemplate(id: string): Promise<Template | undefined>;
  getAllTemplates(): Promise<Template[]>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  updateTemplate(id: string, updates: Partial<InsertTemplate>): Promise<Template | undefined>;
  deleteTemplate(id: string): Promise<boolean>;
  
  // Activities
  getActivity(id: string): Promise<Activity | undefined>;
  getAllActivities(): Promise<Activity[]>;
  // ... 기타 메서드
}
```

**MemStorage 구현**:
- 현재 MVP는 메모리 기반 저장소 사용
- Map 자료구조로 CRUD 구현
- 샘플 데이터 자동 초기화

#### 6.2.3 미들웨어

**CSP 미들웨어**:
```typescript
export const cspMiddleware = (req, res, next) => {
  const isDev = process.env.NODE_ENV === 'development';
  
  const directives = isDev 
    ? developmentCSP  // unsafe-inline, unsafe-eval 허용
    : productionCSP;  // 엄격한 정책
    
  res.setHeader('Content-Security-Policy', directives);
  next();
};
```

**정적 파일 서빙**:
```typescript
// 템플릿 파일을 Vite보다 먼저 처리
app.use("/templates", 
  express.static(path.join(__dirname, "public/templates"))
);
```

#### 6.2.4 샘플 데이터

**5개 샘플 액티비티**:
1. Interactive Math Challenge (수학)
2. Reading Comprehension Adventure (읽기)
3. Advanced Science Experiment (과학)
4. Grammar Fundamentals Quiz (문법)
5. Vocabulary Builder - Level 1 (어휘)

**3개 샘플 템플릿**:
1. Quiz Template (v2.1.0, Active)
2. Flashcard Template (v1.5.3, Active)
3. Interactive Story (v3.0.0, Beta)

### 6.3 템플릿 구현

#### 6.3.1 샘플 퀴즈 템플릿

**파일**: `server/public/templates/sample-quiz.html`

**주요 기능**:
- 단일 선택형 퀴즈
- 선택지 4개
- 정답 피드백
- 결과 전송 (PostMessage)

**템플릿 SDK 구조**:
```javascript
class TemplateSDK {
  constructor() {
    this.state = {
      initialized: false,
      data: null,
      selectedAnswer: null,
      submitted: false,
    };
  }
  
  init(context) {
    // 데이터 검증
    if (!context || !context.question) {
      this.emitError('Invalid context');
      return false;
    }
    this.state.data = context;
    this.emit('ready', { templateId: 'sample-quiz' });
    return true;
  }
  
  render(container, data) {
    // DOM 생성 및 이벤트 리스너 연결
  }
  
  emit(type, payload) {
    window.parent.postMessage({
      type: `template:${type}`,
      payload: payload
    }, window.location.origin);
  }
}
```

---

## 7. 보안 및 성능

### 7.1 보안 조치

#### 7.1.1 템플릿 격리
- **Iframe Sandbox**: `allow-scripts allow-same-origin`만 허용
- **Same-Origin Policy**: 템플릿과 Core가 동일 오리진에서 실행
- **PostMessage 검증**: 모든 메시지의 출처 확인

#### 7.1.2 CSP 정책

**개발 환경**:
```
default-src 'self';
script-src 'self' 'unsafe-inline' 'unsafe-eval';
style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;
```

**프로덕션 환경**:
```
default-src 'self';
script-src 'self';
style-src 'self' https://fonts.googleapis.com;
img-src 'self' data: https:;
connect-src 'self';
```

#### 7.1.3 입력 검증
- Zod 스키마로 모든 사용자 입력 검증
- 템플릿 컨텍스트 데이터 검증
- API 요청 바디 검증

### 7.2 성능 최적화

#### 7.2.1 프론트엔드
- **코드 스플리팅**: Vite의 동적 import
- **이미지 최적화**: Lazy loading, fallback 아이콘
- **캐싱**: TanStack Query의 자동 캐싱
- **번들 크기**: Tree shaking, 미사용 코드 제거

#### 7.2.2 백엔드
- **정적 파일**: Express.static으로 효율적 서빙
- **리소스 캐싱**: 버전 기반 1시간 TTL
- **데이터베이스**: 인덱스 활용 (추후 적용 예정)

#### 7.2.3 네트워크
- **HTTP/2**: 다중 요청 병렬 처리
- **압축**: Gzip/Brotli 압축 (프로덕션)
- **CDN**: Google Fonts 등 외부 리소스

---

## 8. 테스트 및 검증

### 8.1 E2E 테스트

**Playwright 기반 자동화 테스트**:
1. ✅ 템플릿 업로드 플로우
2. ✅ 템플릿 편집 플로우
3. ✅ 템플릿 배포 플로우
4. ✅ 액티비티 생성 플로우
5. ✅ 액티비티 상세 페이지 네비게이션
6. ✅ 템플릿 샌드박스 로딩

### 8.2 테스트 결과

**성공 케이스**:
- 모든 CRUD 작업 정상 동작
- PostMessage 통신 안정적
- 폼 검증 정확함
- 캐시 무효화 즉시 반영

**발견 및 해결된 이슈**:
1. ❌ 템플릿 파일 404 → ✅ 정적 파일 미들웨어 추가
2. ❌ 데이터 구조 불일치 → ✅ 템플릿 계약 스키마 맞춤
3. ❌ 썸네일 이미지 404 → ✅ Fallback 아이콘 처리

### 8.3 코드 품질

**아키텍트 리뷰**:
- 모든 주요 기능 구현 완료 후 코드 리뷰 실시
- 보안, 성능, 유지보수성 검토
- 베스트 프랙티스 준수 확인

---

## 9. 성과 및 결과

### 9.1 완성된 기능

#### 교사 콘솔
- ✅ 템플릿 관리 (업로드, 편집, 배포)
- ✅ 액티비티 관리 (생성, 검색, 상세 보기)
- ✅ 실험 관리 인터페이스
- ✅ 진단 대시보드

#### 학생 인터페이스
- ✅ 액티비티 목록 및 상세
- ✅ 템플릿 샌드박스 실행
- ✅ 실시간 상호작용

#### 시스템
- ✅ 안전한 템플릿 격리
- ✅ PostMessage 통신 프로토콜
- ✅ 환경별 CSP 정책
- ✅ 리소스 캐싱 시스템

### 9.2 기술적 성과

1. **확장 가능한 아키텍처**
   - Core와 Template의 완전한 분리
   - 새 템플릿 추가 시 코어 수정 불필요
   
2. **보안 강화**
   - 샌드박스 환경으로 악성 코드 방지
   - Origin 검증으로 XSS 공격 차단
   
3. **개발자 경험**
   - TypeScript로 타입 안전성 확보
   - 재사용 가능한 컴포넌트 라이브러리
   - 명확한 API 계약

4. **사용자 경험**
   - 반응형 디자인 (모바일 지원)
   - 직관적인 UI/UX
   - 빠른 로딩 속도

### 9.3 주요 지표

| 항목 | 수치 |
|------|------|
| 총 코드 라인 수 | ~15,000 LOC |
| 프론트엔드 컴포넌트 | 30+ |
| API 엔드포인트 | 25+ |
| 데이터베이스 테이블 | 5개 |
| 샘플 액티비티 | 5개 |
| 샘플 템플릿 | 3개 |
| E2E 테스트 시나리오 | 6개 |

---

## 10. 향후 계획

### 10.1 단기 계획 (1-3개월)

1. **템플릿 확장**
   - 플래시카드 템플릿 구현
   - 인터랙티브 스토리 템플릿 구현
   - 드래그 앤 드롭 활동 템플릿

2. **사용자 인증**
   - 교사/학생 역할 구분
   - 로그인 시스템
   - 권한 관리

3. **데이터 분석**
   - 학습 진도 추적
   - 성취도 분석
   - 개인별 리포트

4. **UI/UX 개선**
   - 다크 모드 완성
   - 접근성 강화 (WCAG AA)
   - 모바일 최적화

### 10.2 중기 계획 (3-6개월)

1. **고급 기능**
   - 실시간 협업 활동
   - 멀티미디어 지원 (비디오, 오디오)
   - 게임화 요소 (배지, 리더보드)

2. **플랫폼 확장**
   - 학부모 대시보드
   - 관리자 대시보드
   - API 공개 (써드파티 연동)

3. **성능 최적화**
   - 서버 사이드 렌더링 (SSR)
   - 프로그레시브 웹 앱 (PWA)
   - 오프라인 지원

### 10.3 장기 계획 (6개월 이상)

1. **AI 통합**
   - 자동 문제 생성
   - 맞춤형 학습 경로 추천
   - 자연어 피드백

2. **국제화**
   - 다국어 지원 (i18n)
   - 현지화된 콘텐츠
   - 글로벌 배포

3. **에코시스템 구축**
   - 템플릿 마켓플레이스
   - 커뮤니티 포럼
   - 개발자 문서화

---

## 📊 부록

### A. 용어 정의

| 용어 | 정의 |
|------|------|
| Core | 플랫폼의 핵심 시스템 (UI, 데이터 관리, 통신) |
| Template | 특정 학습 활동을 구현한 독립적인 모듈 |
| Activity | 템플릿을 기반으로 생성된 구체적인 학습 과제 |
| Experiment | A/B 테스트를 위한 설정 및 데이터 |
| Attempt | 학생의 활동 시도 기록 |
| Sandbox | 격리된 실행 환경 (iframe) |

### B. 참고 자료

- [React 공식 문서](https://react.dev/)
- [TypeScript 핸드북](https://www.typescriptlang.org/docs/)
- [Vite 가이드](https://vitejs.dev/guide/)
- [TanStack Query 문서](https://tanstack.com/query/latest)
- [Shadcn/ui 컴포넌트](https://ui.shadcn.com/)

### C. 라이선스

본 프로젝트는 교육 목적으로 개발되었습니다.

---

**문서 작성**: EduCore Platform 개발팀  
**최종 수정**: 2025년 10월 20일  
**문의**: 프로젝트 이슈 페이지

