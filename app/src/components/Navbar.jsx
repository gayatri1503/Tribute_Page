import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <Link to="/">
            <span className="logo-text">Lokmanya Tilak</span>
          </Link>
        </div>
        
        <div className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <Link 
            to="/" 
            className={`nav-link ${isActive('/')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Home
          </Link>
          <Link 
            to="/biography" 
            className={`nav-link ${isActive('/biography')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Biography
          </Link>
          <Link 
            to="/works" 
            className={`nav-link ${isActive('/works')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Works
          </Link>
          <Link 
            to="/quotes" 
            className={`nav-link ${isActive('/quotes')}`}
            onClick={() => setIsMenuOpen(false)}
          >
            Quotes
          </Link>
        </div>

        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;