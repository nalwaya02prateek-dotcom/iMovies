
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import API from "../services/api";

function MovieDetails() {
  const { id } = useParams();

  const [movie, setMovie] = useState(null);
  const [shows, setShows] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");
  const [error, setError] = useState("");

  const fetchData = async () => {
    try {
      const [movieRes, showRes, reviewRes] = await Promise.all([
        API.get(`/movies/${id}`),
        API.get(`/shows?movie=${id}`),
        API.get(`/reviews/${id}`),
      ]);

      setMovie(movieRes.data.movie || movieRes.data);
      setShows(showRes.data.shows || showRes.data);
      setReviews(reviewRes.data.reviews || []);
    } catch (err) {
      setError("Unable to load movie details.");
    }
  };

  useEffect(() => {
    fetchData();
  }, [id]);

  const addFavorite = async () => {
    try {
      await API.post(`/watchlist/${id}`);
      alert("Movie added to favorites!");
    } catch (err) {
      alert(err.response?.data?.message || "Please login first");
    }
  };

  const submitReview = async (e) => {
    e.preventDefault();

    try {
      await API.post(`/reviews/${id}`, {
        rating: Number(rating),
        comment,
      });

      setComment("");
      await fetchData();
      alert("Review submitted successfully!");
    } catch (err) {
      alert(err.response?.data?.message || "Unable to submit review");
    }
  };

  if (error) return <div className="container py-5">{error}</div>;
  if (!movie) return <div className="container py-5">Loading...</div>;

  return (
    <div className="container py-5">
      <div className="row g-4">
        <div className="col-md-4">
          <img
            src={movie.poster || "https://placehold.co/400x550"}
            alt={movie.title}
            className="img-fluid rounded shadow"
          />
        </div>

        <div className="col-md-8">
          <h1>{movie.title}</h1>
          <p>{movie.description}</p>
          <p><b>Genre:</b> {movie.genre?.join(", ")}</p>
          <p><b>Language:</b> {movie.language}</p>
          <p><b>Duration:</b> {movie.duration} minutes</p>
          <p><b>Rating:</b> {movie.rating}/10</p>
          <p><b>Cast:</b> {movie.cast?.join(", ") || "Not available"}</p>
          <p>
            <b>Release Date:</b>{" "}
            {movie.releaseDate
              ? new Date(movie.releaseDate).toLocaleDateString()
              : "Not available"}
          </p>

          <button className="btn btn-danger me-2" onClick={addFavorite}>
            Add to Favorites
          </button>
        </div>
      </div>

      <hr className="my-5" />

      <h3>Available Shows</h3>

      <div className="row g-3">
        {shows.length === 0 ? (
          <p>No shows available.</p>
        ) : (
          shows.map((show) => (
            <div className="col-md-4" key={show._id}>
              <div className="card p-3 shadow-sm">
                <h5>{show.theatre?.name || "Theatre"}</h5>
                <p>Date: {new Date(show.showDate).toLocaleDateString()}</p>
                <p>Time: {show.showTime}</p>
                <p>Price: ₹{show.price}</p>

                <Link
                  to={`/shows/${show._id}/seats`}
                  className="btn btn-danger"
                >
                  Select Seats
                </Link>
              </div>
            </div>
          ))
        )}
      </div>

      <hr className="my-5" />

      <h3>Reviews and Ratings</h3>

      <form onSubmit={submitReview} className="mb-4">
        <label className="form-label">Rating</label>
        <select
          className="form-select mb-3"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        >
          {[5, 4, 3, 2, 1].map((n) => (
            <option key={n} value={n}>{n} Stars</option>
          ))}
        </select>

        <textarea
          className="form-control mb-3"
          placeholder="Write your review..."
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          required
        />

        <button className="btn btn-dark">Submit Review</button>
      </form>

      {reviews.map((review) => (
        <div className="card p-3 mb-2" key={review._id}>
          <b>{review.user?.name || "User"}</b>
          <p className="mb-1">Rating: {review.rating}/5</p>
          <p>{review.comment}</p>
        </div>
      ))}
    </div>
  );
}

export default MovieDetails;
