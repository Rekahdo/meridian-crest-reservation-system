package com.meridiancrest.user;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;

/**
 * Owner of the {@code USERS} domain:
 * <ul>
 *   <li>{@code POST /api/auth/register} — custom registration (unique email check)</li>
 *   <li>{@code POST /api/auth/login}    — returns JWT</li>
 *   <li>{@code GET  /api/users/by-email}— used internally by booking-service
 *                                          for Conditional-User-Interception
 *                                          (pre-registered vs. first-time).</li>
 * </ul>
 */
@SpringBootApplication
@EnableDiscoveryClient
public class UserServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(UserServiceApplication.class, args);
    }
}
