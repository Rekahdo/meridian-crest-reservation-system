package com.meridiancrest.booking.client.dto;

/** Body sent to user-service POST /api/users/implicit. */
public record ImplicitRegisterRequest(
        String firstName,
        String lastName,
        String email,
        String phone
) {}
