import React from 'react';
import { useNavigate } from 'react-router-dom';

function SimpleNavbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('notes');
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary">
      <div className="container">
        <span className="navbar-brand">MeteorNotes</span>
        <div className="navbar-nav me-auto">
          <button 
            className="nav-link btn btn-link text-white"
            onClick={() => navigate('/add-note')}
          >
            Add Note
          </button>
          <button 
            className="nav-link btn btn-link text-white"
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

export default SimpleNavbar;