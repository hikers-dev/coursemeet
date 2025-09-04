#!/bin/bash

# CourseMeet API 테스트 스크립트

BASE_URL="http://localhost:8080"
TOKEN=""

echo "🚀 CourseMeet API 테스트 시작"
echo "================================"

# 색상 정의
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# 로그 함수
log_info() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

log_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

log_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

log_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# API 호출 함수
call_api() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    log_info "$description"
    
    if [ -n "$data" ]; then
        response=$(curl -s -X "$method" "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -d "$data")
    else
        response=$(curl -s -X "$method" "$BASE_URL$endpoint")
    fi
    
    echo "Response: $response"
    echo "---"
}

# 인증이 필요한 API 호출 함수
call_auth_api() {
    local method=$1
    local endpoint=$2
    local data=$3
    local description=$4
    
    if [ -z "$TOKEN" ]; then
        log_error "토큰이 없습니다. 먼저 로그인을 진행해주세요."
        return 1
    fi
    
    log_info "$description"
    
    if [ -n "$data" ]; then
        response=$(curl -s -X "$method" "$BASE_URL$endpoint" \
            -H "Content-Type: application/json" \
            -H "Authorization: Bearer $TOKEN" \
            -d "$data")
    else
        response=$(curl -s -X "$method" "$BASE_URL$endpoint" \
            -H "Authorization: Bearer $TOKEN")
    fi
    
    echo "Response: $response"
    echo "---"
}

# 1. 카카오 기본 정보 저장
log_info "1. 카카오 기본 정보 저장 테스트"
call_api "POST" "/api/auth/kakao" \
    '{"kakaoId": "123456789", "email": "test@example.com", "nickname": "테스트유저"}' \
    "카카오 기본 정보 저장"

# 2. 카카오 회원가입 완료
log_info "2. 카카오 회원가입 완료 테스트"
call_api "POST" "/api/auth/kakao/signup" \
    '{"kakaoId": "123456789", "email": "test@example.com", "nickname": "테스트유저", "phoneNumber": "010-1234-5678", "birthDate": "1990-01-01", "age": 30, "height": 170, "weight": 65, "gender": "남성"}' \
    "카카오 회원가입 완료"

# 3. 카카오 로그인 (토큰 획득)
log_info "3. 카카오 로그인 테스트"
login_response=$(curl -s -X POST "$BASE_URL/api/auth/kakao/login" \
    -H "Content-Type: application/json" \
    -d '{"kakaoId": "123456789"}')

echo "Login Response: $login_response"

# 토큰 추출 (jq가 설치되어 있다면)
if command -v jq &> /dev/null; then
    TOKEN=$(echo "$login_response" | jq -r '.data.accessToken // empty')
    if [ "$TOKEN" != "null" ] && [ -n "$TOKEN" ]; then
        log_success "토큰 획득 성공: ${TOKEN:0:20}..."
    else
        log_error "토큰 획득 실패"
        TOKEN=""
    fi
else
    log_warning "jq가 설치되어 있지 않아 토큰을 자동으로 추출할 수 없습니다."
    log_info "로그인 응답에서 accessToken을 수동으로 복사하여 TOKEN 변수에 설정해주세요."
fi

echo "---"

# 4. 코스 목록 조회 (캐싱 테스트)
log_info "4. 코스 목록 조회 테스트 (캐싱 테스트)"
log_info "첫 번째 요청 (DB 조회):"
call_api "GET" "/api/courses" "" "전체 코스 목록 조회"

log_info "두 번째 요청 (캐시 조회 - 더 빠름):"
call_api "GET" "/api/courses" "" "전체 코스 목록 조회 (캐시)"

# 5. 특정 코스 조회
log_info "5. 특정 코스 조회 테스트"
call_api "GET" "/api/courses/1" "" "ID 1 코스 조회"

# 6. 사용자 목록 조회
log_info "6. 사용자 목록 조회 테스트"
call_api "GET" "/api/users" "" "전체 사용자 목록 조회"

# 7. 게시글 목록 조회
log_info "7. 게시글 목록 조회 테스트"
call_api "GET" "/api/posts" "" "전체 게시글 목록 조회"

# 8. 인증이 필요한 API 테스트 (토큰이 있는 경우)
if [ -n "$TOKEN" ]; then
    log_info "8. 인증이 필요한 API 테스트"
    
    # 운동기록 + 게시글 작성
    call_auth_api "POST" "/api/posts/with-activityPost" \
        '{"title": "테스트 게시글", "content": "테스트 내용", "activityType": "RUNNING", "startedAt": "2024-01-01T06:00:00", "duration": 1800, "averageSpeed": 10.0, "distance": 5.0, "calorie": 300, "altitude": 50}' \
        "운동기록 + 게시글 작성"
    
    # 주간 리포트 조회
    call_auth_api "GET" "/api/activities/weekly-report" "" "주간 리포트 조회"
    
else
    log_warning "토큰이 없어 인증이 필요한 API 테스트를 건너뜁니다."
fi

# 9. 에러 케이스 테스트
log_info "9. 에러 케이스 테스트"
call_api "GET" "/api/courses/999" "" "존재하지 않는 코스 조회 (404 에러)"

log_success "API 테스트 완료!"
echo "================================"
echo "📋 테스트 결과 요약:"
echo "- 기본 API 호출: 완료"
echo "- 캐싱 테스트: 완료"
echo "- 인증 API: ${TOKEN:+완료}${TOKEN:-토큰 없음}"
echo ""
echo "🔍 추가 테스트:"
echo "- Swagger UI: http://localhost:8080/swagger-ui.html"
echo "- API 문서: http://localhost:8080/api-docs"
