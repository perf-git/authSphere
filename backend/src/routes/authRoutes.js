const express = require("express");
const { body, query } = require("express-validator");
const { register, login, profile } = require("../controllers/authController");
const { authMiddleware } = require("../middleware/authMiddleware");
const userModel = require("../models/userModel");
const { generateUsernameSuggestions } = require("../utils/usernameSuggestions");

const router = express.Router();

// POST /api/auth/register
router.post(
  "/register",
  [
    body("fullName").trim().isLength({ min: 2, max: 80 }).withMessage("Full name must be 2-80 chars"),
    body("username")
      .trim()
      .toLowerCase()
      .isLength({ min: 3, max: 24 })
      .withMessage("Username must be 3-24 chars")
      .matches(/^[a-zA-Z0-9_.]+$/)
      .withMessage("Username can contain letters, numbers, underscore, dot only"),
    body("gmail").trim().toLowerCase().isEmail().withMessage("Enter a valid email"),
    body("password")
      .isLength({ min: 8, max: 72 })
      .withMessage("Password must be 8-72 chars")
      .matches(/[A-Z]/)
      .withMessage("Password must include an uppercase letter")
      .matches(/[a-z]/)
      .withMessage("Password must include a lowercase letter")
      .matches(/[0-9]/)
      .withMessage("Password must include a number"),
  ],
  register
);

// POST /api/auth/login
router.post(
  "/login",
  [body("gmail").trim().toLowerCase().isEmail().withMessage("Enter a valid email"), body("password").isString()],
  login
);

// GET /api/auth/profile
router.get("/profile", authMiddleware, profile);

// Optional helpers (for UX): username / gmail existence + "AI" suggestions
router.get(
  "/check",
  [
    query("username").optional().isString(),
    query("gmail").optional().isString(),
  ],
  async (req, res) => {
    const { username, gmail } = req.query;
    const [u, g] = await Promise.all([
      username ? userModel.findByUsername(String(username)) : null,
      gmail ? userModel.findByGmail(String(gmail)) : null,
    ]);
    return res.json({ usernameExists: !!u, gmailExists: !!g });
  }
);

router.get("/suggestions", [query("username").isString()], async (req, res) => {
  const base = String(req.query.username || "");
  return res.json({ suggestions: generateUsernameSuggestions(base, 3) });
});

module.exports = router;
