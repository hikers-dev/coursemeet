FROM openjdk:17-jdk-slim
COPY server/cosmit/build/libs/cosmit-0.0.1-SNAPSHOT.jar app.jar
ENTRYPOINT ["java", "-jar", "/app.jar"]