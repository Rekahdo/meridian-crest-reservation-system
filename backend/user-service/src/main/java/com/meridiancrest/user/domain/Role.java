package com.meridiancrest.user.domain;

/**
 * Authorization role attached to every {@link UserAccount}.
 * Used by the gateway/admin layer to gate admin-only routes.
 */
public enum Role {
    GUEST,
    STAFF,
    ADMIN
}
