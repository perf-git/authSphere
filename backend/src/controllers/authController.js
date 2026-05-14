const bcrypt = require("bcryptjs");
const { validationResult } = require("express-validator");
const userModel = require("../models/userModel");
const { signAccessToken } = require("../utils/jwt");
const { generateUsernameSuggestions } = require("../utils/usernameSuggestions");

function formatValidationErrors(errors) {
  return errors.array().map((e) => ({ field: e.path, message: e.msg }));
}

async function register(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Validation failed", errors: formatValidationErrors(errors) });
  }

  const fullName = String(req.body.fullName || "").trim();
  const username = String(req.body.username || "").trim().toLowerCase();
  const gmail = String(req.body.gmail || "").trim().toLowerCase();
  const password = String(req.body.password || "");

  const existingGmail = await userModel.findByGmail(gmail);
  if (existingGmail) {
    return res.status(409).json({ code: "GMAIL_EXISTS", message: "Gmail already exists" });
  }

  const existingUsername = await userModel.findByUsername(username);
  if (existingUsername) {
    return res.status(409).json({
      code: "USERNAME_EXISTS",
      message: "Username already exists",
      suggestions: generateUsernameSuggestions(username, 3),
    });
  }

  const salt = await bcrypt.genSalt(12);
  const passwordHash = await bcrypt.hash(password, salt);

  const user = await userModel.createUser({
    full_name: fullName,
    username,
    gmail,
    passwordHash,
  });

  return res.status(201).json({
    message: "Registration successful",
    user,
  });
}

async function login(req, res) {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ message: "Validation failed", errors: formatValidationErrors(errors) });
  }

  const gmail = String(req.body.gmail || "").trim().toLowerCase();
  const password = String(req.body.password || "");
  const rememberMe = !!req.body.rememberMe;

  const user = await userModel.findByGmail(gmail);
  if (!user) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const ok = await bcrypt.compare(password, user.password);
  if (!ok) {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const expiresIn = rememberMe ? "30d" : "1d";
  const token = signAccessToken({ id: user.id }, { expiresIn });

  return res.json({
    message: "Login successful",
    token,
    user: {
      id: user.id,
      full_name: user.full_name,
      username: user.username,
      gmail: user.gmail,
      created_at: user.created_at,
    },
  });
}

async function profile(req, res) {
  const user = await userModel.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  return res.json({ user });
}

module.exports = { register, login, profile };
