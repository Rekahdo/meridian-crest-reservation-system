package com.meridiancrest.room.web;

import com.meridiancrest.room.domain.Room;
import com.meridiancrest.room.dto.RoomDtos.RoomResponse;
import com.meridiancrest.room.mapper.RoomMapper;
import com.meridiancrest.room.service.RoomService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.constraints.Min;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.hateoas.CollectionModel;
import org.springframework.hateoas.EntityModel;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.linkTo;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.methodOn;

/**
 * Public catalog + availability surface.  Routed via gateway: <code>/api/rooms/**</code>.
 */
@Tag(name = "Rooms", description = "Suite catalog + availability search")
@Validated
@RestController
@RequestMapping("/api/rooms")
@RequiredArgsConstructor
public class RoomController {

    private final RoomService rooms;
    private final RoomMapper  mapper;

    @Operation(summary = "List the full 20-suite catalog (HAL collection)")
    @GetMapping
    public CollectionModel<EntityModel<RoomResponse>> list() {
        List<EntityModel<RoomResponse>> items = mapper.toResponseList(rooms.findAll()).stream()
                .map(this::withLinks).toList();
        return CollectionModel.of(items,
                linkTo(methodOn(RoomController.class).list()).withSelfRel(),
                linkTo(methodOn(RoomController.class).search(LocalDate.now(), LocalDate.now().plusDays(1), 1)).withRel("search"));
    }

    @Operation(summary = "Fetch a single room by id or slug")
    @GetMapping("/{idOrSlug}")
    public EntityModel<RoomResponse> one(@PathVariable String idOrSlug) {
        Room r = idOrSlug.matches("\\d+")
                ? rooms.byId(Long.parseLong(idOrSlug))
                : rooms.bySlug(idOrSlug);
        return withLinks(mapper.toResponse(r));
    }

    @Operation(summary = "Availability search — excludes rooms blocked by overlapping bookings")
    @GetMapping("/search")
    public CollectionModel<EntityModel<RoomResponse>> search(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkIn,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOut,
            @RequestParam(defaultValue = "1") @Min(1) int guests
    ) {
        List<EntityModel<RoomResponse>> items = mapper.toResponseList(rooms.search(checkIn, checkOut, guests)).stream()
                .map(this::withLinks).toList();
        return CollectionModel.of(items,
                linkTo(methodOn(RoomController.class).search(checkIn, checkOut, guests)).withSelfRel(),
                linkTo(methodOn(RoomController.class).list()).withRel("all-rooms"));
    }

    private EntityModel<RoomResponse> withLinks(RoomResponse r) {
        return EntityModel.of(r,
                linkTo(methodOn(RoomController.class).one(r.slug())).withSelfRel(),
                linkTo(methodOn(RoomController.class).list()).withRel("collection"));
    }
}
