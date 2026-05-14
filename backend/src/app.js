const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const authRoutes = require("./routes/authRoutes");
const { pool } = require("./config/db");

const app = express();

// CORS:
// In local dev, Vite may shift ports (3000 -> 3001, etc.). Allow localhost/127.0.0.1 on any port.
const devOriginRegex = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/;
const allowedOrigins = (process.env.CLIENT_URLS || "http://localhost:3000")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin(origin, cb) {
      // Allow non-browser tools (like curl/postman) that send no Origin header
      if (!origin) return cb(null, true);
      if (devOriginRegex.test(origin)) return cb(null, true);
      if (allowedOrigins.includes(origin)) return cb(null, true);
      return cb(new Error("Not allowed by CORS"));
    },
    credentials: true,
  })
);
app.use(helmet());
app.use(morgan("dev"));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", async (_req, res) => {
  try {
    await pool.query("SELECT 1");
    return res.json({ ok: true, db: true });
  } catch {
    return res.json({ ok: true, db: false });
  }
});
app.use("/api/auth", authRoutes);

// 404
app.use((_req, res) => res.status(404).json({ message: "Route not found" }));

// Error handler
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  // Avoid leaking internals in production
  const message = err?.message || "Server error";
  return res.status(500).json({ message });
});

module.exports = app;
