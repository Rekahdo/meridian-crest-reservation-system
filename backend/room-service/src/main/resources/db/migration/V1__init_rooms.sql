-- ==============================================================================
--  room-service  ::  V1   initial schema  (do NOT edit after first apply)
-- ==============================================================================
CREATE TABLE IF NOT EXISTS rooms (
    id                BIGINT        NOT NULL AUTO_INCREMENT,
    slug              VARCHAR(64)   NOT NULL,
    name              VARCHAR(120)  NOT NULL,
    category          VARCHAR(16)   NOT NULL,
    price_per_night   DECIMAL(10,2) NOT NULL,
    max_guests        INT           NOT NULL,
    bedrooms          INT           NOT NULL,
    bathrooms_label   VARCHAR(32)   NOT NULL,
    tagline           VARCHAR(200)  NOT NULL,
    description       TEXT          NULL,
    amenities_csv     TEXT          NULL,
    location          VARCHAR(80)   NULL,
    rating            DOUBLE        NOT NULL DEFAULT 0,
    review_count      INT           NOT NULL DEFAULT 0,
    PRIMARY KEY (id),
    CONSTRAINT uq_rooms_slug UNIQUE (slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
