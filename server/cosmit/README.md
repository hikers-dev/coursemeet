# CourseMeet Backend

Spring Boot 기반의 CourseMeet 백엔드 애플리케이션입니다.

## 🚀 빠른 시작

### 필수 요구사항
- Java 17
- PostgreSQL 15+
- Redis 7+

### 개발 환경 실행
```bash
# 개발 환경으로 실행
.\gradlew.bat bootRun --args='--spring.profiles.active=dev'
```

### 프로덕션 환경 실행
```bash
# 환경변수 설정 후 실행
.\gradlew.bat bootRun --args='--spring.profiles.active=prod'
```

## 📚 문서

- **📖 전체 프로젝트 가이드**: [../../PROJECT_GUIDE.md](../../PROJECT_GUIDE.md)
- **🔌 API 문서**: [../../API_DOCUMENTATION.md](../../API_DOCUMENTATION.md)
- **✅ 테스트 결과**: [../../API_TEST_RESULTS.md](../../API_TEST_RESULTS.md)
- **🗄️ 캐시 가이드**: [CACHE_GUIDE.md](./CACHE_GUIDE.md)

## 🔗 유용한 링크

- **Swagger UI**: http://localhost:8080/swagger-ui.html
- **API 문서**: http://localhost:8080/api-docs
- **헬스체크**: http://localhost:8080/actuator/health

## 🏗️ 프로젝트 구조

```
src/main/java/com/oru/cosmit/
├── auth/                 # 인증 관련
│   ├── controller/       # 인증 컨트롤러
│   ├── service/         # 인증 서비스
│   ├── security/        # JWT 보안
│   └── entity/          # 사용자 엔티티
├── common/              # 공통 설정
│   ├── config/          # 설정 클래스
│   ├── exception/       # 예외 처리
│   ├── dto/             # 공통 DTO
│   └── validation/      # 커스텀 검증
├── courses/             # 코스 관련
├── activity/            # 활동 기록
├── post/                # 게시글
└── comment/             # 댓글
```

## 🔧 주요 기능

- **JWT 인증**: 토큰 기반 사용자 인증
- **카카오 로그인**: OAuth2 소셜 로그인
- **공간 데이터**: PostGIS를 활용한 지리 정보 처리
- **Redis 캐싱**: 성능 최적화
- **API 문서화**: Swagger/OpenAPI 자동 생성

---

**더 자세한 정보는 [PROJECT_GUIDE.md](../../PROJECT_GUIDE.md)를 확인하세요!** 🚀
