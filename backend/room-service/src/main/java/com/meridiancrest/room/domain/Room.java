package com.meridiancrest.room.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;

/**
 * A bookable unit at The Meridian Crest.  Catalog data lives here; availability
 * is derived by joining against {@code bookings.bookings} via the search query.
 */
@Entity
@Table(name = "rooms")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Room {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /** URL-friendly slug — e.g. "del-01-cedar". */
    @Column(nullable = false, unique = true, length = 64)
    private String slug;

    @Column(nullable = false, length = 120)
    private String name;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 16)
    private RoomCategory category;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerNight;

    @Column(nullable = false)
    private int maxGuests;

    @Column(nullable = false)
    private int bedrooms;

    @Column(nullable = false, length = 32)
    private String bathroomsLabel;     // "1.5 Bathrooms" — human-friendly

    @Column(nullable = false, length = 200)
    private String tagline;

    @Column(columnDefinition = "TEXT")
    private String description;

    /** Comma-separated. Plenty small for a single hotel. */
    @Column(columnDefinition = "TEXT")
    private String amenitiesCsv;

    @Column(length = 80)
    private String location;

    @Column(nullable = false)
    private double rating;

    @Column(nullable = false)
    private int reviewCount;
}
