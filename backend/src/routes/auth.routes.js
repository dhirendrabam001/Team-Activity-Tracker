const express = require("express");

const { register, login, logout } = require("../controllers/auth.controller");
const { authLimiter } = require("../middleware/rateLimit.middleware");

const router = express.Router();

// Register new account
router.post("/register", authLimiter, register);

// Login existing account
router.post("/login", authLimiter, login);
router.post("/logout", logout);

module.exports = router;
