package com.meridiancrest.room;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.cloud.client.discovery.EnableDiscoveryClient;
import org.springframework.cloud.openfeign.EnableFeignClients;

/**
 * Domain owner for ROOMS. Exposes the critical availability-search
 * endpoint used by the landing page search widget.
 *
 * <p>Uses OpenFeign to ask booking-service for occupancy data — keeps each
 * service's database private (no cross-schema joins).
 */
@SpringBootApplication
@EnableDiscoveryClient
@EnableFeignClients
public class RoomServiceApplication {

    public static void main(String[] args) {
        SpringApplication.run(RoomServiceApplication.class, args);
    }
}
