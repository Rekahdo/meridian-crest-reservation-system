package com.meridiancrest.user.web;

import com.meridiancrest.user.domain.UserAccount;
import com.meridiancrest.user.dto.UserDtos.*;
import com.meridiancrest.user.mapper.UserMapper;
import com.meridiancrest.user.service.JwtService;
import com.meridiancrest.user.service.UserService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.hateoas.EntityModel;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.linkTo;
import static org.springframework.hateoas.server.mvc.WebMvcLinkBuilder.methodOn;

/**
 * Public-facing authentication surface — routed via gateway: <code>/api/auth/**</code>.
 */
@Tag(name = "Authentication", description = "Register, login, and identity workflows")
@RestController
@RequestMapping("/api/auth")
@RequiredArgsConstructor
public class AuthController {

    private final UserService users;
    private final JwtService  jwt;
    private final UserMapper  mapper;

    @Operation(summary = "Register a new guest account")
    @ApiResponse(responseCode = "201", description = "Account created")
    @ApiResponse(responseCode = "409", description = "Email already registered")
    @PostMapping("/register")
    public ResponseEntity<EntityModel<UserResponse>> register(@Valid @RequestBody RegisterRequest req) {
        UserAccount acct = users.register(req);
        UserResponse body = mapper.toResponse(acct);
        EntityModel<UserResponse> model = EntityModel.of(body,
                linkTo(methodOn(UserController.class).byId(acct.getId())).withSelfRel(),
                linkTo(methodOn(AuthController.class).login(null)).withRel("login"));
        return ResponseEntity.created(URI.create("/api/users/" + acct.getId())).body(model);
    }

    @Operation(summary = "Issue a JWT for the supplied credentials")
    @ApiResponse(responseCode = "200", description = "Token issued")
    @ApiResponse(responseCode = "401", description = "Bad credentials")
    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest req) {
        UserAccount acct = users.authenticate(req);
        return new LoginResponse(jwt.issue(acct), "Bearer", jwt.ttlSeconds(), mapper.toResponse(acct));
    }
}
