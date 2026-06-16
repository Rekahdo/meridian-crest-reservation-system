package com.meridiancrest.user.mapper;

import com.meridiancrest.user.domain.UserAccount;
import com.meridiancrest.user.dto.UserDtos.UserResponse;
import org.mapstruct.Mapper;

import java.util.List;

/**
 * Compile-time generated DTO ↔ entity mapper.
 *
 * <p>The {@code componentModel = "spring"} arg is set globally in the parent
 * POM ({@code -Amapstruct.defaultComponentModel=spring}), so MapStruct emits
 * a {@code @Component}-annotated implementation that is dependency-injectable.
 */
@Mapper
public interface UserMapper {

    UserResponse toResponse(UserAccount account);

    List<UserResponse> toResponseList(List<UserAccount> accounts);
}
