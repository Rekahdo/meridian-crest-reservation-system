package com.meridiancrest.booking.client.dto;

import java.math.BigDecimal;
import java.util.List;

/** Booking-service's local read-model of a Room as published by room-service. */
public record RoomView(
        Long     id,
        String   slug,
        String   name,
        String   category,
        BigDecimal pricePerNight,
        int      maxGuests,
        int      bedrooms,
        String   bathroomsLabel,
        String   tagline,
        String   description,
        List<String> amenities,
        String   location,
        double   rating,
        int      reviewCount
) {}
