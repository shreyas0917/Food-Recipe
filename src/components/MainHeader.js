import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import NavLink from './NavLink';
import './MainHeader.css';

function MainHeader() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <img src="/images/logo.png" alt="NextLevel Food Logo" />
          NextLevel Food
        </Link>

        <button 
          className="mobile-menu-toggle"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <ul>
            <li>
              <NavLink to="/meals" onClick={() => setIsMobileMenuOpen(false)}>Browse Meals</NavLink>
            </li>
            <li>
              <NavLink to="/community" onClick={() => setIsMobileMenuOpen(false)}>Community</NavLink>
            </li>
            <li>
              <NavLink to="/meals/share" onClick={() => setIsMobileMenuOpen(false)}>Share Recipe</NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default MainHeader;

