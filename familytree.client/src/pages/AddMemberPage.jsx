import React, { useState } from 'react';
import familyService from '../services/familyService';
import './AddMemberPage.css';

const AddMemberPage = ({ onMemberAdded, onCancel }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    gender: 'M',
    relation: 1,
    relationID: null,
    generation: 0,
    relationshipToRoot: ''
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await familyService.addMember(formData);
      onMemberAdded(); // Refresh the main page
    } catch (err) {
      setError('Failed to add family member. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-member-page">
      <div className="add-member-container">
        <h2>Add New Family Member</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit} className="add-member-form">
          <div className="form-group">
            <label htmlFor="firstName">First Name:</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender:</label>
            <select
              id="gender"
              name="gender"
              value={formData.gender}
              onChange={handleInputChange}
            >
              <option value="M">Male</option>
              <option value="F">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="relation">Relation:</label>
            <select
              id="relation"
              name="relation"
              value={formData.relation}
              onChange={handleInputChange}
            >
              <option value={0}>Root</option>
              <option value={1}>Child</option>
              <option value={2}>Spouse</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="generation">Generation:</label>
            <input
              type="number"
              id="generation"
              name="generation"
              value={formData.generation}
              onChange={handleInputChange}
              min="0"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="relationshipToRoot">Relationship to Root:</label>
            <input
              type="text"
              id="relationshipToRoot"
              name="relationshipToRoot"
              value={formData.relationshipToRoot}
              onChange={handleInputChange}
              placeholder="e.g., Father, Mother, Brother"
            />
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              onClick={onCancel}
              className="btn-cancel"
              disabled={loading}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn-submit"
              disabled={loading}
            >
              {loading ? 'Adding...' : 'Add Member'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddMemberPage; 