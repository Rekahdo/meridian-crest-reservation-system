package com.meridiancrest.booking.repository;

import com.meridiancrest.booking.domain.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

public interface BookingRepository extends JpaRepository<Booking, Long> {

    /** Admin grid — every booking, newest first. */
    List<Booking> findAllByOrderByCreatedAtDesc();

    /**
     * Conflict detection — does the requested window overlap any active
     * booking for the same room?  Active = not CANCELLED.
     */
    @Query("""
        SELECT COUNT(b) FROM Booking b
        WHERE b.roomId  = :roomId
          AND b.status <> com.meridiancrest.booking.domain.BookingStatus.CANCELLED
          AND b.checkIn  <  :checkOut
          AND b.checkOut >  :checkIn
        """)
    long countConflicting(@Param("roomId") Long roomId,
                          @Param("checkIn") LocalDate checkIn,
                          @Param("checkOut") LocalDate checkOut);

    /**
     * Used by room-service (via Feign) to compute availability:
     * the set of room ids that have an active overlapping booking.
     */
    @Query("""
        SELECT DISTINCT b.roomId FROM Booking b
        WHERE b.status <> com.meridiancrest.booking.domain.BookingStatus.CANCELLED
          AND b.checkIn  <  :checkOut
          AND b.checkOut >  :checkIn
        """)
    Set<Long> findOccupiedRoomIds(@Param("checkIn")  LocalDate checkIn,
                                  @Param("checkOut") LocalDate checkOut);
}
