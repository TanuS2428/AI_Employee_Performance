import React from 'react';
import { Briefcase, Star, Mail } from 'lucide-react';

const EmployeeCard = ({ employee, selected, onSelect }) => {
  const getScoreClass = (score) => {
    if (score >= 80) return 'score-high';
    if (score >= 50) return 'score-med';
    return 'score-low';
  };

  return (
    <div 
      className={`glass-panel employee-card ${selected ? 'selected' : ''}`}
      style={{ cursor: onSelect ? 'pointer' : 'default', border: selected ? '2px solid var(--accent-color)' : '' }}
      onClick={() => onSelect && onSelect(employee._id)}
    >
      <h3>{employee.name}</h3>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
        <Briefcase size={16} /> {employee.department}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '0.9rem' }}>
        <Mail size={16} /> {employee.email}
      </div>
      
      <div style={{ marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '0.5rem' }}>SKILLS</div>
        <div>
          {employee.skills.map((skill, i) => (
            <span key={i} className="badge skill-badge">{skill}</span>
          ))}
        </div>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--glass-border)', paddingTop: '1rem', marginTop: '1rem' }}>
        <div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>EXPERIENCE</div>
          <div style={{ fontWeight: '600' }}>{employee.experience} yrs</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>PERFORMANCE</div>
          <div className={getScoreClass(employee.performanceScore)} style={{ fontWeight: '700', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
            <Star size={16} /> {employee.performanceScore}/100
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeCard;
