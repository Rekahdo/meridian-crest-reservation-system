package com.meridiancrest.booking;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Reservation orchestrator.
 *
 * <p>{@link EnableFeignClients} turns on declarative HTTP clients used for
 * the Conditional User Interception matrix:
 * <ul>
 *   <li><b>Condition A</b> — a {@code UserFeignClient#getByEmail} call
 *       returns an existing profile → attach its entity PK.</li>
 *   <li><b>Condition B</b> — no profile found → Feign-call
 *       {@code POST /api/auth/register} with {@code username=firstName}
 *       and {@code password=BCrypt(lastName)} then attach the new PK.</li>
 * </ul>
 * Transaction finalization sets
 * {@code status = CONFIRMED} for online payments or
 * {@code PENDING_HOTEL_PAYMENT} for pay-at-hotel selections.
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class BookingServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(BookingServiceApplication.class, args);
    }
}
