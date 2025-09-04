#!/bin/bash

# CourseMeet 프로덕션 배포 스크립트

set -e

echo "🚀 CourseMeet 프로덕션 배포 시작..."

# 1. 환경변수 파일 확인
if [ ! -f .env ]; then
    echo "❌ .env 파일이 없습니다. env.prod.template을 복사하여 .env 파일을 생성하세요."
    exit 1
fi

# 2. 기존 컨테이너 정리
echo "🧹 기존 컨테이너 정리 중..."
docker-compose -f docker-compose.prod.yml down --remove-orphans

# 3. 이미지 빌드
echo "🔨 Docker 이미지 빌드 중..."
docker build -t courseMeet:latest .

# 4. 컨테이너 시작
echo "📦 컨테이너 시작 중..."
docker-compose -f docker-compose.prod.yml up -d

# 5. 헬스체크
echo "🏥 헬스체크 중..."
sleep 30

# 6. 애플리케이션 상태 확인
if curl -f http://localhost:8080/actuator/health; then
    echo "✅ 배포 성공! 애플리케이션이 정상적으로 실행 중입니다."
    echo "🌐 API 서버: http://localhost:8080"
    echo "📚 Swagger UI: http://localhost:8080/swagger-ui.html"
else
    echo "❌ 배포 실패! 애플리케이션 상태를 확인하세요."
    docker-compose -f docker-compose.prod.yml logs springboot
    exit 1
fi

echo "🎉 배포 완료!"
