package com.meridiancrest.room.dto;

import com.meridiancrest.room.domain.RoomCategory;

import java.math.BigDecimal;
import java.util.List;

public class RoomDtos {

    public record RoomResponse(
            Long id,
            String slug,
            String name,
            RoomCategory category,
            BigDecimal pricePerNight,
            int maxGuests,
            int bedrooms,
            String bathroomsLabel,
            String tagline,
            String description,
            List<String> amenities,
            String location,
            double rating,
            int reviewCount
    ) {}
}
