# ==============================================================================
#  discovery-service — multi-stage Maven build
# ------------------------------------------------------------------------------
#  Build context = backend/  (so we can see the parent pom and sibling modules)
#  Build:  docker build -f discovery-service/Dockerfile -t meridian/discovery .
# ==============================================================================

# ---- Stage 1: build (JDK 25 LTS) --------------------------------------------
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /workspace

# Parent pom (needed for the reactor)
COPY pom.xml ./pom.xml

# This module's pom for dependency caching
COPY discovery-service/pom.xml ./discovery-service/pom.xml

# Warm the local Maven cache so source edits don't re-download dependencies
RUN mvn -B -f pom.xml -pl discovery-service -am dependency:go-offline -DskipTests || true

# Now copy the sources and produce the jar
COPY discovery-service/src ./discovery-service/src
RUN mvn -B -f pom.xml -pl discovery-service -am clean package -DskipTests

# ---- Stage 2: runtime (JDK 25 LTS JRE) --------------------------------------
FROM eclipse-temurin:21-jre-alpine
RUN apk add --no-cache wget && \
    addgroup -S spring && adduser -S spring -G spring
USER spring:spring
WORKDIR /app

COPY --from=build /workspace/discovery-service/target/*.jar /app/app.jar

EXPOSE 8761
# JDK 21 tuning:
#   -XX:+UseZGC           generational ZGC (low-pause GC, GA in 21)
#   -XX:MaxRAMPercentage  let the container memory limit drive heap sizing
ENV JAVA_OPTS="-XX:+UseContainerSupport -XX:MaxRAMPercentage=75 -XX:+UseZGC"
ENTRYPOINT ["sh", "-c", "exec java $JAVA_OPTS -jar /app/app.jar"]
