
import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

function Payment() {
  const location = useLocation();
  const navigate = useNavigate();

  const bookingId = location.state?.bookingId;

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const payNow = async () => {
    if (!bookingId) {
      setError("Booking ID missing. Please create a booking again.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Step 1: Create demo payment order
      const orderResponse = await API.post("/payments/create-order", {
        bookingId,
      });

      const orderId = orderResponse.data.orderId;

      // Step 2: Simulate successful demo payment
      await API.post("/payments/verify", {
        orderId,
        demoPaymentId: `DEMO-PAY-${Date.now()}`,
      });

      alert("Demo Payment Successful! Your booking is confirmed.");

      navigate("/my-bookings");
    } catch (err) {
      setError(
        err.response?.data?.message || "Demo payment failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div
        className="card shadow mx-auto p-4 text-center"
        style={{ maxWidth: "500px" }}
      >
        <h2 className="fw-bold mb-3">Complete Your Payment</h2>

        <p className="text-secondary">
          iMovies Demo Payment Gateway
        </p>

        <div className="alert alert-info">
          <strong>Demo Mode</strong>
          <p className="mb-0">
            No real money will be deducted.
          </p>
        </div>

        {error && (
          <div className="alert alert-danger">{error}</div>
        )}

        <button
          className="btn btn-danger btn-lg mt-3"
          onClick={payNow}
          disabled={loading || !bookingId}
        >
          {loading ? "Processing..." : "Pay Now (Demo)"}
        </button>

        <button
          className="btn btn-outline-secondary mt-3"
          onClick={() => navigate("/my-bookings")}
          disabled={loading}
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default Payment;
