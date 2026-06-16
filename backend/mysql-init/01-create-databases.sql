-- ==============================================================================
--  Meridian Crest — MySQL bootstrap
--  Runs ONCE when the mysql container is first created (empty data volume).
--  Creates the per-service databases and grants the application user access.
-- ==============================================================================

CREATE DATABASE IF NOT EXISTS meridian_users    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS meridian_rooms    CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE DATABASE IF NOT EXISTS meridian_bookings CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

GRANT ALL PRIVILEGES ON meridian_users.*    TO 'meridian'@'%';
GRANT ALL PRIVILEGES ON meridian_rooms.*    TO 'meridian'@'%';
GRANT ALL PRIVILEGES ON meridian_bookings.* TO 'meridian'@'%';

FLUSH PRIVILEGES;
