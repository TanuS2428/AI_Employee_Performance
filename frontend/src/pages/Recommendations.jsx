import React, { useState, useEffect } from 'react';
import api from '../api';
import EmployeeCard from '../components/EmployeeCard';
import { Sparkles, BrainCircuit } from 'lucide-react';

const Recommendations = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const [analyzing, setAnalyzing] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchEmployees = async () => {
      try {
        const { data } = await api.get('/employees');
        setEmployees(data);
      } catch (err) {
        setError('Failed to load employees.');
      } finally {
        setLoadingEmployees(false);
      }
    };
    fetchEmployees();
  }, []);

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) {
      setSelectedIds(selectedIds.filter(item => item !== id));
    } else {
      setSelectedIds([...selectedIds, id]);
    }
  };

  const generateRecommendations = async () => {
    if (selectedIds.length === 0) return;
    
    setAnalyzing(true);
    setError('');
    setResults(null);
    
    try {
      const { data } = await api.post('/ai/recommend', { employeeIds: selectedIds });
      setResults(data.recommendations);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate recommendations. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
        <BrainCircuit size={32} color="var(--accent-color)" />
        <h2>AI Performance Analytics</h2>
      </div>

      <div className="grid grid-cols-1" style={{ gridTemplateColumns: results ? '1fr 1fr' : '1fr', gap: '2rem' }}>
        
        {/* Selection Area */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ margin: 0 }}>Select Employees</h3>
            <button 
              className="btn btn-primary" 
              disabled={selectedIds.length === 0 || analyzing}
              onClick={generateRecommendations}
            >
              <Sparkles size={18} /> {analyzing ? 'Analyzing...' : 'Generate Insights'}
            </button>
          </div>
          
          {error && <div style={{ color: 'var(--danger)', marginBottom: '1rem' }}>{error}</div>}

          {loadingEmployees ? (
            <div className="loader"></div>
          ) : (
            <div className="grid grid-cols-2 animate-in" style={{ gridTemplateColumns: results ? '1fr' : 'repeat(auto-fill, minmax(300px, 1fr))' }}>
              {employees.map(emp => (
                <EmployeeCard 
                  key={emp._id} 
                  employee={emp} 
                  selected={selectedIds.includes(emp._id)}
                  onSelect={toggleSelect}
                />
              ))}
            </div>
          )}
        </div>

        {/* Results Area */}
        {results && (
          <div className="glass-panel animate-in" style={{ padding: '2rem' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Sparkles size={20} color="var(--accent-color)" /> AI Insights
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {Array.isArray(results) ? results.map((res, index) => (
                <div key={index} style={{ background: 'rgba(255,255,255,0.03)', padding: '1.5rem', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
                  <h4 style={{ color: 'var(--accent-color)', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between' }}>
                    {res.employeeName}
                    {res.ranking && <span className="badge">Rank #{res.ranking}</span>}
                  </h4>
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>Promotion Assessment</div>
                    <div>{res.promotionRecommendation}</div>
                  </div>
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>Training Suggestions</div>
                    <div>{res.trainingSuggestions}</div>
                  </div>
                  
                  <div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.25rem', textTransform: 'uppercase' }}>Performance Feedback</div>
                    <div style={{ fontStyle: 'italic', color: 'rgba(255,255,255,0.8)' }}>"{res.aiFeedback}"</div>
                  </div>
                </div>
              )) : (
                <div>Unexpected response format. Please try again.</div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Recommendations;
