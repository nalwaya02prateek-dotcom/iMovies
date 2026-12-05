
import { useEffect, useState } from "react";
import API from "../services/api";

function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/admin/stats")
      .then((res) => setStats(res.data))
      .catch((err) =>
        setError(err.response?.data?.message || "Unable to load dashboard")
      );
  }, []);

  const cards = stats
    ? [
        ["Total Users", stats.totalUsers],
        ["Total Movies", stats.totalMovies],
        ["Total Theatres", stats.totalTheatres],
        ["Total Shows", stats.totalShows],
        ["Total Bookings", stats.totalBookings],
        ["Paid Bookings", stats.paidBookings],
        ["Total Revenue", `₹${stats.totalRevenue}`],
      ]
    : [];

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">Admin Dashboard</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      {!stats ? (
        <p>Loading dashboard...</p>
      ) : (
        <>
          <div className="row g-4">
            {cards.map(([label, value]) => (
              <div className="col-md-4" key={label}>
                <div className="card shadow-sm p-4 h-100">
                  <h6 className="text-secondary">{label}</h6>
                  <h2 className="fw-bold text-danger">{value}</h2>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <h4>Management</h4>
            <div className="d-flex flex-wrap gap-2 mt-3">
              <a href="/admin/movies" className="btn btn-danger">
                Manage Movies
              </a>
              <a href="/admin/theatres" className="btn btn-dark">
                Manage Theatres
              </a>
              <a href="/admin/shows" className="btn btn-dark">
                Manage Shows
              </a>
              <a href="/admin/bookings" className="btn btn-dark">
                Manage Bookings
              </a>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default AdminDashboard;
