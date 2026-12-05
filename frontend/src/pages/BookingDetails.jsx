
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function BookingDetails() {
  const { id } = useParams();
  const [booking, setBooking] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/bookings/${id}`)
      .then((res) => setBooking(res.data.booking))
      .catch((err) =>
        setError(err.response?.data?.message || "Unable to load ticket")
      );
  }, [id]);

  if (error) return <div className="container py-5 alert alert-danger">{error}</div>;
  if (!booking) return <div className="container py-5">Loading ticket...</div>;

  return (
    <div className="container py-5">
      <div className="card p-4 mx-auto shadow" style={{ maxWidth: 600 }}>
        <h2 className="text-center text-danger fw-bold">iMovies</h2>
        <h4 className="text-center">Movie Ticket</h4>
        <hr />

        <h3>{booking.show?.movie?.title}</h3>
        <p><b>Theatre:</b> {booking.show?.theatre?.name}</p>
        <p><b>City:</b> {booking.show?.theatre?.city}</p>
        <p><b>Date:</b> {new Date(booking.show?.showDate).toLocaleDateString()}</p>
        <p><b>Time:</b> {booking.show?.showTime}</p>
        <p><b>Seats:</b> {booking.seats.join(", ")}</p>
        <p><b>Booking ID:</b> {booking._id}</p>
        <p><b>Amount:</b> ₹{booking.totalAmount}</p>
        <p><b>Payment:</b> {booking.paymentStatus}</p>
        <p><b>Status:</b> {booking.bookingStatus}</p>

        <button className="btn btn-danger mt-3" onClick={() => window.print()}>
          Print Ticket
        </button>

        <Link to="/my-bookings" className="btn btn-outline-dark mt-2">
          Back to Bookings
        </Link>
      </div>
    </div>
  );
}

export default BookingDetails;
