
const express = require("express");

const {
  getMyProfile,
  updateMyProfile,
} = require("../controllers/user.controller");

const { protect } = require("../middleware/auth.middleware");

const router = express.Router();

// Get own profile
router.get("/me", protect, getMyProfile);

// Update own profile
router.patch("/me", protect, updateMyProfile);

module.exports = router;