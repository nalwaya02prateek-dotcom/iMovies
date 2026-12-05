
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Favorites() {
  const [favorites, setFavorites] = useState([]);
  const [error, setError] = useState("");

  const fetchFavorites = async () => {
    try {
      const res = await API.get("/watchlist");
      setFavorites(res.data.watchlist || []);
    } catch (err) {
      setError("Unable to load favorites. Please login.");
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const removeFavorite = async (movieId) => {
    try {
      await API.delete(`/watchlist/${movieId}`);
      fetchFavorites();
    } catch (err) {
      setError("Unable to remove movie.");
    }
  };

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4">My Favorites</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="row g-4">
        {favorites.length === 0 ? (
          <p>No favorite movies found.</p>
        ) : (
          favorites.map((item) => {
            const movie = item.movie || item;

            return (
              <div className="col-md-3" key={movie._id}>
                <div className="card h-100 shadow-sm">
                  <img
                    src={movie.poster || "https://placehold.co/300x400"}
                    className="card-img-top"
                    alt={movie.title}
                    style={{ height: 300, objectFit: "cover" }}
                  />

                  <div className="card-body">
                    <h5>{movie.title}</h5>

                    <Link
                      to={`/movies/${movie._id}`}
                      className="btn btn-dark w-100 mb-2"
                    >
                      View Movie
                    </Link>

                    <button
                      className="btn btn-outline-danger w-100"
                      onClick={() => removeFavorite(movie._id)}
                    >
                      Remove Favorite
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}

export default Favorites;
