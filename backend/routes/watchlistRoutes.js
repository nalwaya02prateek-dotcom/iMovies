
const express = require("express");
const router = express.Router();

const {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
} = require("../controllers/watchlistController");

const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", getWatchlist);
router.post("/:movieId", addToWatchlist);
router.delete("/:movieId", removeFromWatchlist);

module.exports = router;
