# ==============================================================================
#  gateway-service — multi-stage Maven build
# ==============================================================================
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace
COPY pom.xml ./pom.xml
COPY gateway-service/pom.xml ./gateway-service/pom.xml
RUN mvn -B -f pom.xml -pl gateway-service -am dependency:go-offline -DskipTests || true
COPY gateway-service/src ./gateway-service/src
RUN mvn -B -f pom.xml -pl gateway-service -am clean package -DskipTests

FROM eclipse-temurin:21-jre-alpine
RUN apk add --no-cache wget && \
    addgroup -S spring && adduser -S spring -G spring
USER spring:spring
WORKDIR /app
COPY --from=build /workspace/gateway-service/target/*.jar /app/app.jar
EXPOSE 8080
# JDK 21: generational ZGC + container-aware heap sizing
ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75 -XX:+UseZGC"
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar /app/app.jar"]
