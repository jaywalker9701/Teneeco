import React, { useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Search, Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  // Close menu when route changes
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMenuOpen]);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className={`site-header ${isHome ? 'is-home' : 'is-not-home'} ${isMenuOpen ? 'menu-open' : ''}`}>
      {/* Top Utility Bar - Hidden on Mobile */}
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-links">
            <Link to="/contact">Contact Us</Link>
            <Link to="/locations">Locations</Link>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <nav className="main-navbar">
        <div className="container nav-content">
          <Link to="/" className="logo-brand">Teneeco</Link>

          {/* Mobile Menu Toggle */}
          <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
            {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>

          <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
            <li className="has-dropdown">
              <Link to="/solutions">SOLUTIONS</Link>
            </li>
            <li className="has-dropdown">
              <Link to="/careers">CAREERS</Link>
            </li>
            <li className="has-dropdown">
              <Link to="/news">NEWS & FEATURES</Link>
            </li>
            <li className="has-dropdown">
              <Link to="/suppliers">SUPPLIERS</Link>
            </li>
            <li className="has-dropdown">
              <Link to="/about">ABOUT US</Link>
            </li>
            <li className="mobile-only">
              <Link to="/contact">CONTACT US</Link>
            </li>
            <li className="mobile-only">
              <Link to="/locations">LOCATIONS</Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
