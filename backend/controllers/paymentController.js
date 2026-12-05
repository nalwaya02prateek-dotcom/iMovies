const crypto = require("crypto");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");

// Create Demo Payment Order
const createPaymentOrder = async (req, res) => {
  try {
    const { bookingId } = req.body;

    const booking = await Booking.findById(bookingId);

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (booking.paymentStatus === "paid") {
      return res.status(400).json({ message: "Booking already paid" });
    }

    if (booking.bookingStatus !== "confirmed" ||
        booking.paymentStatus !== "pending") {
      return res.status(400).json({
        message: "Booking is not eligible for payment",
      });
    }

    const orderId = `DEMO-${Date.now()}-${crypto.randomBytes(4).toString("hex")}`;

    await Payment.create({
      booking: booking._id,
      user: req.user._id,
      orderId,
      amount: booking.totalAmount,
      status: "created",
    });

    res.json({
      message: "Demo order created",
      orderId,
      amount: booking.totalAmount,
      currency: "INR",
      demoMode: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Verify Demo Payment
const verifyPayment = async (req, res) => {
  try {
    const { orderId, demoPaymentId } = req.body;

    const payment = await Payment.findOne({
      orderId,
      user: req.user._id,
      status: "created",
    });

    if (!payment) {
      return res.status(404).json({
        message: "Demo payment order not found",
      });
    }

    const booking = await Booking.findOne({
      _id: payment.booking,
      user: req.user._id,
    });

    if (!booking) {
      return res.status(404).json({ message: "Booking not found" });
    }

    if (booking.paymentStatus === "paid") {
      return res.json({
        message: "Booking already paid",
        booking,
      });
    }

    // Simulate successful demo payment
    const paymentId = demoPaymentId || `DEMO-PAY-${Date.now()}`;

    payment.paymentId = paymentId;
    payment.status = "paid";
    await payment.save();

    booking.paymentStatus = "paid";
    booking.paymentId = paymentId;
    await booking.save();

    res.json({
      message: "Demo payment successful!",
      booking,
      demoMode: true,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createPaymentOrder,
  verifyPayment,
};