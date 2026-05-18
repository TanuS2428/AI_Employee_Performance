import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Users, PlusCircle, Brain, LogOut } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <nav className="navbar glass-panel">
      <Link to="/" className="nav-brand">AI Analytics Pro</Link>
      <div className="nav-links">
        <Link to="/" className="btn btn-outline" style={{ border: 'none' }}>
          <Users size={18} /> Dashboard
        </Link>
        <Link to="/add-employee" className="btn btn-outline" style={{ border: 'none' }}>
          <PlusCircle size={18} /> Add Employee
        </Link>
        <Link to="/recommendations" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>
          <Brain size={18} /> AI Analysis
        </Link>
        <button onClick={handleLogout} className="btn btn-outline" style={{ border: 'none', color: 'var(--danger)' }}>
          <LogOut size={18} /> Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
