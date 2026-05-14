require("dotenv").config();

const app = require("./app");
const { pool } = require("./config/db");

const PORT = Number(process.env.PORT || 5000);

async function start() {
  let dbOk = false;
  try {
    await pool.query("SELECT 1");
    dbOk = true;
    // eslint-disable-next-line no-console
    console.log("✅ PostgreSQL connected");
  } catch (err) {
    // eslint-disable-next-line no-console
    console.error("❌ Failed to connect to PostgreSQL:", err.message);
    console.error(
      "Tip: update backend/.env (especially PGPASSWORD) and ensure the auth_app database + users table exist."
    );
  }

  app.listen(PORT, () => {
    // eslint-disable-next-line no-console
    console.log(`🚀 API running on http://localhost:${PORT}`);
    if (!dbOk) {
      // eslint-disable-next-line no-console
      console.log("⚠️  API started but DB is not connected yet (auth endpoints will fail until fixed).");
    }
  });
}

start();
