package com.meridiancrest.user.dto;

import com.meridiancrest.user.domain.Role;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

import java.time.Instant;

/**
 * All DTOs for the user service.  Records are immutable, get free
 * Jackson serialization, and pair cleanly with MapStruct.
 */
public final class UserDtos {

    private UserDtos() {}

    // ---- Inbound -------------------------------------------------------

    @Schema(description = "Explicit registration form payload")
    public record RegisterRequest(
            @NotBlank @Size(max = 80)             String firstName,
            @NotBlank @Size(max = 80)             String lastName,
            @NotBlank @Email @Size(max = 160)     String email,
            @Size(max = 32)                       String phone,
            @NotBlank @Size(min = 4, max = 100)   String password
    ) {}

    @Schema(description = "Implicit-account provisioning request used by booking-service")
    public record ImplicitRegisterRequest(
            @NotBlank String firstName,
            @NotBlank String lastName,
            @NotBlank @Email String email,
            String phone
    ) {}

    @Schema(description = "Login credentials — accepts either username or email")
    public record LoginRequest(
            @NotBlank String usernameOrEmail,
            @NotBlank String password
    ) {}

    // ---- Outbound ------------------------------------------------------

    @Schema(description = "Public projection of a user account (no password hash)")
    public record UserResponse(
            Long    id,
            String  firstName,
            String  lastName,
            String  email,
            String  username,
            String  phone,
            Role    role,
            boolean implicitlyCreated,
            Instant createdAt
    ) {}

    @Schema(description = "Issued JWT + the authenticated user")
    public record LoginResponse(
            String token,
            String tokenType,
            long   expiresInSeconds,
            UserResponse user
    ) {}
}
