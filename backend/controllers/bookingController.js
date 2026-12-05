
const Booking = require("../models/Booking");
const Show = require("../models/Show");

// Create Booking
const createBooking = async (req, res) => {
  try {
    const { showId, seats } = req.body;

    if (!showId || !Array.isArray(seats) || seats.length === 0) {
      return res.status(400).json({
        message: "Show and seats are required",
      });
    }

    if (new Set(seats).size !== seats.length) {
      return res.status(400).json({
        message: "Duplicate seats are not allowed",
      });
    }

    const show = await Show.findById(showId);

    if (!show) {
      return res.status(404).json({ message: "Show not found" });
    }

    const alreadyBooked = seats.some((seat) =>
      show.bookedSeats.includes(seat)
    );

    if (alreadyBooked) {
      return res.status(409).json({
        message: "One or more seats are already booked",
      });
    }

    const totalAmount = show.price * seats.length;

    // Atomically reserve seats to prevent double booking
    const updatedShow = await Show.findOneAndUpdate(
      {
        _id: showId,
        bookedSeats: { $nin: seats },
      },
      {
        $addToSet: { bookedSeats: { $each: seats } },
      },
      { new: true }
    );

    if (!updatedShow) {
      return res.status(409).json({
        message: "Seats are no longer available",
      });
    }

    const booking = await Booking.create({
      user: req.user._id,
      show: showId,
      seats,
      totalAmount,
      paymentStatus: "pending",
    });

    res.status(201).json({
      message: "Booking created. Payment is pending.",
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Get Logged-in User Bookings



const getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user._id })
      .populate({
        path: "show",
        populate: [
          { path: "movie", select: "title poster language duration" },
          { path: "theatre", select: "name city location" },
        ],
      })
      .sort({ createdAt: -1 });

    res.json({
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id)
      .populate({
        path: "show",
        populate: [
          { path: "movie" },
          { path: "theatre" },
        ],
      });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (
      booking.user.toString() !== req.user._id.toString() &&
      req.user.role !== "admin"
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    res.json({ booking });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cancelBooking = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (booking.bookingStatus === "cancelled") {
      return res.status(400).json({ message: "Already cancelled" });
    }

    if (booking.paymentStatus === "paid") {
      return res.status(400).json({
        message: "Paid booking requires refund processing before cancellation",
      });
    }

    const show = await Show.findById(booking.show);

    if (show) {
      await Show.findByIdAndUpdate(show._id, {
        $pull: { bookedSeats: { $in: booking.seats } },
      });
    }

    booking.bookingStatus = "cancelled";
    await booking.save();

    res.json({
      message: "Booking cancelled successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingById,
  cancelBooking,
};