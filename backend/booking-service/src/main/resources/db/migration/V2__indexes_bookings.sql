-- ==============================================================================
--  booking-service  ::  V2   indexes
-- ==============================================================================
CREATE INDEX ix_bookings_room   ON bookings (room_id);
CREATE INDEX ix_bookings_user   ON bookings (user_id);
CREATE INDEX ix_bookings_status ON bookings (status);
CREATE INDEX ix_bookings_range  ON bookings (check_in, check_out);
