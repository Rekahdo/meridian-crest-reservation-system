package com.meridiancrest.booking.client.dto;

import java.time.Instant;

/**
 * Read-only projection of a UserAccount as returned by user-service.
 * Lives here (not as a shared module) so booking-service is decoupled
 * from user-service's internal evolution.
 */
public record UserView(
        Long    id,
        String  firstName,
        String  lastName,
        String  email,
        String  username,
        String  phone,
        String  role,
        boolean implicitlyCreated,
        Instant createdAt
) {}
