const { Pool } = require("pg");

const ssl =
  process.env.PGSSLMODE && process.env.PGSSLMODE.toLowerCase() === "require"
    ? { rejectUnauthorized: false }
    : false;

const pool = new Pool({
  // Safe defaults for local dev (so the server doesn't crash when .env is missing)
  host: process.env.PGHOST || "localhost",
  port: Number(process.env.PGPORT || 5432),
  user: process.env.PGUSER || "postgres",
  password: String(process.env.PGPASSWORD ?? ""),
  database: process.env.PGDATABASE || "auth_app",
  ssl,
});

module.exports = {
  pool,
  query: (text, params) => pool.query(text, params),
};
