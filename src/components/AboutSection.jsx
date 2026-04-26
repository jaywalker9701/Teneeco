import React from 'react';
import TeneecoWayImage from '../assets/Teneeco_way_industrial_collage_1777025032805.png';

const AboutSection = () => {
  return (
    <section className="about-way-section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-subtitle">ABOUT US</span>
            <h2 className="section-title">THE TENEECO WAY</h2>
            
            <p className="about-text">
              We build what vehicles cannot run without — clean air, powertrain, and ride performance systems engineered to perform under real-world pressure.
            </p>
            
            <p className="about-text">
              The TENEECO Way drives how we deliver, aligning our teams around speed, discipline, and execution that uphold uncompromising quality while managing complexity at scale.
            </p>
            
            <p className="about-text">
              From the precision of the Formula 1® grid to the demands of everyday mobility, performance leaves no room for compromise.
            </p>
            
            <p className="about-text bold-text">
              Neither do we.
            </p>
            
            <a href="/about" className="btn-explore">
              Explore more <span className="arrow-icon">»</span>
            </a>
          </div>
          
          <div className="about-image">
          <img 
            src={TeneecoWayImage} 
            alt="The TENEECO Way - Industrial Excellence" 
            loading="lazy"
          />
        </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
