import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand">MeteorNotes</span>
        <div className="navbar-nav me-auto">
          <button 
            className={`nav-link btn btn-link ${location.pathname === '/add-note' ? 'active' : ''}`}
            onClick={() => navigate('/add-note')}
          >
            Add Note
          </button>
          <button 
            className={`nav-link btn btn-link ${location.pathname === '/notes' ? 'active' : ''}`}
            onClick={() => navigate('/notes')}
          >
            View Notes
          </button>
        </div>
        <button className="btn btn-outline-light" onClick={logout}>
          Logout
        </button>
      </div>
    </nav>
  );
}

export default Navbar;