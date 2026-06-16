package com.meridiancrest.booking.domain;

/**
 * Lifecycle states of a reservation.
 *
 * <p>State machine:
 * <pre>
 *   PENDING_HOTEL_PAYMENT ─┐
 *   CONFIRMED ─────────────┼──► CHECKED_IN ──► COMPLETED
 *                          └──► CANCELLED
 * </pre>
 */
public enum BookingStatus {
    CONFIRMED,
    PENDING_HOTEL_PAYMENT,
    CHECKED_IN,
    COMPLETED,
    CANCELLED
}
