
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaFilm,
  FaSearch,
  FaTicketAlt,
  FaStar,
  FaPlay
} from "react-icons/fa";
import API from "../services/api";

function Home() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");
  const isLoggedIn = !!localStorage.getItem("token");
  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await API.get("/movies");
        setMovies(response.data.movies || []);
      } catch (err) {
        setError("Unable to load movies. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, []);

  const filteredMovies = movies.filter((movie) =>
    movie.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const nowShowing = filteredMovies.filter(
    (movie) => movie.status === "Now Showing"
  );

  const upcomingMovies = filteredMovies.filter(
    (movie) => movie.status === "Coming Soon"
  );

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
        <Link className="navbar-brand fw-bold text-danger fs-3" to="/">
          <FaFilm className="me-2" />
          iMovies
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto align-items-lg-center gap-3">

            <li className="nav-item">
              <Link className="nav-link active" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#movies">
                Movies
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#upcoming">
                Upcoming
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#about">
                About
              </a>
            </li>

            {!isLoggedIn ? (
              <>
                <li className="nav-item">
                  <Link className="btn btn-danger px-4" to="/login">
                    Login
                  </Link>
                </li>

                <li className="nav-item">
                  <Link
                    className="btn btn-outline-light px-4"
                    to="/register"
                  >
                    Sign Up
                  </Link>
                </li>
              </>
            ) : (
              <>
                {/* Normal User Features */}
                {!isAdmin && (
                  <>
                    <li className="nav-item">
                      <Link className="nav-link" to="/favorites">
                        Favorites
                      </Link>
                    </li>

                    <li className="nav-item">
                      <Link className="nav-link" to="/my-bookings">
                        My Bookings
                      </Link>
                    </li>
                  </>
                )}

                {/* Profile */}
                <li className="nav-item">
                  <Link className="nav-link" to="/profile">
                    My Profile
                  </Link>
                </li>

                {/* Admin Only */}
                {isAdmin && (
                  <li className="nav-item">
                    <Link className="btn btn-danger px-4" to="/admin">
                      Admin Dashboard
                    </Link>
                  </li>
                )}

                {/* Logout */}
                <li className="nav-item">
                  <button
                    className="btn btn-outline-light"
                    onClick={handleLogout}
                  >
                    Logout
                  </button>
                </li>
              </>
            )}

          </ul>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section text-white d-flex align-items-center">
        <div className="container">
          <span className="badge bg-danger mb-3 p-2">
            Welcome to iMovies
          </span>

          <h1 className="display-2 fw-bold">
            Experience Movies
            <br />
            <span className="text-danger">
              Like Never Before.
            </span>
          </h1>

          <p className="lead mt-3">
            Book your favourite movies, choose your seats
            <br />
            and enjoy an unforgettable cinema experience.
          </p>

          <div className="mt-4">
            <a href="#movies" className="btn btn-danger btn-lg me-3">
              <FaTicketAlt className="me-2" />
              Book Tickets
            </a>

            <a href="#movies" className="btn btn-outline-light btn-lg">
              <FaPlay className="me-2" />
              Explore Movies
            </a>
          </div>
        </div>
      </section>

      {/* Search Section */}
      <section className="container search-section">
        <div className="input-group shadow">
          <span className="input-group-text bg-white">
            <FaSearch />
          </span>

          <input
            type="text"
            className="form-control"
            placeholder="Search movies..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </section>

      {/* Now Showing */}
      <section className="container py-5" id="movies">
        <h2 className="fw-bold mb-4">Now Showing</h2>

        {loading ? (
          <p>Loading movies...</p>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : nowShowing.length === 0 ? (
          <div className="text-center py-5">
            <FaFilm size={50} className="text-secondary mb-3" />
            <h4>No Movies Available</h4>
            <p className="text-secondary">
              No movies found. Please check again later.
            </p>
          </div>
        ) : (
          <div className="row g-4">
            {nowShowing.map((movie) => (
              <div className="col-md-4 col-lg-3" key={movie._id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={
                      movie.poster ||
                      "https://placehold.co/400x550?text=No+Poster"
                    }
                    className="card-img-top movie-poster"
                    alt={movie.title}
                  />

                  <div className="card-body">
                    <h5 className="fw-bold">{movie.title}</h5>

                    <p className="text-secondary mb-2">
                      {movie.genre?.join(", ")}
                    </p>

                    <p className="mb-2">
                      {movie.language} | {movie.duration} min
                    </p>

                    <p className="text-warning">
                      <FaStar /> {movie.rating}/10
                    </p>

                    <Link
                      to={`/movies/${movie._id}`}
                      className="btn btn-danger w-100"
                    >
                      Book Tickets
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Upcoming Movies */}
      <section className="bg-light py-5" id="upcoming">
        <div className="container">
          <h2 className="fw-bold mb-4">Upcoming Movies</h2>

          <div className="row g-4">
            {upcomingMovies.length === 0 ? (
              <p className="text-secondary">
                No upcoming movies available.
              </p>
            ) : (
              upcomingMovies.map((movie) => (
                <div className="col-md-4 col-lg-3" key={movie._id}>
                  <div className="card h-100 shadow-sm">
                    <img
                      src={
                        movie.poster ||
                        "https://placehold.co/400x550?text=No+Poster"
                      }
                      className="card-img-top movie-poster"
                      alt={movie.title}
                    />

                    <div className="card-body">
                      <h5 className="fw-bold">{movie.title}</h5>

                      <p className="text-secondary">
                        {movie.genre?.join(", ")}
                      </p>

                      <span className="badge bg-warning text-dark">
                        Coming Soon
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="container py-5">
        <h2 className="text-center fw-bold mb-5">
          Why Choose iMovies?
        </h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="feature-card text-center p-4">
              <FaTicketAlt size={40} className="text-danger mb-3" />
              <h5>Easy Booking</h5>
              <p className="text-secondary">
                Book your movie tickets quickly and easily.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center p-4">
              <FaStar size={40} className="text-danger mb-3" />
              <h5>Latest Movies</h5>
              <p className="text-secondary">
                Explore the latest movies across different genres.
              </p>
            </div>
          </div>

          <div className="col-md-4">
            <div className="feature-card text-center p-4">
              <FaFilm size={40} className="text-danger mb-3" />
              <h5>Best Experience</h5>
              <p className="text-secondary">
                Enjoy a smooth and convenient booking experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-4" id="about">
        <h4 className="text-danger fw-bold">iMovies</h4>

        <p className="mb-2">
          Your ultimate movie ticket booking platform.
        </p>

        <p className="text-secondary mb-0">
          © 2026 iMovies. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default Home;
