import React from 'react';

const Footprint = () => {
  return (
    <section className="section footprint">
      <div className="container">
        <h2 style={{ marginBottom: '1rem', background: 'none', WebkitTextFillColor: 'white' }}>A GLOBAL FOOTPRINT</h2>
        <p style={{ marginBottom: '4rem', color: 'rgba(255,255,255,0.8)' }}>Delivering value to customers worldwide.</p>
        
        <div className="stats-grid">
          <div className="stat-item">
            <span className="stat-number">71,000</span>
            <span className="stat-label">Team Members</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">200+</span>
            <span className="stat-label">Manufacturing Sites</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">40+</span>
            <span className="stat-label">Engineering Centers</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Footprint;
