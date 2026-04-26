import React from 'react';
import { Link } from 'react-router-dom';

const SiteMap = () => {
  return (
    <div className="legal-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">SITE MAP</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="sitemap-grid">
            <div className="sitemap-col">
              <h3>Teneeco</h3>
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About Us</Link></li>
                <li><Link to="/about/our-story">Our Story</Link></li>
                <li><Link to="/about/our-customers">Our Customers</Link></li>
                <li><Link to="/about/our-leadership">Executive Leadership</Link></li>
                <li><Link to="/about/sustainability">Sustainability</Link></li>
              </ul>
            </div>
            
            <div className="sitemap-col">
              <h3>Solutions</h3>
              <ul>
                <li><Link to="/solutions/clean-air">Clean Air</Link></li>
                <li><Link to="/solutions/powertrain">Powertrain</Link></li>
                <li><Link to="/solutions/industrial">Industrial</Link></li>
                <li><Link to="/solutions/performance-solutions">Performance Solutions</Link></li>
              </ul>
            </div>

            <div className="sitemap-col">
              <h3>Careers & News</h3>
              <ul>
                <li><Link to="/careers">Careers Home</Link></li>
                <li><Link to="/careers/why-Teneeco">Why Teneeco</Link></li>
                <li><Link to="/careers/Teneeco-way">The Teneeco Way</Link></li>
                <li><Link to="/news-and-features">News & Features</Link></li>
                <li><Link to="/newsroom">Newsroom</Link></li>
              </ul>
            </div>

            <div className="sitemap-col">
              <h3>Contact & Legal</h3>
              <ul>
                <li><Link to="/contact">Contact Us</Link></li>
                <li><Link to="/locations">Locations</Link></li>
                <li><Link to="/code-of-conduct">Code of Conduct</Link></li>
                <li><Link to="/ethics-hotline">Ethics Hotline</Link></li>
                <li><Link to="/terms-conditions">Terms & Conditions</Link></li>
                <li><Link to="/privacy-statement">Privacy Statement</Link></li>
                <li><Link to="/governance">Governance</Link></li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SiteMap;
