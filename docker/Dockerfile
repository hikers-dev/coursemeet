FROM eclipse-temurin:21-jdk

# 작업 디렉토리 설정
WORKDIR /app

# JAR 파일 복사
COPY server/cosmit/build/libs/cosmit-0.0.1-SNAPSHOT.jar app.jar

# 헬스체크 포트 노출
EXPOSE 8080

# JVM 옵션 설정 (메모리 최적화)
ENTRYPOINT ["java", "-jar", "/app/app.jar"]
