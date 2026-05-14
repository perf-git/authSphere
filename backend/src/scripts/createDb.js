require("dotenv").config();

const { Pool } = require("pg");

async function main() {
  const targetDb = process.env.PGDATABASE || "auth_app";

  const adminPool = new Pool({
    host: process.env.PGHOST || "localhost",
    port: Number(process.env.PGPORT || 5432),
    user: process.env.PGUSER || "postgres",
    password: String(process.env.PGPASSWORD ?? ""),
    database: process.env.PGMAINTENANCE_DB || "postgres",
  });

  try {
    const check = await adminPool.query("SELECT 1 FROM pg_database WHERE datname = $1", [targetDb]);
    if (check.rowCount === 0) {
      await adminPool.query(`CREATE DATABASE "${targetDb}"`);
      // eslint-disable-next-line no-console
      console.log(`✅ Created database: ${targetDb}`);
    } else {
      // eslint-disable-next-line no-console
      console.log(`ℹ️ Database already exists: ${targetDb}`);
    }
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("❌ Failed to create database:", err.message);
    process.exitCode = 1;
  } finally {
    await adminPool.end();
  }
}

main();

