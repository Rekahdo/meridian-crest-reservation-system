-- ==============================================================================
--  user-service  ::  V2   functional indexes for case-insensitive lookups
-- ==============================================================================
CREATE INDEX ix_user_email    ON user_accounts ((LOWER(email)));
CREATE INDEX ix_user_username ON user_accounts ((LOWER(username)));
