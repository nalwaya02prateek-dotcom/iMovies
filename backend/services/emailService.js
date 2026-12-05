
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendEmail = async ({ to, subject, html }) => {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    console.log("Email credentials missing. Email skipped.");
    return;
  }

  return transporter.sendMail({
    from: `"iMovies" <${process.env.EMAIL_USER}>`,
    to,
    subject,
    html,
  });
};

const sendBookingConfirmation = async (user, booking) => {
  return sendEmail({
    to: user.email,
    subject: "iMovies Booking Confirmation",
    html: `
      <h2>Booking Confirmed!</h2>
      <p>Hello ${user.name},</p>
      <p>Your movie booking has been confirmed.</p>
      <p><b>Booking ID:</b> ${booking._id}</p>
      <p><b>Seats:</b> ${booking.seats.join(", ")}</p>
      <p><b>Amount:</b> ₹${booking.totalAmount}</p>
      <p>Thank you for booking with iMovies.</p>
    `,
  });
};

const sendPaymentReceipt = async (user, booking) => {
  return sendEmail({
    to: user.email,
    subject: "iMovies Payment Receipt",
    html: `
      <h2>Payment Successful</h2>
      <p>Hello ${user.name},</p>
      <p>Your payment has been verified.</p>
      <p><b>Booking ID:</b> ${booking._id}</p>
      <p><b>Payment ID:</b> ${booking.paymentId}</p>
      <p><b>Amount Paid:</b> ₹${booking.totalAmount}</p>
    `,
  });
};

module.exports = {
  sendEmail,
  sendBookingConfirmation,
  sendPaymentReceipt,
};
