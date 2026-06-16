# The Meridian Crest Hotel — Backend Platform

A Spring Cloud microservices reservation platform.

## Stack

| Layer | Tech |
|---|---|
| Language / Build | **Java 25 LTS**, Maven 3.9 multi-module |
| Framework | **Spring Boot 3.5.14**, **Spring Cloud 2025.0.0 (Northfields)** |
| Concurrency | **Virtual threads** (`spring.threads.virtual.enabled=true`) on every data service |
| Service discovery | Netflix Eureka |
| API gateway | Spring Cloud Gateway (reactive Netty) |
| Inter-service comms | **OpenFeign** (declarative) + Spring Cloud LoadBalancer |
| Persistence | **MySQL 8.4**, Spring Data JPA, Flyway migrations |
| Security | Spring Security + BCrypt + JWT (JJWT 0.12) |
| Container | Multi-stage Dockerfiles (`eclipse-temurin:25-jre-alpine`), Docker Compose orchestration |
| JVM tuning | Generational ZGC (`-XX:+UseZGC`), container-aware heap sizing |

## Why Java 25 LTS (and not 26)

Java 25 went GA in **September 2026** as the current LTS, with vendor support
through at least 2031. Java 26 is still pre-GA (scheduled March 2027) and has
no production Docker images or Spring certifications yet.

We pair Java 25 with **Spring Boot 3.5.14** + **Spring Cloud 2025.0.0**
(Northfields) — the maintainers confirmed Java 25 readiness in
[spring-boot#47245](https://github.com/spring-projects/spring-boot/issues/47245).

We deliberately stayed on the Boot 3.5 line (not 4.0) to avoid the breaking
changes in Spring Cloud Gateway 2025.1.x:

* Artifact rename: `spring-cloud-starter-gateway` →
  `spring-cloud-starter-gateway-server-webflux`
* Config-prefix rename: `spring.cloud.gateway.*` →
  `spring.cloud.gateway.server.webflux.*`
* Open OpenFeign auto-config regressions on Boot 4.0.2

### What we use from Java 25

* **Virtual threads** — every Tomcat request handler in user/room/booking
  service runs on a virtual thread. The booking-service's OpenFeign calls
  to user-service and room-service become free to block without consuming
  a platform thread, so the Conditional User Interception matrix scales
  linearly with cores.
* **Generational ZGC** (`-XX:+UseZGC`) — sub-millisecond pause times,
  enabled in every service's `JAVA_OPTS`.
* **Pattern matching for switch** (final) — useful for handling
  `BookingStatus` transitions in any future state-machine refactor.
* **Stream gatherers** — available for ad-hoc aggregations in admin reports.

## Topology

```
                      ┌──────────────────────────────────────┐
   React :5173 ─────▶ │  gateway-service        :8080        │
                      │  Spring Cloud Gateway (reactive)     │
                      └────┬─────────────┬─────────────┬─────┘
                           │             │             │
                           ▼             ▼             ▼
                   /api/auth/**   /api/rooms/**   /api/bookings/**
                       user-service :8081  room-service :8082  booking-service :8083
                           │             │             │
                           │             │             │
                           │             └──Feign─┐    │
                           │             ◀────────┤    │
                           └────Feign────────────────  │
                                                  ▲    │
                                                  │    │
                                                  └────┘  (Feign calls
                                                          for the
                                                          Conditional User
                                                          Interception
                                                          matrix)

           discovery-service (Eureka)  :8761  ◀────────── all register / discover

                                  MySQL 8.4 :3306
                                      ├── meridian_users     (user-service)
                                      ├── meridian_rooms     (room-service)
                                      └── meridian_bookings  (booking-service)
```

## Inter-service communication (OpenFeign + Eureka)

Two Feign clients drive the business workflows:

| Caller | Callee | Purpose |
|---|---|---|
| `booking-service` → `UserClient` | `user-service` | **Conditional User Interception** — `findByEmail` for Condition A, `registerImplicit` for Condition B |
| `booking-service` → `RoomClient` | `room-service` | Fetch authoritative price + capacity when creating a booking |
| `room-service` → `BookingClient` | `booking-service` | Get occupied room ids during availability search |

Every `@FeignClient` resolves through Eureka — **no hostnames are hardcoded**.
The `name = "user-service"` attribute is the Eureka service ID; Spring Cloud
LoadBalancer picks a live instance for each call.

## Conditional User Interception matrix

During checkout `booking-service` orchestrates user identity resolution:

1. **Condition A — pre-registered user.**
   `UserClient.findByEmail(email)` returns the existing user → bind PK.
2. **Condition B — first-time anonymous guest.**
   `UserClient.registerImplicit({firstName, lastName, email, phone})`
   provisions a new account where
   `username = firstName` and `passwordHash = BCrypt(lastName)`.
   The response flags `newAccountProvisioned: true` so the React
   confirmation screen can show the auto-generated credentials.

## Quickstart

```bash
cd backend
docker compose up --build       # full platform (~2 min cold start)

# Health checks
curl http://localhost:8761                  # Eureka dashboard
curl http://localhost:8080/api/rooms        # via gateway
curl "http://localhost:8080/api/rooms/search?checkIn=2026-04-12&checkOut=2026-04-15&guests=2"

# Create a booking (triggers the Feign-orchestrated Conditional User Interception)
curl -X POST http://localhost:8080/api/bookings \
  -H 'Content-Type: application/json' \
  -d '{
        "roomId": 1,
        "checkIn": "2026-04-12",
        "checkOut": "2026-04-15",
        "guests": 2,
        "paymentMethod": "PAY_AT_HOTEL",
        "firstName": "Jane",
        "lastName":  "Doe",
        "email":     "jane@doe.test",
        "phone":     "+1 415 555 0123"
      }'

# Login as the seeded admin
curl -X POST http://localhost:8080/api/auth/login \
  -H 'Content-Type: application/json' \
  -d '{"usernameOrEmail":"admin@meridiancrest.com","password":"meridian123"}'

docker compose down -v          # stop + drop the MySQL volume
```

## Port map

| Service | Host port | Container port |
|---|---|---|
| gateway-service | 8080 | 8080 |
| discovery-service (Eureka) | 8761 | 8761 |
| user-service | 8081 | 8081 |
| room-service | 8082 | 8082 |
| booking-service | 8083 | 8083 |
| mysql | 3306 | 3306 |

## Why one MySQL with per-service databases?

In Postgres a "schema" gives you logical isolation inside one database. MySQL
uses "database" as the equivalent unit, so each service gets its own database
(`meridian_users`, `meridian_rooms`, `meridian_bookings`) on a shared MySQL
instance. The application user has grants only on those three. In production
you would split these onto separate MySQL clusters; the JDBC URLs are env-driven
so it's a config change, not a code change.

---

## Flyway integration

Every domain service owns its own migration history. Schema and seed data are
separated into **versioned** (`V__`) and **repeatable** (`R__`) migrations:

```
user-service/src/main/resources/db/migration/
   V1__init_users.sql        (locked once applied)
   V2__indexes_users.sql     (locked once applied)
   R__seed_admin.sql         (re-applied automatically when checksum changes)

room-service/src/main/resources/db/migration/
   V1__init_rooms.sql
   V2__indexes_rooms.sql
   R__seed_rooms.sql         ← edit anytime to evolve the 20-suite catalog

booking-service/src/main/resources/db/migration/
   V1__init_bookings.sql
   V2__indexes_bookings.sql
```

### How it runs

* On app startup Spring Boot invokes Flyway **before** Hibernate validates
  the schema (`spring.jpa.hibernate.ddl-auto=validate`). If a migration fails,
  the service refuses to start — preventing drift between code and DB.
* `validate-on-migrate=true` aborts if any applied script's checksum no longer
  matches its file (someone edited a versioned migration).
* `clean-disabled=true` is set everywhere — `flyway:clean` is a foot-gun.
* `baseline-on-migrate=true` lets Flyway adopt a pre-existing database
  (useful when introducing Flyway into a legacy environment).

### Inspect from the React Admin Dashboard

Each service exposes a public read-only endpoint through the gateway:

| Gateway URL | Service |
|---|---|
| `GET http://localhost:8080/api/users/migrations`    | user-service |
| `GET http://localhost:8080/api/rooms/migrations`    | room-service |
| `GET http://localhost:8080/api/bookings/migrations` | booking-service |

Response shape:

```json
{
  "service": "room-service",
  "currentVersion": "2",
  "currentState": "Success",
  "pending": [],
  "failed":  [],
  "migrations": [
    { "type": "SQL", "version": "1", "description": "init rooms",
      "script": "V1__init_rooms.sql", "state": "Success",
      "installedAt": "2026-04-12T09:11:04Z", "executionMs": 86 },
    { "type": "SQL", "version": "2", "description": "indexes rooms",
      "script": "V2__indexes_rooms.sql", "state": "Success", ... },
    { "type": "SQL", "version": null, "description": "seed rooms",
      "script": "R__seed_rooms.sql",   "state": "Success", ... }
  ]
}
```

For deeper access (`outOfOrder`, repair history, raw schemas) the actuator
endpoint is also exposed inside the container network:
`http://<service>:80xx/actuator/flyway`.

### Out-of-band CLI operations (CI/CD, hotfix, audit)

The `flyway-maven-plugin` is wired into every data-service POM. Run from
the repo root:

```bash
# Inspect migration status against a target DB
mvn -pl user-service flyway:info \
    -Dflyway.url='jdbc:mysql://localhost:3306/meridian_users' \
    -Dflyway.user=meridian -Dflyway.password=meridian

# Apply pending migrations (CI/CD deploys, before app boots)
mvn -pl user-service    flyway:migrate
mvn -pl room-service    flyway:migrate
mvn -pl booking-service flyway:migrate

# Validate checksums (CI quality gate)
mvn -pl room-service flyway:validate

# Mark a failed migration as resolved
mvn -pl booking-service flyway:repair
```

> ⚠️ `flyway:clean` is intentionally disabled via `cleanDisabled=true`.
> A typo in production would erase the database.

### Editing the room catalog

Because the 20 suites are seeded by a **repeatable** migration
(`R__seed_rooms.sql` with `ON DUPLICATE KEY UPDATE`), edit the file and
restart room-service — Flyway will re-apply it and the catalog updates
in place. No version bump needed.
