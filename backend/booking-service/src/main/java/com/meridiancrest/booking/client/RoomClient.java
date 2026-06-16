package com.meridiancrest.booking.client;

import com.meridiancrest.booking.client.dto.RoomView;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;

/**
 * OpenFeign declarative client for <b>room-service</b>.
 *
 * Used during checkout to:
 *   <ul>
 *     <li>Validate the room exists.</li>
 *     <li>Snapshot price/name onto the booking row.</li>
 *   </ul>
 */
@FeignClient(name = "room-service")
public interface RoomClient {

    @GetMapping("/api/rooms/{idOrSlug}")
    RoomView fetch(@PathVariable("idOrSlug") String idOrSlug);
}
