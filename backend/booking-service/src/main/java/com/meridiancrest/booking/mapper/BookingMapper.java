package com.meridiancrest.booking.mapper;

import com.meridiancrest.booking.domain.Booking;
import com.meridiancrest.booking.dto.BookingDtos.BookingResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.util.List;

/**
 * Booking → BookingResponse mapper.  Two response-only fields
 * ({@code newAccountProvisioned}, {@code provisionedUsername}) are NOT
 * persisted on {@link Booking} — they're decorated by the service layer
 * after the mapper runs.
 */
@Mapper
public interface BookingMapper {

    @Mapping(target = "roomName",              source = "roomNameSnapshot")
    @Mapping(target = "guestName",             source = "guestNameSnapshot")
    @Mapping(target = "guestEmail",            source = "guestEmailSnapshot")
    @Mapping(target = "newAccountProvisioned", constant = "false")
    @Mapping(target = "provisionedUsername",   ignore = true)
    BookingResponse toResponse(Booking booking);

    List<BookingResponse> toResponseList(List<Booking> bookings);
}
