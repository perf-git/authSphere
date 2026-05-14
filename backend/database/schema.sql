-- Database: auth_app
-- Table: users

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(80) NOT NULL,
  username VARCHAR(24) NOT NULL UNIQUE,
  gmail VARCHAR(255) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_gmail ON users (gmail);
CREATE INDEX IF NOT EXISTS idx_users_username ON users (username);

-- Ensure case-insensitive uniqueness for username/gmail
CREATE UNIQUE INDEX IF NOT EXISTS uq_users_username_lower ON users (LOWER(username));
CREATE UNIQUE INDEX IF NOT EXISTS uq_users_gmail_lower ON users (LOWER(gmail));
