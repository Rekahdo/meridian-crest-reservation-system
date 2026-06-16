package com.meridiancrest.room.service;

import com.meridiancrest.room.client.BookingClient;
import com.meridiancrest.room.domain.Room;
import com.meridiancrest.room.repository.RoomRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.List;
import java.util.Set;

import static org.springframework.http.HttpStatus.BAD_REQUEST;
import static org.springframework.http.HttpStatus.NOT_FOUND;

@Slf4j
@Service
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepository repo;
    private final BookingClient bookings;     // OpenFeign client into booking-service

    public List<Room> findAll() { return repo.findAll(); }

    public Room byId(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Room " + id + " not found"));
    }

    public Room bySlug(String slug) {
        return repo.findBySlug(slug)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "Room '" + slug + "' not found"));
    }

    /**
     * Availability search.
     *
     * <ol>
     *   <li>Pull all rooms with sufficient capacity from our own DB.</li>
     *   <li>Ask booking-service (over Feign) which room ids are blocked
     *       in the requested window.</li>
     *   <li>Return the difference.</li>
     * </ol>
     *
     * <p>If booking-service is unreachable we fail-open and return the
     * capacity-filtered catalog (better UX than a 503 on the landing page);
     * the hard conflict check at /api/bookings POST will still prevent
     * double-booking.
     */
    public List<Room> search(LocalDate checkIn, LocalDate checkOut, int guests) {
        if (checkOut.isBefore(checkIn) || checkOut.isEqual(checkIn)) {
            throw new ResponseStatusException(BAD_REQUEST, "checkOut must be after checkIn");
        }
        if (guests < 1 || guests > 10) {
            throw new ResponseStatusException(BAD_REQUEST, "guests must be between 1 and 10");
        }

        List<Room> capable = repo.findByMaxGuestsGreaterThanEqualOrderByPricePerNightAsc(guests);

        Set<Long> blocked;
        try {
            blocked = bookings.occupiedRoomIds(checkIn, checkOut);
        } catch (Exception ex) {
            log.warn("booking-service unreachable for availability check — failing open", ex);
            return capable;
        }
        return capable.stream().filter(r -> !blocked.contains(r.getId())).toList();
    }
}
