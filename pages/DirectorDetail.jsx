import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { api } from '../services/api';

function DirectorDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [director, setDirector] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchDirector();
  }, [id]);

  const fetchDirector = async () => {
    try {
      setLoading(true);
      const response = await api.getDirectorsbyID(id);
      setDirector(response.data);
      setError(null);
    } catch (err) {
      setError('Director not found');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteMovie = async (movieId) => {
    if (window.confirm('Are you sure you want to delete this movie?')) {
      try {
        await api.deleteMovie(parseInt(id), movieId);
        await fetchDirector();
        alert('Movie deleted successfully!');
      } catch (err) {
        alert('Failed to delete movie');
        console.error(err);
      }
    }
  };

  if (loading) return <div className="loading">Loading director details...</div>;
  if (error) return <div className="error">{error}</div>;
  if (!director) return <div className="error">Director not found</div>;

  return (
    <div className="detail-container">
      <div className="button-group">
        <button onClick={() => navigate(-1)} className="back-button">
          ← Go Back
        </button>
        <Link to={`/updatedirector/${director.id}`}>
          <button className="edit-button">
             Edit Director
          </button>
        </Link>
      </div>
      
      <div className="director-header">
        <div>
          <img 
            src={director.profileImage} 
            alt={director.name}
            className="director-avatar"
            onError={(e) => {
              e.target.src = 'https://randomuser.me/api/portraits/men/1.jpg';
            }}
          />
        </div>
        <div className="director-details">
          <h1>{director.name}</h1>
          <p className="detail-text"><span className="detail-label">Born:</span> {director.birthYear}</p>
          <p className="detail-text"><span className="detail-label">Nationality:</span> {director.nationality}</p>
          <p className="detail-text"><span className="detail-label">Bio:</span> {director.bio}</p>
        </div>
      </div>

      <div className="movies-section">
        <h2 className="movies-title">🎬 Complete Filmography ({director.movies?.length || 0} movies)</h2>
        <div>
          {director.movies?.map(movie => (
            <div key={movie.id} className="movie-card">
              <button
                onClick={() => handleDeleteMovie(movie.id)}
                className="delete-movie-btn"
              >
                Delete Movie
              </button>
              <h3 className="movie-title-large">{movie.title} ({movie.year})</h3>
              <p><strong>Rating:</strong> ⭐ {movie.rating}/10</p>
              <p>{movie.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DirectorDetail;