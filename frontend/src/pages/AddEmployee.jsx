import React, { useState } from 'react';
import api from '../api';
import { useNavigate } from 'react-router-dom';

const AddEmployee = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      await api.post('/employees', payload);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-in" style={{ maxWidth: '600px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '2rem' }}>Add New Employee</h2>
      
      <div className="glass-panel" style={{ padding: '2rem' }}>
        {error && <div style={{ color: 'var(--danger)', marginBottom: '1.5rem', padding: '1rem', background: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-2">
            <div className="form-group">
              <label>Full Name</label>
              <input type="text" className="form-control" name="name" value={formData.name} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Email Address</label>
              <input type="email" className="form-control" name="email" value={formData.email} onChange={handleChange} required />
            </div>
          </div>

          <div className="form-group">
            <label>Department</label>
            <input type="text" className="form-control" name="department" placeholder="e.g. Engineering" value={formData.department} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Skills (comma separated)</label>
            <input type="text" className="form-control" name="skills" placeholder="React, Node.js, Python" value={formData.skills} onChange={handleChange} required />
          </div>

          <div className="grid grid-cols-2">
            <div className="form-group">
              <label>Performance Score (0-100)</label>
              <input type="number" className="form-control" name="performanceScore" min="0" max="100" value={formData.performanceScore} onChange={handleChange} required />
            </div>
            <div className="form-group">
              <label>Years of Experience</label>
              <input type="number" className="form-control" name="experience" min="0" step="0.5" value={formData.experience} onChange={handleChange} required />
            </div>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
            {loading ? 'Saving...' : 'Save Employee Details'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddEmployee;
