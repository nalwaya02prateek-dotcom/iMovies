
const Review = require("../models/Review");

const addReview = async (req, res) => {
  try {
    const { rating, comment } = req.body;
    const { movieId } = req.params;

    if (!rating || rating < 1 || rating > 10 || !comment?.trim()) {
      return res.status(400).json({
        message: "Valid rating and comment are required",
      });
    }

    const review = await Review.create({
      user: req.user._id,
      movie: movieId,
      rating,
      comment,
    });

    const reviews = await Review.find({ movie: movieId });

    const averageRating =
      reviews.reduce((sum, item) => sum + item.rating, 0) /
      reviews.length;

    await require("../models/Movie").findByIdAndUpdate(movieId, {
      rating: Number(averageRating.toFixed(1)),
    });

    res.status(201).json({
      message: "Review added successfully",
      review,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "You have already reviewed this movie",
      });
    }

    res.status(500).json({ message: error.message });
  }
};

const getMovieReviews = async (req, res) => {
  try {
    const reviews = await Review.find({
      movie: req.params.movieId,
    })
      .populate("user", "name")
      .sort({ createdAt: -1 });

    res.status(200).json({
      count: reviews.length,
      reviews,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const deleteReview = async (req, res) => {
  try {
    const review = await Review.findById(req.params.id);

    if (!review) {
      return res.status(404).json({
        message: "Review not found",
      });
    }

    if (
      review.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({
        message: "Not authorized",
      });
    }

    const movieId = review.movie;

    await review.deleteOne();

    const remainingReviews = await Review.find({
      movie: movieId,
    });

    const averageRating = remainingReviews.length
      ? remainingReviews.reduce((sum, item) => sum + item.rating, 0) /
        remainingReviews.length
      : 0;

    await require("../models/Movie").findByIdAndUpdate(movieId, {
      rating: Number(averageRating.toFixed(1)),
    });

    res.json({ message: "Review deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addReview,
  getMovieReviews,
  deleteReview,
};
