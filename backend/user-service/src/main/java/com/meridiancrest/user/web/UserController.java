package com.meridiancrest.user.web;

import com.meridiancrest.user.dto.UserDtos.*;
import com.meridiancrest.user.mapper.UserMapper;
import com.meridiancrest.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.linkTo;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.methodOn;

/**
 * Internal user lookup + provisioning surface.
 *
 * <p>Used by:
 * <ul>
 *   <li>React admin console (via gateway)</li>
 *   <li>{@code booking-service} over OpenFeign during the Conditional
 *       User Interception matrix</li>
 * </ul>
 */
@Tag(name = "Users", description = "User account lookup and implicit provisioning")
@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserService users;
    private final UserMapper  mapper;

    @Operation(summary = "Fetch a user by id, with HATEOAS links")
    @GetMapping("/{id}")
    public EntityModel<UserResponse> byId(@PathVariable Long id) {
        UserResponse body = mapper.toResponse(users.byId(id));
        return EntityModel.of(body,
                linkTo(methodOn(UserController.class).byId(id)).withSelfRel(),
                linkTo(methodOn(UserController.class).byEmail(body.email())).withRel("by-email"));
    }

    @Operation(summary = "Look up a user by email (returns 204 if none)")
    @GetMapping("/by-email")
    public ResponseEntity<EntityModel<UserResponse>> byEmail(
            @Parameter(description = "Case-insensitive email address") @RequestParam("email") String email) {
        return users.byEmail(email)
                .map(u -> {
                    UserResponse body = mapper.toResponse(u);
                    EntityModel<UserResponse> model = EntityModel.of(body,
                            linkTo(methodOn(UserController.class).byId(u.getId())).withSelfRel());
                    return ResponseEntity.ok(model);
                })
                .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @Operation(summary = "Implicit account provisioning (Condition B of CUI matrix)")
    @PostMapping("/implicit")
    public EntityModel<UserResponse> implicit(@Valid @RequestBody ImplicitRegisterRequest req) {
        UserResponse body = mapper.toResponse(users.registerImplicit(req));
        return EntityModel.of(body,
                linkTo(methodOn(UserController.class).byId(body.id())).withSelfRel());
    }
}
