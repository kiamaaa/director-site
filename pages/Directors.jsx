import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';

function Directors() {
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
      setError('Failed to load directors. Please ensure JSON Server is running.');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="loading">Loading directors...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="home-container">
      <h1 className="home-title">All Film Directors</h1>
      <p className="home-subtitle">Explore our collection of talented directors</p>
      
      <div className="directors-grid">
        {directors.map(director => (
          <div key={director.id} className="director-card">
            <img 
              src={director.profileImage} 
              alt={director.name}
              className="director-image"
              onError={(e) => {
                e.target.src = 'https://randomuser.me/api/portraits/men/1.jpg';
              }}
            />
            <div className="director-info">
              <h2 className="director-name">{director.name}</h2>
              <p><strong className="detail-label">Born:</strong> {director.birthYear}</p>
              <p><strong className="detail-label">Nationality:</strong> {director.nationality}</p>
              <p className="director-bio">{director.bio?.substring(0, 80)}...</p>
              <p><strong className="detail-label">🎬 Movies:</strong> {director.movies?.length || 0}</p>
              
              <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                <Link to={`/director/${director.id}`}>
                  <button className="view-button">View Details →</button>
                </Link>
                <Link to={`/updatedirector/${director.id}`}> 
                  <button className="edit-button" style={{ padding: '12px 20px' }}>Edit</button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Directors;