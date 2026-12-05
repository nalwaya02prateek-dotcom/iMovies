
const express = require("express");
const router = express.Router();

const {
  getDashboardStats,
} = require("../controllers/adminController");

const {
  protect,
  adminOnly,
} = require("../middleware/authMiddleware");

// Test Admin API
router.get("/dashboard", protect, adminOnly, (req, res) => {
  res.status(200).json({
    message: "Welcome to iMovies Admin Dashboard!",
    admin: req.user.name,
  });
});

// Admin Dashboard Statistics
router.get("/stats", protect, adminOnly, getDashboardStats);

module.exports = router;
