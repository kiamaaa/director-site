import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

function AddDirector() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    birthYear: '',
    nationality: '',
    bio: '',
    profileImage: '',
    movies: []
  });
  const [newMovie, setNewMovie] = useState({
    title: '',
    year: '',
    rating: '',
    description: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleMovieChange = (e) => {
    const { name, value } = e.target;
    setNewMovie({
      ...newMovie,
      [name]: value
    });
  };

  const addMovie = () => {
    if (newMovie.title && newMovie.year) {
      const movieToAdd = {
        id: Date.now(),
        title: newMovie.title,
        year: parseInt(newMovie.year),
        rating: parseFloat(newMovie.rating) || 0,
        description: newMovie.description
      };
      setFormData({
        ...formData,
        movies: [...formData.movies, movieToAdd]
      });
      setNewMovie({
        title: '',
        year: '',
        rating: '',
        description: ''
      });
    }
  };

  const removeMovie = (movieId) => {
    setFormData({
      ...formData,
      movies: formData.movies.filter(m => m.id !== movieId)
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const newDirector = {
        ...formData,
        birthYear: parseInt(formData.birthYear),
        id: Date.now(),
        profileImage: formData.profileImage || 'https://randomuser.me/api/portraits/men/1.jpg'
      };
      
      await api.newDirectors(newDirector);
      alert(`Director "${formData.name}" has been added successfully!`);
      navigate('/directors');
    } catch (error) {
      console.error('Error adding director:', error);
      alert('Failed to add director. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="form-container">
      <h1 className="form-title"> Add New Director</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="movie-section">
          <h2>Basic Information</h2>
          
          <div className="form-group">
            <label className="form-label">Name :</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Birth Year :</label>
            <input
              type="text"
              name="birthYear"
              value={formData.birthYear}
              onChange={handleInputChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Nationality :</label>
            <input
              type="text"
              name="nationality"
              value={formData.nationality}
              onChange={handleInputChange}
              required
              className="form-input"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Biography :</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleInputChange}
              rows="4"
              required
              className="form-textarea"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Profile Image URL:</label>
            <input
              type="text"
              name="profileImage"
              value={formData.profileImage}
              onChange={handleInputChange}
              placeholder="https://example.com/director-image.jpg"
              className="form-input"
            />
          </div>
        </div>

        <div className="movie-section">
          <h2>🎬 Add Movies</h2>
          
          <div style={{ marginBottom: '20px', padding: '15px', backgroundColor: '#f9f9f9', borderRadius: '6px' }}>
            <h3>Movie Details</h3>
            <div>
              <input
                type="text"
                name="title"
                placeholder="Movie Title *"
                value={newMovie.title}
                onChange={handleMovieChange}
                className="form-input"
                style={{ marginBottom: '10px' }}
              />
              <input
                type="number"
                name="year"
                placeholder="Year "
                value={newMovie.year}
                onChange={handleMovieChange}
                className="form-input"
                style={{ width: '48%', marginRight: '4%', display: 'inline-block' }}
              />
              <input
                type="number"
                name="rating"
                placeholder="Rating (0-10)"
                step="0.1"
                value={newMovie.rating}
                onChange={handleMovieChange}
                className="form-input"
                style={{ width: '48%', display: 'inline-block' }}
              />
              <textarea
                name="description"
                placeholder="Movie Description"
                value={newMovie.description}
                onChange={handleMovieChange}
                rows="2"
                className="form-textarea"
                style={{ marginTop: '10px' }}
              />
              <button
                type="button"
                onClick={addMovie}
                className="add-movie-btn"
              >
                + Add to Filmography
              </button>
            </div>
          </div>

          <h3>Added Movies ({formData.movies.length})</h3>
          {formData.movies.length === 0 ? (
            <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>No movies added yet. Use the form above to add movies.</p>
          ) : (
            formData.movies.map(movie => (
              <div key={movie.id} style={{
                marginBottom: '10px',
                padding: '10px',
                border: '1px solid #e0e0e0',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <strong>{movie.title}</strong> ({movie.year}) - ⭐ {movie.rating}/10
                  <br />
                  <small>{movie.description}</small>
                </div>
                <button
                  type="button"
                  onClick={() => removeMovie(movie.id)}
                  className="remove-movie-btn"
                >
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            type="submit"
            disabled={loading}
            className="submit-button"
          >
            {loading ? 'Adding...' : 'Add Director'}
          </button>
          <button
            type="button"
            onClick={() => navigate('/directors')}
            className="cancel-button"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default AddDirector;