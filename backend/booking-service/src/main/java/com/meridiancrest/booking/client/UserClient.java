package com.meridiancrest.booking.client;

import com.meridiancrest.booking.client.dto.ImplicitRegisterRequest;
import com.meridiancrest.booking.client.dto.UserView;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

/**
 * OpenFeign declarative client for <b>user-service</b>.
 * <p>The {@code name} attribute is the Eureka service-id; Spring Cloud
 * LoadBalancer picks a live instance for each call.  No URL is hard-coded
 * — this is the whole point of service discovery.
 *
 * <p>A {@link UserClientFallback} provides graceful degradation if
 * user-service is temporarily unreachable.
 */
@FeignClient(name = "user-service")
public interface UserClient {

    /**
     * Condition A of the Conditional User Interception matrix:
     * look up an existing account by email.
     *
     * @return 200 + body if found, 204 No-Content otherwise.
     */
    @GetMapping("/api/users/by-email")
    ResponseEntity<UserView> findByEmail(@RequestParam("email") String email);

    /**
     * Condition B: provision an implicit account
     * (username = firstName, password = BCrypt(lastName)).
     */
    @PostMapping("/api/users/implicit")
    UserView registerImplicit(@RequestBody ImplicitRegisterRequest req);
}
