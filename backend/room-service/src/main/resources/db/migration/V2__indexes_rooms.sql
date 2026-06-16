-- ==============================================================================
--  room-service  ::  V2   indexes
-- ==============================================================================
CREATE INDEX ix_rooms_category ON rooms (category);
CREATE INDEX ix_rooms_price    ON rooms (price_per_night);
