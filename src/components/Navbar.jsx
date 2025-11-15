import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🔬</span>
          <span className="logo-text">DSA Visualizer</span>
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link 
              to="/" 
              className={`navbar-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              Home
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/sorting" 
              className={`navbar-link ${location.pathname === '/sorting' ? 'active' : ''}`}
            >
              Sorting
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/pathfinding" 
              className={`navbar-link ${location.pathname === '/pathfinding' ? 'active' : ''}`}
            >
              Pathfinding
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/trees" 
              className={`navbar-link ${location.pathname === '/trees' ? 'active' : ''}`}
            >
              Trees
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;

