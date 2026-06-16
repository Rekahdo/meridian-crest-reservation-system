package com.meridiancrest.room.repository;

import com.meridiancrest.room.domain.Room;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface RoomRepository extends JpaRepository<Room, Long> {

    Optional<Room> findBySlug(String slug);

    /** Catalog filter — capacity only.  Occupancy is layered on by RoomService
     *  using a Feign call into booking-service (no cross-schema join). */
    List<Room> findByMaxGuestsGreaterThanEqualOrderByPricePerNightAsc(int guests);
}
