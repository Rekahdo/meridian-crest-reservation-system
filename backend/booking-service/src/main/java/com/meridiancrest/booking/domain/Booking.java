package com.meridiancrest.booking.domain;

import jakarta.persistence.*;
import lombok.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

/**
 * A single reservation.  Owned by booking-service exclusively.
 *
 * <p>{@code userId} and {@code roomId} are <em>foreign references</em>, NOT
 * JPA relationships — they point at rows in sibling-service schemas
 * ({@code users.user_accounts}, {@code rooms.rooms}).  Cross-service joins
 * are deliberately avoided so each service can evolve its storage independently.
 */
@Entity
@Table(name = "bookings", indexes = {
        @Index(name = "ix_bookings_room",   columnList = "roomId"),
        @Index(name = "ix_bookings_user",   columnList = "userId"),
        @Index(name = "ix_bookings_status", columnList = "status"),
        @Index(name = "ix_bookings_range",  columnList = "checkIn, checkOut")
})
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 16, unique = true)
    private String confirmation;

    @Column(nullable = false) private Long roomId;
    @Column(nullable = false) private Long userId;

    /** Denormalized snapshots for fast admin grid rendering. */
    @Column(nullable = false, length = 120) private String roomNameSnapshot;
    @Column(nullable = false, length = 160) private String guestNameSnapshot;
    @Column(nullable = false, length = 160) private String guestEmailSnapshot;

    @Column(nullable = false) private LocalDate checkIn;
    @Column(nullable = false) private LocalDate checkOut;
    @Column(nullable = false) private int      guests;
    @Column(nullable = false) private int      nights;

    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal pricePerNight;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal subtotal;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal taxes;
    @Column(nullable = false, precision = 10, scale = 2) private BigDecimal total;

    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 16)
    private PaymentMethod paymentMethod;

    @Enumerated(EnumType.STRING) @Column(nullable = false, length = 24)
    private BookingStatus status;

    @Column(nullable = false) private Instant createdAt;
    private Instant updatedAt;

    @PrePersist  void onCreate() { createdAt = Instant.now(); updatedAt = createdAt; }
    @PreUpdate   void onUpdate() { updatedAt = Instant.now(); }
}
