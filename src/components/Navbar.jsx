import { useLocation, Link } from 'react-router-dom';
import { Search } from 'lucide-react';

const Navbar = () => {
  const location = useLocation();
  const isHome = location.pathname === '/';

  return (
    <header className={`site-header ${isHome ? 'is-home' : 'is-not-home'}`}>
      {/* Top Utility Bar */}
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

          <ul className="nav-menu">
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
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
