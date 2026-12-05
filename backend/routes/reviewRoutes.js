
const express = require("express");
const router = express.Router();

const {
  addReview,
  getMovieReviews,
  deleteReview,
} = require("../controllers/reviewController");

const { protect } = require("../middleware/authMiddleware");

router.get("/:movieId", getMovieReviews);
router.post("/:movieId", protect, addReview);
router.delete("/:id", protect, deleteReview);

module.exports = router;
