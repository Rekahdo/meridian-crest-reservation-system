-- ==============================================================================
--  user-service  ::  R   repeatable seed — bootstrap admin
-- ------------------------------------------------------------------------------
--  Repeatable migrations (R__ prefix) are re-applied whenever their checksum
--  changes — perfect for idempotent seed data.  We use INSERT IGNORE so a
--  re-run never duplicates rows.
--
--  Credentials:
--      email:    admin@meridiancrest.com
--      password: meridian123  (BCrypt $2a, 12 rounds)
-- ==============================================================================
INSERT IGNORE INTO user_accounts
    (first_name, last_name, email, username, password_hash, phone, role, implicitly_created)
VALUES
    ('Richard', 'Okafor', 'admin@meridiancrest.com', 'richard',
     '$2a$12$tBKx0p2rZ4wPb8HZqYKnju5tQ6F6oH0YHRzG.YzJ1OqUE6m/0kQfu',
     '+234 905 940 5621', 'ADMIN', 0);
