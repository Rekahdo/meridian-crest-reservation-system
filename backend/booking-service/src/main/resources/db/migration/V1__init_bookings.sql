-- ==============================================================================
--  booking-service  ::  V1   initial schema  (do NOT edit after first apply)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS bookings (
    id                    BIGINT        NOT NULL AUTO_INCREMENT,
    confirmation          VARCHAR(16)   NOT NULL,

    -- Foreign references to sibling-service rows (NO FK constraint on purpose
    -- — each microservice owns its own database)
    room_id               BIGINT        NOT NULL,
    user_id               BIGINT        NOT NULL,

    -- Denormalized snapshots for fast admin grid rendering
    room_name_snapshot    VARCHAR(120)  NOT NULL,
    guest_name_snapshot   VARCHAR(160)  NOT NULL,
    guest_email_snapshot  VARCHAR(160)  NOT NULL,

    check_in              DATE          NOT NULL,
    check_out             DATE          NOT NULL,
    guests                INT           NOT NULL,
    nights                INT           NOT NULL,

    price_per_night       DECIMAL(10,2) NOT NULL,
    subtotal              DECIMAL(10,2) NOT NULL,
    taxes                 DECIMAL(10,2) NOT NULL,
    total                 DECIMAL(10,2) NOT NULL,

    payment_method        VARCHAR(16)   NOT NULL,
    status                VARCHAR(24)   NOT NULL,

    created_at            TIMESTAMP     NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at            TIMESTAMP     NULL DEFAULT NULL,

    PRIMARY KEY (id),
    CONSTRAINT uq_bookings_confirmation UNIQUE (confirmation),
    CONSTRAINT ck_bookings_dates  CHECK (check_out > check_in),
    CONSTRAINT ck_bookings_guests CHECK (guests >= 1 AND guests <= 10)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
