package com.meridiancrest.room.mapper;

import com.meridiancrest.room.domain.Room;
import com.meridiancrest.room.dto.RoomDtos.RoomResponse;
import org.mapstruct.Mapper;
import org.mapstruct.Named;

import java.util.Arrays;
import java.util.Collections;
import java.util.List;

/**
 * Compile-time DTO mapper.  MapStruct generates a Spring {@code @Component}
 * (defaultComponentModel=spring set in parent POM).
 */
@Mapper
public interface RoomMapper {

    @org.mapstruct.Mapping(target = "amenities", source = "amenitiesCsv", qualifiedByName = "csvToList")
    RoomResponse toResponse(Room room);

    List<RoomResponse> toResponseList(List<Room> rooms);

    @Named("csvToList")
    default List<String> csvToList(String csv) {
        if (csv == null || csv.isBlank()) return Collections.emptyList();
        return Arrays.stream(csv.split("\\s*,\\s*")).filter(s -> !s.isBlank()).toList();
    }
}
