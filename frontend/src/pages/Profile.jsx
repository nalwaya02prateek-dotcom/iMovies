
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";

function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState({ name: "", email: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    API.get("/users/profile")
      .then((res) => setUser(res.data.user))
      .catch(() => setError("Unable to load profile"));
  }, []);

  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const res = await API.put("/users/profile", user);
      setUser(res.data.user);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setMessage("Profile updated successfully");
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Update failed");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="container py-5">
      <div className="card shadow-sm p-4 mx-auto" style={{ maxWidth: 550 }}>
        <h2 className="mb-4">My Profile</h2>

        {message && <div className="alert alert-success">{message}</div>}
        {error && <div className="alert alert-danger">{error}</div>}

        <form onSubmit={updateProfile}>
          <label className="form-label">Name</label>
          <input
            className="form-control mb-3"
            value={user.name || ""}
            onChange={(e) => setUser({ ...user, name: e.target.value })}
            required
          />

          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control mb-3"
            value={user.email || ""}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            required
          />

          <button className="btn btn-danger w-100">Save Changes</button>
        </form>

        <Link to="/my-bookings" className="btn btn-outline-dark mt-3">
          My Bookings
        </Link>

        <button className="btn btn-outline-danger mt-3" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}

export default Profile;
