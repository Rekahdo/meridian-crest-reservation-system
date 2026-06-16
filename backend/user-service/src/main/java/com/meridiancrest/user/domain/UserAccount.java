package com.meridiancrest.user.domain;

import jakarta.persistence.*;
import lombok.*;

import java.time.Instant;

/**
 * Persisted user identity.  The {@code users} schema is owned exclusively by
 * this service — no other microservice may read or write this table.
 */
@Entity
@Table(name = "user_accounts",
       uniqueConstraints = {
           @UniqueConstraint(name = "uq_user_email", columnNames = "email"),
           @UniqueConstraint(name = "uq_user_username", columnNames = "username")
       })
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserAccount {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 80)
    private String firstName;

    @Column(nullable = false, length = 80)
    private String lastName;

    @Column(nullable = false, length = 160)
    private String email;

    @Column(nullable = false, length = 80)
    private String username;

    /** BCrypt hash — never the plaintext. */
    @Column(nullable = false, length = 100)
    private String passwordHash;

    @Column(length = 32)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 16)
    private Role role;

    /**
     * Distinguishes accounts created at the registration form from those
     * provisioned implicitly during anonymous checkout (Condition B in
     * the Conditional User Interception matrix).
     */
    @Column(nullable = false)
    private boolean implicitlyCreated;

    @Column(nullable = false)
    private Instant createdAt;

    @PrePersist
    void onCreate() {
        if (createdAt == null) createdAt = Instant.now();
        if (role == null) role = Role.GUEST;
    }
}
