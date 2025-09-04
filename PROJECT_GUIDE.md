# CourseMeet 프로젝트 가이드

## 📋 프로젝트 개요

**CourseMeet**는 HIKERS의 지역 기반 운동코스 공유 플랫폼입니다.

### 🏗️ 아키텍처
- **Frontend**: React Native (모바일 앱)
- **Backend**: Spring Boot (Java 17)
- **Database**: PostgreSQL + PostGIS (공간 데이터)
- **Cache**: Redis
- **Container**: Docker + Docker Compose

### 📁 프로젝트 구조
```
CourseMeet/
├── 📱 client/                    # React Native 앱
│   ├── src/
│   │   ├── api/                  # API 통신
│   │   ├── components/           # 재사용 컴포넌트
│   │   ├── pages/               # 화면 컴포넌트
│   │   └── navigators/          # 네비게이션
│   └── package.json
├── 🖥️ server/                    # Spring Boot 백엔드
│   └── cosmit/
│       ├── src/main/java/
│       │   └── com/oru/cosmit/
│       │       ├── auth/        # 인증 관련
│       │       ├── courses/     # 코스 관련
│       │       ├── activity/    # 운동 기록
│       │       ├── post/        # 게시글
│       │       └── comment/     # 댓글
│       └── build.gradle
└── 🐳 docker/                    # Docker 설정
    ├── Dockerfile
    ├── docker-compose.prod.yml
    └── env.prod.template
```

---

## 🚀 빠른 시작

### 1. 개발 환경 설정

#### 필수 요구사항
- **Java 17**
- **Node.js 18+**
- **PostgreSQL 15+**
- **Redis 7+**
- **Docker & Docker Compose**

#### 백엔드 실행
```bash
# 서버 폴더로 이동
cd server/cosmit

# 개발 환경 실행
.\gradlew.bat bootRun --args='--spring.profiles.active=dev'

# 또는
./gradlew bootRun --args='--spring.profiles.active=dev'
```

#### 프론트엔드 실행
```bash
# 클라이언트 폴더로 이동
cd client

# 의존성 설치
npm install

# iOS 실행
npx react-native run-ios

# Android 실행
npx react-native run-android
```

#### Docker로 전체 실행
```bash
# Docker 폴더로 이동
cd docker

# 개발 환경 실행
docker-compose up -d

# 프로덕션 환경 실행
docker-compose -f docker-compose.prod.yml up -d
```

### 2. API 문서 확인
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API 문서**: http://localhost:8080/api-docs

---

## 🔐 인증 시스템

### JWT 토큰 기반 인증

#### 토큰 구조
```json
{
  "accessToken": "eyJhbGciOiJIUzI1NiJ9...",
  "refreshToken": "uuid-refresh-token",
  "nickname": "사용자닉네임"
}
```

#### React Native에서 사용법
```javascript
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Axios 설정
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  timeout: 10000,
});

// 토큰 자동 추가
api.interceptors.request.use(async (config) => {
  const token = await AsyncStorage.getItem('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 토큰 갱신 자동 처리
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const refreshToken = await AsyncStorage.getItem('refreshToken');
      if (refreshToken) {
        try {
          const response = await api.post('/auth/refresh', { refreshToken });
          await AsyncStorage.setItem('accessToken', response.data.data.accessToken);
          return api.request(error.config);
        } catch (refreshError) {
          // 로그인 페이지로 이동
          await AsyncStorage.removeItem('accessToken');
          await AsyncStorage.removeItem('refreshToken');
        }
      }
    }
    return Promise.reject(error);
  }
);
```

---

## 📱 주요 기능

### 1. 사용자 인증
- **카카오 로그인**: OAuth2 기반 소셜 로그인
- **회원가입**: 닉네임 설정 및 약관 동의
- **토큰 관리**: JWT 액세스 토큰 + 리프레시 토큰

### 2. 운동 코스
- **코스 조회**: 지역별 운동 코스 목록
- **코스 상세**: 코스 정보 및 댓글
- **공간 데이터**: PostGIS를 활용한 지리 정보

### 3. 운동 기록
- **운동 저장**: GPS 기반 운동 데이터 저장
- **기록 조회**: 개인 운동 기록 히스토리
- **주간 리포트**: 운동 통계 및 분석

### 4. 소셜 기능
- **게시글**: 운동 기록과 함께 게시글 작성
- **댓글**: 게시글 및 코스 댓글
- **사용자 프로필**: 개인 정보 및 운동 통계

---

## 🔌 API 엔드포인트

### 인증 API (`/api/auth`)
```javascript
// 카카오 로그인 1단계 (기본 정보 저장)
POST /api/auth/kakao
Body: { accessToken: "kakao_access_token" }

// 카카오 회원가입
POST /api/auth/kakao/signup
Body: { 
  email: "user@example.com",
  accessToken: "kakao_access_token",
  name: "닉네임"
}

// 카카오 로그인
POST /api/auth/kakao/login
Body: { 
  email: "user@example.com",
  accessToken: "kakao_access_token"
}

// 토큰 갱신
POST /api/auth/refresh
Body: { refreshToken: "refresh_token" }

// 닉네임 중복 체크
POST /api/auth/check-nickname
Body: { nickname: "닉네임" }

// 로그아웃 (토큰 필요)
POST /api/auth/logout

// 회원 탈퇴 (토큰 필요)
DELETE /api/auth/withdraw
```

### 코스 API (`/api/courses`)
```javascript
// 코스 목록 조회 (공개)
GET /api/courses

// 코스 상세 조회 (공개)
GET /api/courses/{id}

// 코스 댓글 조회 (공개)
GET /api/courses/{id}/comments

// 코스 댓글 작성 (토큰 필요)
POST /api/courses/{id}/comments
Body: { content: "댓글 내용" }
```

### 운동 기록 API (`/api/activities`)
```javascript
// 운동 기록 저장 (토큰 필요)
POST /api/activities
Body: {
  activityType: "running",
  startedAt: "2024-01-01T10:00:00",
  duration: 3600,
  distance: 5.0,
  calorie: 450,
  route: "LINESTRING(127.0 37.5, 127.1 37.6)"
}

// 특정 운동 기록 조회 (토큰 필요)
GET /api/activities/user/{userId}/activity/{activityId}

// 주간 운동 리포트 조회 (토큰 필요)
GET /api/activities/weekly-report
```

### 게시글 API (`/api/posts`)
```javascript
// 게시글 목록 조회 (공개)
GET /api/posts?page=0

// 사용자별 게시글 조회 (공개)
GET /api/posts/user/{userId}?page=0

// 운동 기록 + 게시글 작성 (토큰 필요)
POST /api/posts/with-activityPost
Body: {
  activityType: "running",
  startedAt: "2024-01-01T10:00:00",
  duration: 3600,
  distance: 5.0,
  calorie: 450,
  route: "LINESTRING(127.0 37.5, 127.1 37.6)",
  title: "오늘의 러닝",
  content: "정말 좋은 날씨였어요!"
}

// 게시글 삭제 (토큰 필요)
DELETE /api/posts/{postId}
```

### 댓글 API (`/api/comments`)
```javascript
// 게시글 댓글 목록 조회 (공개)
GET /api/comments/posts/{postId}

// 게시글 댓글 작성 (토큰 필요)
POST /api/comments/posts/{postId}
Body: { content: "댓글 내용" }

// 댓글 삭제 (토큰 필요)
DELETE /api/comments/{commentId}
```

### 사용자 API (`/api/users`)
```javascript
// 사용자 프로필 조회 (토큰 필요)
GET /api/users/{id}
```

---

## 🗄️ 데이터베이스 스키마

### 주요 테이블
```sql
-- 사용자 테이블
users (
  id BIGINT PRIMARY KEY,
  name VARCHAR(255),
  email VARCHAR(255) UNIQUE,
  role VARCHAR(20),
  is_deleted BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP
)

-- 코스 테이블
courses (
  id BIGINT PRIMARY KEY,
  name VARCHAR(255),
  description TEXT,
  route GEOMETRY(LINESTRING, 4326),  -- PostGIS 공간 데이터
  created_at TIMESTAMP
)

-- 운동 기록 테이블
activity_logs (
  id BIGINT PRIMARY KEY,
  user_id BIGINT,
  activity_type VARCHAR(50),
  started_at TIMESTAMP,
  duration INTEGER,
  distance DOUBLE PRECISION,
  calorie INTEGER,
  route GEOMETRY(LINESTRING, 4326),
  created_at TIMESTAMP
)

-- 게시글 테이블
posts (
  id BIGINT PRIMARY KEY,
  user_id BIGINT,
  title VARCHAR(255),
  content TEXT,
  created_at TIMESTAMP
)

-- 댓글 테이블
comments (
  id BIGINT PRIMARY KEY,
  user_id BIGINT,
  post_id BIGINT,
  content TEXT,
  created_at TIMESTAMP
)
```

---

## 🐳 Docker 배포

### 개발 환경
```bash
cd docker
docker-compose up -d
```

### 프로덕션 환경
```bash
# 1. 환경변수 설정
cd docker
copy env.prod.template .env
# .env 파일을 실제 값으로 수정

# 2. JAR 파일 빌드
cd ../server/cosmit
.\gradlew.bat build -x test
copy build\libs\cosmit-0.0.1-SNAPSHOT.jar ..\..\docker\courseMeet-0.0.1-SNAPSHOT.jar

# 3. Docker 배포
cd ../../docker
docker build -t courseMeet:latest .
docker-compose -f docker-compose.prod.yml up -d

# 4. 헬스체크
curl http://localhost:8080/actuator/health
```

### 환경변수 설정 예시
```properties
# .env 파일
DATABASE_NAME=courseMeet_db
DATABASE_USERNAME=courseMeet
DATABASE_PASSWORD=courseMeet
REDIS_PASSWORD=redis123
JWT_SECRET=courseMeet2024!@#$%^&*()_+QWERTYUIOP{}|ASDFGHJKL:"ZXCVBNM<>?1234567890abcdefghijklmnopqrstuvwxyz
CORS_ALLOWED_ORIGINS=http://localhost:3000,http://localhost:8081
SERVER_PORT=8080
```

---

## 🔧 개발 팁

### 1. API 테스트
- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **Postman**: API 테스트 컬렉션 사용
- **curl**: 터미널에서 빠른 테스트

### 2. 로그 확인
```bash
# Spring Boot 로그
docker logs courseMeet-app-prod

# PostgreSQL 로그
docker logs courseMeet-postgres-prod

# Redis 로그
docker logs courseMeet-redis-prod
```

### 3. 데이터베이스 접속
```bash
# PostgreSQL 접속
docker exec -it courseMeet-postgres-prod psql -U courseMeet -d courseMeet_db

# Redis 접속
docker exec -it courseMeet-redis-prod redis-cli -a redis123
```

### 4. 환경별 설정
- **개발**: `application-dev.properties` (포트 8081)
- **테스트**: `application-test.properties` (H2 인메모리)
- **프로덕션**: `application-prod.properties` (환경변수 기반)

---

## 🐛 문제 해결

### 자주 발생하는 문제들

#### 1. 포트 충돌
```bash
# 포트 사용 확인
netstat -ano | findstr :8080
netstat -ano | findstr :8081

# 프로세스 종료
taskkill /PID <process_id> /F
```

#### 2. 데이터베이스 연결 실패
```bash
# PostgreSQL 상태 확인
docker ps | grep postgres

# 데이터베이스 재시작
docker-compose restart postgres
```

#### 3. JWT 토큰 오류
- 토큰 만료: `/api/auth/refresh` 호출
- 토큰 형식: `Bearer {token}` 형식 확인
- 시크릿 키: 환경변수 `JWT_SECRET` 설정 확인

#### 4. CORS 오류
- 프론트엔드 도메인이 `CORS_ALLOWED_ORIGINS`에 포함되어 있는지 확인
- 개발 환경: `http://localhost:3000` 추가

---

## 📚 추가 문서

### 관련 문서들
- **API 문서**: `API_DOCUMENTATION.md` - 상세한 API 명세
- **테스트 결과**: `API_TEST_RESULTS.md` - API 테스트 현황
- **캐시 가이드**: `server/cosmit/CACHE_GUIDE.md` - Redis 캐싱 전략

### 유용한 링크
- **Spring Boot**: https://spring.io/projects/spring-boot
- **PostGIS**: https://postgis.net/
- **React Native**: https://reactnative.dev/
- **Docker**: https://www.docker.com/

---

## 🤝 기여 가이드

### 커밋 메시지 규칙
```
type: subject

body

footer
```

#### Type
- `feat`: 새로운 기능 추가
- `fix`: 버그 수정
- `docs`: 문서 수정
- `style`: 코드 스타일 수정
- `refactor`: 코드 리팩터링
- `test`: 테스트 추가/수정
- `chore`: 기타 수정

#### 예시
```
feat: Add user profile API

- Add GET /api/users/{id} endpoint
- Add UserResponseDto for profile data
- Add isOwnProfile flag for UI logic

Closes #123
```

---

## 📞 문의 및 지원

### 개발팀 연락처
- **백엔드 개발자**: [이메일]
- **프론트엔드 개발자**: [이메일]
- **프로젝트 매니저**: [이메일]

### 이슈 리포트
- **GitHub Issues**: [링크]
- **Slack 채널**: #courseMeet-dev

---

**이 문서는 CourseMeet 프로젝트의 모든 개발자가 참고할 수 있는 종합 가이드입니다.**
**추가 질문이나 개선사항이 있으면 언제든 연락주세요!** 🚀
