import React from 'react';

const ContactSection = () => {
  return (
    <section className="find-us-section">
      <div className="container">
        <div className="find-us-grid">
          <div className="find-us-content">
            <span className="section-subtitle">FIND US</span>
            <h2 className="section-title">LOOKING FOR A SPECIFIC LOCATION?</h2>
            <p className="find-us-text">
              Find the right Teneeco contact in your region. Search for a manufacturing center near you or by count.
            </p>
            <a href="#" className="btn-location">
              Find a Location <span className="arrow-icon">»</span>
            </a>
          </div>
          
          <div className="find-us-image">
            <img 
              src="https://www.teneeco.com/contact-us/_jcr_content/root/main-par/section_copy/section-par/grid_container/grid/image.coreimg.82.1024.jpeg/1727292516161/contact-kunsziget.jpeg" 
              alt="Teneeco Location" 
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
