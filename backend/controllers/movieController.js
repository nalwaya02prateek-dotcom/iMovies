
const Movie = require("../models/Movie");

// 1. Add New Movie (Admin)
const addMovie = async (req, res) => {
  try {
    const movie = await Movie.create(req.body);

    res.status(201).json({
      message: "Movie added successfully!",
      movie,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to add movie",
      error: error.message,
    });
  }
};
const User = require("../models/User");
const emailService = require("../services/emailService");

const sendUpcomingMovieAlert = async (movie) => {
  const users = await User.find({}, "email name");

  for (const user of users) {
    try {
      await emailService.sendEmail({
        to: user.email,
        subject: `Coming Soon: ${movie.title}`,
        html: `
          <h2>New Movie Announcement</h2>
          <p>Hello ${user.name},</p>
          <p>${movie.title} is coming soon to iMovies!</p>
          <p>${movie.description}</p>
        `,
      });
    } catch (error) {
      console.error("Notification failed:", user.email);
    }
  }
};

module.exports = { sendUpcomingMovieAlert };
// 2. Get All Movies (Users and Admin)



const getMovies = async (req, res) => {
  try {
    const {
      search,
      genre,
      language,
      status,
      page = 1,
      limit = 12,
    } = req.query;

    const filter = {};

    if (search) {
      filter.title = {
        $regex: search,
        $options: "i",
      };
    }

    if (genre) filter.genre = genre;
    if (language) filter.language = language;
    if (status) filter.status = status;

    const pageNumber = Math.max(1, Number(page) || 1);
    const pageSize = Math.min(50, Math.max(1, Number(limit) || 12));

    const [movies, total] = await Promise.all([
      Movie.find(filter)
        .sort({ createdAt: -1 })
        .skip((pageNumber - 1) * pageSize)
        .limit(pageSize),

      Movie.countDocuments(filter),
    ]);

    res.json({
      count: movies.length,
      total,
      page: pageNumber,
      totalPages: Math.ceil(total / pageSize),
      movies,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};




// 3. Get Single Movie
const getMovieById = async (req, res) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch movie",
      error: error.message,
    });
  }
};

// 4. Update Movie (Admin)
const updateMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json({
      message: "Movie updated successfully!",
      movie,
    });
  } catch (error) {
    res.status(400).json({
      message: "Failed to update movie",
      error: error.message,
    });
  }
};

// 5. Delete Movie (Admin)
const deleteMovie = async (req, res) => {
  try {
    const movie = await Movie.findByIdAndDelete(req.params.id);

    if (!movie) {
      return res.status(404).json({
        message: "Movie not found",
      });
    }

    res.status(200).json({
      message: "Movie deleted successfully!",
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to delete movie",
      error: error.message,
    });
  }
};

module.exports = {
  addMovie,
  getMovies,
  getMovieById,
  updateMovie,
  deleteMovie,
};
