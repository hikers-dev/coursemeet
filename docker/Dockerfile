<<<<<<< HEAD
FROM openjdk:17-jdk-slim
COPY server/cosmit/build/libs/cosmit-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]
=======
FROM openjdk:17-jdk-slim

# # 보안 업데이트
# RUN apt-get update && apt-get upgrade -y && rm -rf /var/lib/apt/lists/*

# 애플리케이션 사용자 생성
RUN groupadd -r appuser && useradd -r -g appuser appuser

# 작업 디렉토리 설정
WORKDIR /app

# JAR 파일 복사
COPY server/cosmit/build/libs/cosmit-0.0.1-SNAPSHOT.jar app.jar

# 권한 설정
RUN chown appuser:appuser app.jar

# 사용자 변경
USER appuser

# 헬스체크 포트 노출
EXPOSE 8080

# JVM 옵션 설정 (메모리 최적화)
ENTRYPOINT ["java", \
    "-Xms512m", \
    "-Xmx1024m", \
    "-XX:+UseG1GC", \
    "-XX:+UseContainerSupport", \
    "-Djava.security.egd=file:/dev/./urandom", \
    "-jar", "/app/app.jar"]
>>>>>>> 07b0382 (feat: 서버개발)
