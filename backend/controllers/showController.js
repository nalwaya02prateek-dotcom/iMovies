
const Show = require("../models/Show");

const addShow = async (req, res) => {
  try {
    const show = await Show.create(req.body);

    res.status(201).json({
      message: "Show added successfully",
      show,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getShows = async (req, res) => {
  try {
    const filter = {};

    if (req.query.movie) filter.movie = req.query.movie;
    if (req.query.theatre) filter.theatre = req.query.theatre;

    const shows = await Show.find(filter)
      .populate("movie", "title poster")
      .populate("theatre", "name city location")
      .sort({ showDate: 1 });

    res.json(shows);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getShowById = async (req, res) => {
  try {
    const show = await Show.findById(req.params.id)
      .populate("movie")
      .populate("theatre");

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    res.json(show);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateShow = async (req, res) => {
  try {
    const show = await Show.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    res.json({
      message: "Show updated successfully",
      show,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteShow = async (req, res) => {
  try {
    const show = await Show.findByIdAndDelete(req.params.id);

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    res.json({ message: "Show deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addShow,
  getShows,
  getShowById,
  updateShow,
  deleteShow,
};
