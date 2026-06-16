package com.meridiancrest.booking.web;

import com.meridiancrest.booking.dto.BookingDtos.*;
import com.meridiancrest.booking.service.BookingService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.hateoas.CollectionModel;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;
import java.time.LocalDate;
import java.util.List;
import java.util.Set;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.linkTo;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.methodOn;

/**
 * Routed via gateway:  <code>/api/bookings/**</code>
 */
@Tag(name = "Bookings", description = "Reservation lifecycle + availability checks")
@RestController
@RequestMapping("/api/bookings")
@RequiredArgsConstructor
public class BookingController {

    private final BookingService bookings;

    @Operation(summary = "Create a reservation (triggers Conditional User Interception)")
    @PostMapping
    public ResponseEntity<EntityModel<BookingResponse>> create(@Valid @RequestBody CreateBookingRequest req) {
        BookingResponse out = bookings.create(req);
        return ResponseEntity.created(URI.create("/api/bookings/" + out.id())).body(withLinks(out));
    }

    @Operation(summary = "List all reservations (admin grid)")
    @GetMapping
    public CollectionModel<EntityModel<BookingResponse>> list() {
        List<EntityModel<BookingResponse>> items = bookings.listAll().stream().map(this::withLinks).toList();
        return CollectionModel.of(items,
                linkTo(methodOn(BookingController.class).list()).withSelfRel());
    }

    @Operation(summary = "Fetch a single reservation by id")
    @GetMapping("/{id}")
    public EntityModel<BookingResponse> get(@PathVariable Long id) {
        return withLinks(bookings.get(id));
    }

    @Operation(summary = "Patch the status of a reservation (admin)")
    @PatchMapping("/{id}/status")
    public EntityModel<BookingResponse> updateStatus(@PathVariable Long id,
                                                     @Valid @RequestBody UpdateStatusRequest req) {
        return withLinks(bookings.updateStatus(id, req.status()));
    }

    @Operation(summary = "Internal: room ids blocked in [checkIn, checkOut) (used by room-service)")
    @GetMapping("/occupied-rooms")
    public Set<Long> occupiedRooms(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut
    ) {
        return bookings.occupiedRoomIds(checkIn, checkOut);
    }

    private EntityModel<BookingResponse> withLinks(BookingResponse b) {
        return EntityModel.of(b,
                linkTo(methodOn(BookingController.class).get(b.id())).withSelfRel(),
                linkTo(methodOn(BookingController.class).list()).withRel("collection"));
    }
}
