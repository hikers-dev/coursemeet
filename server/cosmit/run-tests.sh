#!/bin/bash

echo "🧪 CourseMeet 테스트 실행 시작..."

# 테스트 환경 설정
export SPRING_PROFILES_ACTIVE=test

echo "📋 테스트 종류:"
echo "1. 전체 테스트 실행"
echo "2. 특정 테스트 클래스 실행"
echo "3. 테스트 결과 상세 보기"
echo "4. 테스트 커버리지 확인"

read -p "실행할 테스트를 선택하세요 (1-4): " choice

case $choice in
    1)
        echo "🚀 전체 테스트 실행 중..."
        ./gradlew test --info
        ;;
    2)
        echo "📝 테스트 클래스 목록:"
        echo "- AuthServiceTest"
        echo "- PostServiceTest"
        echo "- DtoValidationTest"
        echo "- ApiResponseTest"
        read -p "실행할 테스트 클래스명을 입력하세요: " testClass
        echo "🎯 $testClass 테스트 실행 중..."
        ./gradlew test --tests "*$testClass*" --info
        ;;
    3)
        echo "🔍 테스트 결과 상세 보기..."
        ./gradlew test --info --stacktrace
        ;;
    4)
        echo "📊 테스트 커버리지 확인..."
        ./gradlew test jacocoTestReport
        echo "📁 커버리지 리포트: build/reports/jacoco/test/html/index.html"
        ;;
    *)
        echo "❌ 잘못된 선택입니다."
        exit 1
        ;;
esac

echo "✅ 테스트 실행 완료!"
