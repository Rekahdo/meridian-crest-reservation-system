package com.meridiancrest.user.service;

import com.meridiancrest.user.domain.Role;
import com.meridiancrest.user.domain.UserAccount;
import com.meridiancrest.user.dto.UserDtos.*;
import com.meridiancrest.user.repository.UserAccountRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.Optional;

import static org.springframework.http.HttpStatus.*;

/**
 * Core identity logic.  Two flavors of registration are supported:
 *
 * <ul>
 *   <li>{@link #register(RegisterRequest)} — explicit form-driven sign-up.</li>
 *   <li>{@link #registerImplicit(ImplicitRegisterRequest)} — Conditional User
 *       Interception, invoked by booking-service.  Sets
 *       {@code username = firstName} and {@code password = BCrypt(lastName)}.</li>
 * </ul>
 */
@Slf4j
@Service
@RequiredArgsConstructor
public class UserService {

    private final UserAccountRepository repo;
    private final BCryptPasswordEncoder encoder;

    // ─────────────────────────────────────────────────────────────────────
    @Transactional
    public UserAccount register(RegisterRequest req) {
        if (repo.existsByEmailIgnoreCase(req.email())) {
            throw new ResponseStatusException(CONFLICT, "Email already registered");
        }
        String username = uniqueUsername(req.firstName());
        UserAccount acct = UserAccount.builder()
                .firstName(req.firstName().trim())
                .lastName(req.lastName().trim())
                .email(req.email().trim().toLowerCase())
                .phone(req.phone())
                .username(username)
                .passwordHash(encoder.encode(req.password()))
                .role(Role.GUEST)
                .implicitlyCreated(false)
                .build();
        return repo.save(acct);
    }

    /**
     * The signature business rule from the PRD:
     *   username = Request.firstName
     *   password = BCrypt(Request.lastName)
     * If the email already exists the existing account is returned untouched.
     */
    @Transactional
    public UserAccount registerImplicit(ImplicitRegisterRequest req) {
        Optional<UserAccount> existing = repo.findByEmailIgnoreCase(req.email());
        if (existing.isPresent()) {
            log.info("Implicit-register: returning existing user id={} for email={}",
                    existing.get().getId(), req.email());
            return existing.get();
        }
        String username = uniqueUsername(req.firstName());
        UserAccount acct = UserAccount.builder()
                .firstName(req.firstName().trim())
                .lastName(req.lastName().trim())
                .email(req.email().trim().toLowerCase())
                .phone(req.phone())
                .username(username)
                .passwordHash(encoder.encode(req.lastName()))   // seed = lastName
                .role(Role.GUEST)
                .implicitlyCreated(true)
                .build();
        UserAccount saved = repo.save(acct);
        log.info("Implicit-register: created user id={} username={} (from email={})",
                saved.getId(), saved.getUsername(), saved.getEmail());
        return saved;
    }

    // ─────────────────────────────────────────────────────────────────────
    public UserAccount byId(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new ResponseStatusException(NOT_FOUND, "User " + id + " not found"));
    }

    public Optional<UserAccount> byEmail(String email) {
        return repo.findByEmailIgnoreCase(email);
    }

    public UserAccount authenticate(LoginRequest req) {
        UserAccount acct = repo.findByEmailIgnoreCase(req.usernameOrEmail())
                .or(() -> repo.findByUsernameIgnoreCase(req.usernameOrEmail()))
                .orElseThrow(() -> new ResponseStatusException(UNAUTHORIZED, "Bad credentials"));
        if (!encoder.matches(req.password(), acct.getPasswordHash())) {
            throw new ResponseStatusException(UNAUTHORIZED, "Bad credentials");
        }
        return acct;
    }

    // ─────────────────────────────────────────────────────────────────────
    private String uniqueUsername(String firstName) {
        String base = firstName.trim().toLowerCase().replaceAll("[^a-z0-9]", "");
        if (base.isBlank()) base = "guest";
        String candidate = base;
        int n = 1;
        while (repo.existsByUsernameIgnoreCase(candidate)) {
            candidate = base + (++n);
        }
        return candidate;
    }
}
