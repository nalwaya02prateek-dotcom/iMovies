
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../services/api";

function SeatSelection() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [show, setShow] = useState(null);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get(`/shows/${id}`)
      .then((res) => setShow(res.data.show || res.data))
      .catch(() => setError("Unable to load show details."));
  }, [id]);

  const toggleSeat = (seat) => {
    setSelectedSeats((prev) =>
      prev.includes(seat)
        ? prev.filter((s) => s !== seat)
        : [...prev, seat]
    );
  };

  const bookSeats = async () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }

    try {
      const response = await API.post("/bookings", {
        showId: id,
        seats: selectedSeats,
      });

      alert("Booking created. Continue to payment.");

      navigate("/payment", {
        state: {
          bookingId: response.data.booking._id,
        },
      });
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    }
  };

  if (error) return <div className="container py-5">{error}</div>;
  if (!show) return <div className="container py-5">Loading seats...</div>;

  const totalSeats = show.totalSeats || 100;
  const bookedSeats = show.bookedSeats || [];
  const rows = Math.ceil(totalSeats / 10);

  return (
    <div className="container py-5 text-center">
      <h2>Select Your Seats</h2>
      <p>Price per seat: ₹{show.price}</p>

      <div className="bg-secondary text-white p-2 rounded mb-4 mx-auto"
        style={{ maxWidth: 500 }}>
        SCREEN THIS WAY
      </div>

      <div className="d-flex flex-wrap justify-content-center gap-2 mx-auto"
        style={{ maxWidth: 500 }}>
        {Array.from({ length: rows * 10 }, (_, index) => {
          const seat = `${String.fromCharCode(65 + Math.floor(index / 10))}${(index % 10) + 1}`;

          if (index >= totalSeats) return null;

          const booked = bookedSeats.includes(seat);
          const selected = selectedSeats.includes(seat);

          return (
            <button
              key={seat}
              disabled={booked}
              onClick={() => toggleSeat(seat)}
              className={`btn btn-sm ${
                booked
                  ? "btn-secondary"
                  : selected
                  ? "btn-success"
                  : "btn-outline-danger"
              }`}
            >
              {seat}
            </button>
          );
        })}
      </div>

      <div className="mt-4">
        <p>Selected Seats: {selectedSeats.join(", ") || "None"}</p>
        <h5>Total: ₹{selectedSeats.length * show.price}</h5>

        <button className="btn btn-danger mt-2" onClick={bookSeats}>
          Continue to Booking
        </button>
      </div>
    </div>
  );
}

export default SeatSelection;
