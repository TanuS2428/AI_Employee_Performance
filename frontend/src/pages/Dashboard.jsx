import React, { useState, useEffect } from 'react';
import api from '../api';
import EmployeeCard from '../components/EmployeeCard';
import { Search } from 'lucide-react';

const Dashboard = () => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchEmployees = async (department = '') => {
    setLoading(true);
    try {
      const endpoint = department ? `/employees/search?department=${department}` : '/employees';
      const { data } = await api.get(endpoint);
      setEmployees(data);
    } catch (error) {
      console.error('Error fetching employees', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEmployees(searchTerm);
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2>Employee Directory</h2>
        
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '400px' }}>
          <input
            type="text"
            className="form-control"
            placeholder="Search by department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
            <Search size={20} />
          </button>
          {searchTerm && (
            <button type="button" className="btn btn-outline" onClick={() => { setSearchTerm(''); fetchEmployees(''); }}>
              Clear
            </button>
          )}
        </form>
      </div>

      {loading ? (
        <div className="loader"></div>
      ) : employees.length === 0 ? (
        <div className="glass-panel" style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
          No employees found.
        </div>
      ) : (
        <div className="grid grid-cols-3 animate-in">
          {employees.map((emp) => (
            <EmployeeCard key={emp._id} employee={emp} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Dashboard;
