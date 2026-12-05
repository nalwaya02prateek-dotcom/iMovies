
const Theatre = require("../models/Theatre");

const addTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.create(req.body);
    res.status(201).json({
      message: "Theatre added successfully",
      theatre,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const getTheatres = async (req, res) => {
  try {
    const theatres = await Theatre.find();
    res.status(200).json(theatres);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!theatre) {
      return res.status(404).json({ message: "Theatre not found" });
    }

    res.json(theatre);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

const deleteTheatre = async (req, res) => {
  try {
    const theatre = await Theatre.findByIdAndDelete(req.params.id);

    if (!theatre) {
      return res.status(404).json({ message: "Theatre not found" });
    }

    res.json({ message: "Theatre deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  addTheatre,
  getTheatres,
  updateTheatre,
  deleteTheatre,
};
