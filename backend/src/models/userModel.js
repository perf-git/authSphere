const db = require("../config/db");

async function findByGmail(gmail) {
  const { rows } = await db.query(
    "SELECT id, full_name, username, gmail, password, created_at FROM users WHERE LOWER(gmail) = LOWER($1) LIMIT 1",
    [gmail]
  );
  return rows[0] || null;
}

async function findByUsername(username) {
  const { rows } = await db.query(
    "SELECT id, full_name, username, gmail, password, created_at FROM users WHERE LOWER(username) = LOWER($1) LIMIT 1",
    [username]
  );
  return rows[0] || null;
}

async function findById(id) {
  const { rows } = await db.query(
    "SELECT id, full_name, username, gmail, created_at FROM users WHERE id = $1 LIMIT 1",
    [id]
  );
  return rows[0] || null;
}

async function createUser({ full_name, username, gmail, passwordHash }) {
  const { rows } = await db.query(
    `INSERT INTO users (full_name, username, gmail, password)
     VALUES ($1, $2, $3, $4)
     RETURNING id, full_name, username, gmail, created_at`,
    [full_name, String(username).trim().toLowerCase(), String(gmail).trim().toLowerCase(), passwordHash]
  );
  return rows[0];
}

module.exports = {
  findByGmail,
  findByUsername,
  findById,
  createUser,
};
