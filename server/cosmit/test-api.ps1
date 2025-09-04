# CourseMeet API 테스트 스크립트 (PowerShell)

$BaseUrl = "http://localhost:8080"
$Token = ""

Write-Host "🚀 CourseMeet API 테스트 시작" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green

# API 호출 함수
function Call-Api {
    param(
        [string]$Method,
        [string]$Endpoint,
        [string]$Data = "",
        [string]$Description
    )
    
    Write-Host "[INFO] $Description" -ForegroundColor Blue
    
    $headers = @{
        "Content-Type" = "application/json"
    }
    
    if ($Data) {
        $response = Invoke-RestMethod -Uri "$BaseUrl$Endpoint" -Method $Method -Headers $headers -Body $Data
    } else {
        $response = Invoke-RestMethod -Uri "$BaseUrl$Endpoint" -Method $Method -Headers $headers
    }
    
    Write-Host "Response: $($response | ConvertTo-Json -Depth 10)" -ForegroundColor Yellow
    Write-Host "---" -ForegroundColor Gray
}

# 인증이 필요한 API 호출 함수
function Call-AuthApi {
    param(
        [string]$Method,
        [string]$Endpoint,
        [string]$Data = "",
        [string]$Description
    )
    
    if (-not $Token) {
        Write-Host "[ERROR] 토큰이 없습니다. 먼저 로그인을 진행해주세요." -ForegroundColor Red
        return
    }
    
    Write-Host "[INFO] $Description" -ForegroundColor Blue
    
    $headers = @{
        "Content-Type" = "application/json"
        "Authorization" = "Bearer $Token"
    }
    
    if ($Data) {
        $response = Invoke-RestMethod -Uri "$BaseUrl$Endpoint" -Method $Method -Headers $headers -Body $Data
    } else {
        $response = Invoke-RestMethod -Uri "$BaseUrl$Endpoint" -Method $Method -Headers $headers
    }
    
    Write-Host "Response: $($response | ConvertTo-Json -Depth 10)" -ForegroundColor Yellow
    Write-Host "---" -ForegroundColor Gray
}

# 1. 카카오 기본 정보 저장
Write-Host "1. 카카오 기본 정보 저장 테스트" -ForegroundColor Cyan
Call-Api -Method "POST" -Endpoint "/api/auth/kakao" -Data '{"kakaoId": "123456789", "email": "test@example.com", "nickname": "테스트유저"}' -Description "카카오 기본 정보 저장"

# 2. 카카오 회원가입 완료
Write-Host "2. 카카오 회원가입 완료 테스트" -ForegroundColor Cyan
Call-Api -Method "POST" -Endpoint "/api/auth/kakao/signup" -Data '{"kakaoId": "123456789", "email": "test@example.com", "nickname": "테스트유저", "phoneNumber": "010-1234-5678", "birthDate": "1990-01-01", "age": 30, "height": 170, "weight": 65, "gender": "남성"}' -Description "카카오 회원가입 완료"

# 3. 카카오 로그인 (토큰 획득)
Write-Host "3. 카카오 로그인 테스트" -ForegroundColor Cyan
try {
    $loginResponse = Invoke-RestMethod -Uri "$BaseUrl/api/auth/kakao/login" -Method "POST" -Headers @{"Content-Type" = "application/json"} -Body '{"kakaoId": "123456789"}'
    
    Write-Host "Login Response: $($loginResponse | ConvertTo-Json -Depth 10)" -ForegroundColor Yellow
    
    if ($loginResponse.data.accessToken) {
        $Token = $loginResponse.data.accessToken
        Write-Host "[SUCCESS] 토큰 획득 성공: $($Token.Substring(0, [Math]::Min(20, $Token.Length)))..." -ForegroundColor Green
    } else {
        Write-Host "[ERROR] 토큰 획득 실패" -ForegroundColor Red
        $Token = ""
    }
} catch {
    Write-Host "[ERROR] 로그인 실패: $($_.Exception.Message)" -ForegroundColor Red
    $Token = ""
}

Write-Host "---" -ForegroundColor Gray

# 4. 코스 목록 조회 (캐싱 테스트)
Write-Host "4. 코스 목록 조회 테스트 (캐싱 테스트)" -ForegroundColor Cyan
Write-Host "[INFO] 첫 번째 요청 (DB 조회):" -ForegroundColor Blue
Call-Api -Method "GET" -Endpoint "/api/courses" -Description "전체 코스 목록 조회"

Write-Host "[INFO] 두 번째 요청 (캐시 조회 - 더 빠름):" -ForegroundColor Blue
Call-Api -Method "GET" -Endpoint "/api/courses" -Description "전체 코스 목록 조회 (캐시)"

# 5. 특정 코스 조회
Write-Host "5. 특정 코스 조회 테스트" -ForegroundColor Cyan
Call-Api -Method "GET" -Endpoint "/api/courses/1" -Description "ID 1 코스 조회"

# 6. 사용자 목록 조회
Write-Host "6. 사용자 목록 조회 테스트" -ForegroundColor Cyan
Call-Api -Method "GET" -Endpoint "/api/users" -Description "전체 사용자 목록 조회"

# 7. 게시글 목록 조회
Write-Host "7. 게시글 목록 조회 테스트" -ForegroundColor Cyan
Call-Api -Method "GET" -Endpoint "/api/posts" -Description "전체 게시글 목록 조회"

# 8. 인증이 필요한 API 테스트 (토큰이 있는 경우)
if ($Token) {
    Write-Host "8. 인증이 필요한 API 테스트" -ForegroundColor Cyan
    
    # 운동기록 + 게시글 작성
    Call-AuthApi -Method "POST" -Endpoint "/api/posts/with-activityPost" -Data '{"title": "테스트 게시글", "content": "테스트 내용", "activityType": "RUNNING", "startedAt": "2024-01-01T06:00:00", "duration": 1800, "averageSpeed": 10.0, "distance": 5.0, "calorie": 300, "altitude": 50}' -Description "운동기록 + 게시글 작성"
    
    # 주간 리포트 조회
    Call-AuthApi -Method "GET" -Endpoint "/api/activities/weekly-report" -Description "주간 리포트 조회"
    
} else {
    Write-Host "[WARNING] 토큰이 없어 인증이 필요한 API 테스트를 건너뜁니다." -ForegroundColor Yellow
}

# 9. 에러 케이스 테스트
Write-Host "9. 에러 케이스 테스트" -ForegroundColor Cyan
try {
    Call-Api -Method "GET" -Endpoint "/api/courses/999" -Description "존재하지 않는 코스 조회 (404 에러)"
} catch {
    Write-Host "[INFO] 예상된 에러: $($_.Exception.Message)" -ForegroundColor Blue
}

Write-Host "[SUCCESS] API 테스트 완료!" -ForegroundColor Green
Write-Host "================================" -ForegroundColor Green
Write-Host "📋 테스트 결과 요약:" -ForegroundColor Cyan
Write-Host "- 기본 API 호출: 완료" -ForegroundColor White
Write-Host "- 캐싱 테스트: 완료" -ForegroundColor White
Write-Host "- 인증 API: $(if ($Token) { '완료' } else { '토큰 없음' })" -ForegroundColor White
Write-Host ""
Write-Host "🔍 추가 테스트:" -ForegroundColor Cyan
Write-Host "- Swagger UI: http://localhost:8080/swagger-ui.html" -ForegroundColor White
Write-Host "- API 문서: http://localhost:8080/api-docs" -ForegroundColor White
