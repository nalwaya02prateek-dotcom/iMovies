
const Watchlist = require("../models/Watchlist");
const Movie = require("../models/Movie");

const getWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.findOne({
      user: req.user._id,
    }).populate("movies");

    res.json({
      movies: watchlist?.movies || [],
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const addToWatchlist = async (req, res) => {
  try {
    const { movieId } = req.params;

    const movie = await Movie.findById(movieId);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    const watchlist = await Watchlist.findOneAndUpdate(
      { user: req.user._id },
      { $addToSet: { movies: movieId } },
      { new: true, upsert: true }
    ).populate("movies");

    res.json({
      message: "Movie added to favorites",
      watchlist,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const removeFromWatchlist = async (req, res) => {
  try {
    const watchlist = await Watchlist.findOneAndUpdate(
      { user: req.user._id },
      { $pull: { movies: req.params.movieId } },
      { new: true }
    ).populate("movies");

    res.json({
      message: "Movie removed from favorites",
      watchlist,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWatchlist,
  addToWatchlist,
  removeFromWatchlist,
};
