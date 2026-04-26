import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="not-found-page" style={{ 
      height: '80vh', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center',
      textAlign: 'center',
      padding: '0 2rem'
    }}>
      <h1 style={{ fontSize: '10rem', fontWeight: '900', color: '#001d34', margin: 0, lineHeight: '1' }}>404</h1>
      <h2 style={{ fontSize: '2.5rem', textTransform: 'uppercase', color: '#0033A0', margin: '1rem 0 2rem' }}>Page Not Found</h2>
      <p style={{ maxWidth: '600px', fontSize: '1.2rem', color: '#666', marginBottom: '3rem' }}>
        The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
      </p>
      <div style={{ display: 'flex', gap: '2rem' }}>
        <Link to="/" className="btn-discover" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
          <Home size={18} /> GO TO HOMEPAGE
        </Link>
        <Link to="/contact" className="btn-discover" style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', borderColor: '#C1D82F', color: '#C1D82F' }}>
          CONTACT SUPPORT
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
