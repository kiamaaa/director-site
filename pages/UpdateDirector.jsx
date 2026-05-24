import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';

function UpdateDirector() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    birthYear: '',
    nationality: '',
    bio: '',
    profileImage: '',
    movies: []
  });

  useEffect(() => {
    fetchDirector();
  }, [id]);

  const fetchDirector = async () => {
    try {
      setLoading(true);
      const response = await api.getDirectorsbyID(id);
      setFormData({
        name: response.data.name,
        birthYear: response.data.birthYear,
        nationality: response.data.nationality,
        bio: response.data.bio,
        profileImage: response.data.profileImage || '',
        movies: response.data.movies || []
      });
      setError(null);
    } catch (err) {
      setError('Failed to load director. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    
    try {
      const updatedDirector = {
        ...formData,
        birthYear: parseInt(formData.birthYear),
        id: parseInt(id)
      };
      
      await api.updateDirectors(id, updatedDirector);
      alert('Director updated successfully!');
      navigate(`/director/${id}`);
    } catch (err) {
      setError('Failed to update director. Please try again.');
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <div className="loading">Loading director data...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="form-container">
      <h1 className="form-title">Update Director</h1>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label">Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Birth Year:</label>
          <input
            type="number"
            name="birthYear"
            value={formData.birthYear}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Nationality:</label>
          <input
            type="text"
            name="nationality"
            value={formData.nationality}
            onChange={handleChange}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Biography:</label>
          <textarea
            name="bio"
            value={formData.bio}
            onChange={handleChange}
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
            onChange={handleChange}
            className="form-input"
          />
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
          <button
            type="submit"
            disabled={saving}
            className="submit-button"
          >
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
          
          <button
            type="button"
            onClick={() => navigate(`/director/${id}`)}
            className="cancel-button"
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default UpdateDirector;