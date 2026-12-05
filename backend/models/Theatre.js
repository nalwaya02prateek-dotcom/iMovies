
const mongoose = require("mongoose");

const theatreSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    location: { type: String, required: true },
    city: { type: String, required: true },
    screens: { type: Number, required: true, min: 1 },
    facilities: [String],
  },
  { timestamps: true }
);

module.exports = mongoose.model("Theatre", theatreSchema);
