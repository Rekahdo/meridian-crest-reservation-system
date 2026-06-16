package com.meridiancrest.booking.dto;

import com.meridiancrest.booking.domain.BookingStatus;
import com.meridiancrest.booking.domain.PaymentMethod;
import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

public final class BookingDtos {

    private BookingDtos() {}

    @Schema(description = "Payload from the React Checkout stepper")
    public record CreateBookingRequest(
            @NotNull(message = "roomId is required") Long roomId,
            @NotNull(message = "checkIn is required") LocalDate checkIn,
            @NotNull(message = "checkOut is required") LocalDate checkOut,
            @Min(value = 1,  message = "at least 1 guest")
            @Max(value = 10, message = "max 10 guests") int guests,
            @NotNull(message = "paymentMethod is required") PaymentMethod paymentMethod,

            @NotBlank(message = "firstName is required") String firstName,
            @NotBlank(message = "lastName is required")  String lastName,
            @NotBlank @Email(message = "valid email required") String email,
            String phone
    ) {}

    @Schema(description = "Server-side projection of a persisted reservation")
    public record BookingResponse(
            Long id,
            String confirmation,
            Long  roomId,
            String roomName,
            Long  userId,
            String guestName,
            String guestEmail,
            LocalDate checkIn,
            LocalDate checkOut,
            int guests,
            int nights,
            BigDecimal pricePerNight,
            BigDecimal subtotal,
            BigDecimal taxes,
            BigDecimal total,
            PaymentMethod paymentMethod,
            BookingStatus status,
            boolean newAccountProvisioned,
            String  provisionedUsername,
            Instant createdAt
    ) {}

    @Schema(description = "Admin status-transition request")
    public record UpdateStatusRequest(@NotNull BookingStatus status) {}
}
