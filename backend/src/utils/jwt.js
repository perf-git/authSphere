const jwt = require("jsonwebtoken");

function signAccessToken(payload, options = {}) {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: options.expiresIn || process.env.JWT_EXPIRES_IN || "7d",
  });
}

module.exports = { signAccessToken };

