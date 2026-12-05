
const express = require("express");
const router = express.Router();

const {
  addShow,
  getShows,
  getShowById,
  updateShow,
  deleteShow,
} = require("../controllers/showController");

const { protect, adminOnly } = require("../middleware/authMiddleware");

router.get("/", getShows);
router.get("/:id", getShowById);

router.post("/", protect, adminOnly, addShow);
router.put("/:id", protect, adminOnly, updateShow);
router.delete("/:id", protect, adminOnly, deleteShow);

module.exports = router;
