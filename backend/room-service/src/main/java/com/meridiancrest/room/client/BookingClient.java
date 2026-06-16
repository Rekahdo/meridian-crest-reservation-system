package com.meridiancrest.room.client;

import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;

import java.time.LocalDate;
import java.util.Set;

/**
 * OpenFeign client into <b>booking-service</b>.  Used by the availability
 * search to find which rooms are blocked for a given date window.
 *
 * <p>Resolves through Eureka — no URL is hardcoded.
 */
@FeignClient(name = "booking-service")
public interface BookingClient {

    /**
     * Returns the set of {@code room_id}s that have an overlapping, active
     * booking (CONFIRMED / PENDING_HOTEL_PAYMENT / CHECKED_IN) within the
     * supplied window.
     */
    @GetMapping("/api/bookings/occupied-rooms")
    Set<Long> occupiedRoomIds(
            @RequestParam("checkIn")  @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam("checkOut") @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut
    );
}
