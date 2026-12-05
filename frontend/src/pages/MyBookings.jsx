
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchBookings = async () => {
    try {
      const res = await API.get("/bookings/my-bookings");
      setBookings(res.data.bookings || []);
    } catch (err) {
      setError("Unable to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const cancelBooking = async (id) => {
    if (!window.confirm("Are you sure you want to cancel this booking?")) {
      return;
    }

    try {
      await API.put(`/bookings/${id}/cancel`);
      await fetchBookings();
    } catch (err) {
      setError(err.response?.data?.message || "Cancellation failed");
    }
  };

  if (loading) return <div className="container py-5">Loading...</div>;

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">My Bookings</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {bookings.length === 0 ? (
        <p>No bookings found.</p>
      ) : (
        bookings.map((booking) => (
          <div className="card p-3 mb-3 shadow-sm" key={booking._id}>
            <div className="row align-items-center">
              <div className="col-md-2">
                <img
                  src={booking.show?.movie?.poster || "https://placehold.co/200x250"}
                  className="img-fluid rounded"
                  alt="Movie poster"
                />
              </div>

              <div className="col-md-7">
                <h5>{booking.show?.movie?.title || "Movie"}</h5>
                <p className="mb-1">
                  Theatre: {booking.show?.theatre?.name || "N/A"}
                </p>
                <p className="mb-1">Seats: {booking.seats.join(", ")}</p>
                <p className="mb-1">Amount: ₹{booking.totalAmount}</p>
                <p className="mb-1">Booking ID: {booking._id}</p>
                <p className="mb-1">
                  Payment: {booking.paymentStatus}
                </p>
                <span className={`badge ${
                  booking.bookingStatus === "cancelled"
                    ? "bg-danger"
                    : "bg-success"
                }`}>
                  {booking.bookingStatus}
                </span>
              </div>

              <div className="col-md-3 mt-3 mt-md-0">
                <Link
                  to={`/booking/${booking._id}`}
                  className="btn btn-outline-dark w-100 mb-2"
                >
                  View Ticket
                </Link>

                {booking.paymentStatus !== "paid" &&
                  booking.bookingStatus !== "cancelled" && (
                    <button
                      className="btn btn-outline-danger w-100"
                      onClick={() => cancelBooking(booking._id)}
                    >
                      Cancel Booking
                    </button>
                  )}
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default MyBookings;
