# CourseMeet

HIKERS의 지역 기반 운동코스 공유 플랫폼 '코스밋'

## 📋 프로젝트 개요

**CourseMeet**는 사용자들이 지역별 운동 코스를 공유하고, 운동 기록을 관리할 수 있는 모바일 애플리케이션입니다.

### 🏗️ 기술 스택
- **Frontend**: React Native
- **Backend**: Spring Boot (Java 17)
- **Database**: PostgreSQL + PostGIS
- **Cache**: Redis
- **Container**: Docker

## 🚀 빠른 시작

### 개발 환경 실행
```bash
# 백엔드 실행
cd server/cosmit
.\gradlew.bat bootRun --args='--spring.profiles.active=dev'

# 프론트엔드 실행
cd client
npm install
npx react-native run-android  # 또는 run-ios
```

### Docker로 전체 실행
```bash
cd docker
docker-compose up -d
```

## 📚 문서

- **📖 프로젝트 가이드**: [PROJECT_GUIDE.md](./PROJECT_GUIDE.md) - 개발자를 위한 종합 가이드
- **🔌 API 문서**: [API_DOCUMENTATION.md](./API_DOCUMENTATION.md) - 상세한 API 명세
- **✅ 테스트 결과**: [API_TEST_RESULTS.md](./API_TEST_RESULTS.md) - API 테스트 현황

## 🔗 유용한 링크

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API 문서**: http://localhost:8080/api-docs

## 🤝 기여하기

자세한 개발 가이드는 [PROJECT_GUIDE.md](./PROJECT_GUIDE.md)를 참고하세요.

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
- `build`: 빌드 수정
- `chore`: 기타 수정

---

**더 자세한 정보는 [PROJECT_GUIDE.md](./PROJECT_GUIDE.md)를 확인하세요!** 🚀


