import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { api } from "../services/api";

function Home() {
  const [directors, setDirectors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDirectors();
  }, []);

  const fetchDirectors = async () => {
    try {
      setLoading(true);
      const response = await api.getDirectors();
      setDirectors(response.data);
      setError(null);
    } catch (err) {
      setError("Failed to load directors. Please make sure JSON Server is running on port 3001");
      console.error("Error fetching directors:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading directors...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="home-container">
      <h1 className="home-title">RENOWNED DIRECTORS!!!</h1>
      <p className="home-subtitle">
        Explore the cinematic genius of world-renowned filmmakers
      </p>

      <div className="directors-grid">
        {directors.map((director) => (
          <div key={director.id} className="director-card">
            <div className="director-image-container">
              <img
                src={director.profileImage}
                alt={director.name}
                className="director-image"
                onError={(e) => {
                  e.target.src = "https://randomuser.me/api/portraits/men/1.jpg";
                }}
              />
            </div>
            <div className="director-info">
              <h2 className="director-name">{director.name}</h2>
              <p className="director-bio">{director.bio?.substring(0, 100)}...</p>

              <h3 className="section-title">🎥 Recent Films:</h3>
              <ul className="movie-list">
                {director.movies?.slice(0, 3).map((movie) => (
                  <li key={movie.id} className="movie-item">
                    <span className="movie-title">{movie.title}</span> 
                    <span className="movie-year"> ({movie.year})</span> - 
                    <span className="movie-rating"> ⭐ {movie.rating}/10</span>
                  </li>
                ))}
                {director.movies?.length > 3 && (
                  <li className="movie-item" style={{ color: "#8B0000", fontWeight: "bold" }}>
                    + {director.movies.length - 3} more...
                  </li>
                )}
              </ul>

              <Link to={`/director/${director.id}`}>
                <button className="view-button">
                  View Complete Filmography →
                </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;