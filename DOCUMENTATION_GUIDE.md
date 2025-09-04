# CourseMeet 문서 가이드

## 📚 문서 구조

### 🎯 주요 문서

#### 1. **PROJECT_GUIDE.md** (⭐ 핵심 문서)
- **대상**: 모든 개발자 (프론트엔드, 백엔드, 초보자)
- **내용**: 
  - 프로젝트 개요 및 아키텍처
  - 빠른 시작 가이드
  - API 엔드포인트 요약
  - Docker 배포 방법
  - 문제 해결 가이드
- **사용 시기**: 프로젝트 처음 접하는 개발자, 전체적인 이해가 필요한 경우

#### 2. **API_DOCUMENTATION.md** (🔌 상세 API 문서)
- **대상**: 프론트엔드 개발자, API 통합 담당자
- **내용**:
  - 모든 API 엔드포인트 상세 명세
  - React Native 통합 예시
  - 요청/응답 예시
  - 에러 처리 방법
- **사용 시기**: API 개발 및 통합 작업 시

#### 3. **API_TEST_RESULTS.md** (✅ 테스트 현황)
- **대상**: QA 담당자, 테스트 담당자
- **내용**:
  - API 테스트 결과 현황
  - 성공/실패/대기 중인 API 목록
  - 테스트 데이터 정보
- **사용 시기**: API 테스트 진행 상황 확인 시

### 📁 폴더별 문서

#### **루트 폴더**
- `README.md` - 프로젝트 소개 및 빠른 시작
- `PROJECT_GUIDE.md` - 종합 개발 가이드
- `API_DOCUMENTATION.md` - 상세 API 문서
- `API_TEST_RESULTS.md` - 테스트 결과 현황

#### **server/cosmit/**
- `README.md` - 백엔드 프로젝트 소개
- `CACHE_GUIDE.md` - Redis 캐싱 전략

#### **docker/**
- `env.prod.template` - 프로덕션 환경변수 템플릿
- `deploy.sh` - 배포 자동화 스크립트

---

## 🎯 개발자별 추천 문서

### 👨‍💻 **프론트엔드 개발자**
1. **PROJECT_GUIDE.md** - 프로젝트 전체 이해
2. **API_DOCUMENTATION.md** - API 통합 작업
3. **API_TEST_RESULTS.md** - 테스트된 API 확인

### 👩‍💻 **백엔드 개발자**
1. **PROJECT_GUIDE.md** - 프로젝트 구조 이해
2. **server/cosmit/README.md** - 백엔드 상세 정보
3. **server/cosmit/CACHE_GUIDE.md** - 캐싱 전략

### 🆕 **초보 개발자**
1. **PROJECT_GUIDE.md** - 전체 가이드 (필수)
2. **README.md** - 빠른 시작
3. **API_DOCUMENTATION.md** - API 사용법

### 🚀 **DevOps/배포 담당자**
1. **PROJECT_GUIDE.md** - Docker 배포 섹션
2. **docker/deploy.sh** - 배포 스크립트
3. **docker/env.prod.template** - 환경변수 설정

---

## 📖 문서 읽기 순서

### 🎯 **첫 번째 접근**
```
1. README.md (프로젝트 소개)
2. PROJECT_GUIDE.md (전체 가이드)
3. API_DOCUMENTATION.md (API 상세)
```

### 🔧 **개발 시작**
```
1. PROJECT_GUIDE.md (빠른 시작 섹션)
2. API_TEST_RESULTS.md (테스트된 API 확인)
3. server/cosmit/README.md (백엔드 개발자)
```

### 🚀 **배포 준비**
```
1. PROJECT_GUIDE.md (Docker 배포 섹션)
2. docker/env.prod.template (환경변수 설정)
3. docker/deploy.sh (배포 스크립트)
```

---

## 🔄 문서 업데이트 규칙

### 📝 **업데이트 시점**
- **새로운 API 추가**: `API_DOCUMENTATION.md` 업데이트
- **테스트 완료**: `API_TEST_RESULTS.md` 업데이트
- **설정 변경**: `PROJECT_GUIDE.md` 업데이트
- **배포 방법 변경**: `PROJECT_GUIDE.md` Docker 섹션 업데이트

### ✅ **문서 품질 체크리스트**
- [ ] 모든 링크가 정상 작동하는가?
- [ ] 코드 예시가 최신 버전과 일치하는가?
- [ ] 스크린샷이나 이미지가 최신인가?
- [ ] 환경변수나 설정값이 정확한가?

---

## 🆘 문서 관련 문의

### 📞 **문서 개선 제안**
- GitHub Issues에 "Documentation" 라벨로 등록
- 구체적인 개선 사항과 함께 제안

### 🔧 **문서 오류 신고**
- 잘못된 정보나 링크 발견 시 즉시 이슈 등록
- 정확한 위치와 수정 제안 포함

### 📚 **추가 문서 필요**
- 누락된 정보나 추가로 필요한 문서가 있다면 요청
- 어떤 개발자가 어떤 정보를 필요로 하는지 명시

---

**이 가이드를 통해 CourseMeet 프로젝트의 모든 문서를 효율적으로 활용하세요!** 📚✨
