# ==============================================================================
#  user-service — multi-stage Maven build
# ==============================================================================
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml ./pom.xml
COPY user-service/pom.xml ./user-service/pom.xml
RUN mvn -B -f pom.xml -pl user-service -am dependency:go-offline -DskipTests || true
COPY user-service/src ./user-service/src
RUN mvn -B -f pom.xml -pl user-service -am clean package -DskipTests

FROM eclipse-temurin:21-jre-alpine
RUN apk add --no-cache wget && \
    addgroup -S spring && adduser -S spring -G spring
USER spring:spring
WORKDIR /app
COPY --from=build /workspace/user-service/target/*.jar /app/app.jar
EXPOSE 8081
# JDK 21: generational ZGC + container-aware heap sizing
ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75 -XX:+UseZGC"
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar /app/app.jar"]
