

### 1. Redis 캐싱 문제 해결 ⚠️ (중요)

**문제점:**
- 게시글 목록 조회 시 Redis에서 캐시된 데이터를 가져올 때 `Page` 객체가 `LinkedHashMap`으로 변환됨
- 이로 인해 `ClassCastException` 발생 및 400 에러 발생

**해결 방법:**
- `RedisConfig`에 타입 정보를 포함하는 `ObjectMapper` 설정 추가
- Redis에 데이터를 저장할 때 타입 정보를 함께 저장하도록 변경
- 역직렬화 시 정확한 타입으로 복원되도록 수정

**변경 파일:**
- `server/cosmit/src/main/java/com/oru/cosmit/common/config/RedisConfig.java`

**영향 범위:**
- 게시글 목록 조회 API (`GET /api/posts`)
- 사용자별 게시글 목록 조회 API (`GET /api/posts/user/{userId}`)
- 기타 `Page` 객체를 캐싱하는 모든 API

---

### 2. 회원가입 API 개선

#### 2.1 데이터베이스 스키마 변경

**추가된 필드:**
- `birth` (DATE): 생년월일
- `height` (DOUBLE): 키 (cm)
- `weight` (DOUBLE): 몸무게 (kg)
- `gender` (TEXT): 성별 ('male', 'female')

**변경 파일:**
- `server/cosmit/src/main/java/com/oru/cosmit/auth/entity/UserEntity.java`

#### 2.2 회원가입 DTO 변경

**제거된 필드:**
- ❌ `phoneNumber` (전화번호)
- ❌ `age` (나이)

**유지된 필드:**
- ✅ `email` (필수): 이메일
- ✅ `name` (필수): 닉네임 (2~20자)
- ✅ `birth` (선택): 생년월일 (YYYY-MM-DD)
- ✅ `height` (선택): 키 (50.0~250.0 cm)
- ✅ `weight` (선택): 몸무게 (20.0~300.0 kg)
- ✅ `gender` (선택): 성별 ("남성" 또는 "여성")

**변경 파일:**
- `server/cosmit/src/main/java/com/oru/cosmit/auth/dto/KakaoSignUpRequestDto.java`

#### 2.3 회원가입 서비스 로직 변경

**추가된 기능:**
- 회원가입 시 `birth`, `height`, `weight`, `gender` 필드 저장
- `gender` 값 자동 변환:
  - "남성" → "male"
  - "여성" → "female"

**변경 파일:**
- `server/cosmit/src/main/java/com/oru/cosmit/auth/service/AuthService.java`

---

### 3. API 문서 업데이트

**변경 내용:**
- 회원가입 API (`POST /api/auth/kakao/signup`) 문서 업데이트
- 필수 필드와 선택 필드 명시
- Request Body 예시 업데이트
- Validation 규칙 및 주의사항 추가

**변경 파일:**
- `API_DOCUMENTATION.md`

---

### 4. 테스트 코드 업데이트

**변경 내용:**
- 제거된 필드(`phoneNumber`, `age`) 관련 테스트 코드 수정
- 새로운 필드 저장 기능 테스트 추가
- Gender 변환 로직 테스트 추가

**변경 파일:**
- `server/cosmit/src/test/java/com/oru/cosmit/auth/service/AuthServiceTest.java`
- `server/cosmit/src/test/java/com/oru/cosmit/auth/AuthControllerTest.java`
- `server/cosmit/src/test/java/com/oru/cosmit/validation/DtoValidationTest.java`

---

## 📋 API 변경사항

### 회원가입 API (`POST /api/auth/kakao/signup`)

#### 변경 전 Request Body
```json
{
  "email": "user@example.com",
  "name": "사용자명",
  "phoneNumber": "010-1234-5678",  // ❌ 제거됨
  "age": 25,                        // ❌ 제거됨
  "birth": "2000-01-01",
  "height": 170.0,
  "weight": 65.0,
  "gender": "남성"
}
```

#### 변경 후 Request Body
```json
{
  "email": "user@example.com",      // 필수
  "name": "운동러버",                // 필수
  "birth": "2000-01-01",            // 선택
  "height": 170.0,                  // 선택
  "weight": 65.0,                   // 선택
  "gender": "남성"                  // 선택 ("남성" 또는 "여성")
}
```

#### 최소 요청 예시 (필수 필드만)
```json
{
  "email": "user@example.com",
  "name": "운동러버"
}
```

#### 주의사항
- 선택 필드를 전달하지 않아도 회원가입은 정상적으로 완료됩니다
- 선택 필드를 전달할 경우, 반드시 validation 규칙을 만족해야 합니다:
  - `birth`: 과거 날짜만 가능
  - `height`: 50.0~250.0 사이
  - `weight`: 20.0~300.0 사이
  - `gender`: "남성" 또는 "여성"만 가능

---

## 🔄 마이그레이션 가이드

### 프론트엔드 개발자

1. **회원가입 API 호출 시:**
   - `phoneNumber`, `age` 필드 제거
   - `birth`, `height`, `weight`, `gender`는 선택 필드이므로 필요시에만 전달

2. **예시 코드:**
   ```javascript
   // 변경 전
   const signupData = {
     email: userEmail,
     name: userName,
     phoneNumber: phoneNumber,  // ❌ 제거
     age: age,                  // ❌ 제거
     birth: birth,
     height: height,
     weight: weight,
     gender: gender
   };

   // 변경 후
   const signupData = {
     email: userEmail,
     name: userName,
     // 선택 필드는 필요시에만 추가
     ...(birth && { birth }),
     ...(height && { height }),
     ...(weight && { weight }),
     ...(gender && { gender })
   };
   ```

### 백엔드 개발자

1. **데이터베이스 마이그레이션:**
   - `UserEntity`에 새로운 필드가 추가되었으므로 JPA가 자동으로 컬럼을 추가합니다
   - 또는 수동으로 마이그레이션 스크립트 실행 필요할 수 있습니다

2. **기존 데이터:**
   - 기존 사용자의 `birth`, `height`, `weight`, `gender` 필드는 `NULL`로 유지됩니다
   - 필요시 기본값 설정 또는 마이그레이션 스크립트 작성


---


## 📝 추가 참고사항

### Gender 값 변환 로직
- API에서는 "남성", "여성"을 받지만
- 데이터베이스에는 "male", "female"로 저장됩니다
- 이는 기존 DB 스키마와의 호환성을 위한 것입니다

### Redis 캐싱 설정
- 타입 정보가 JSON에 포함되어 저장되므로 저장 공간이 약간 증가할 수 있습니다
- 하지만 역직렬화 시 정확한 타입으로 복원되므로 안정성이 향상됩니다


