import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-content">
        <div className="footer-left">
          <div className="footer-brand">Teneeco</div>
          <p className="footer-description">
            Driving advancements in global mobility through four business groups: Clean Air, Powertrain, Performance Solutions, and DRiV.
          </p>
        </div>
        
        <div className="footer-links-grid">
          <div className="footer-col">
            <h4>QUICK LINKS</h4>
            <ul>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/news">News & Features</Link></li>
              <li><Link to="/suppliers">Suppliers</Link></li>
              <li><Link to="/contact">Contact Us</Link></li>
              <li><Link to="/locations">Locations</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>SUPPORT</h4>
            <ul>
              <li><Link to="/faq">FAQ</Link></li>
              <li><Link to="/shipping-policy">Shipping Policy</Link></li>
              <li><Link to="/returns-refunds">Returns & Refunds</Link></li>
              <li><Link to="/site-map">Site Map</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>COMPLIANCE</h4>
            <ul>
              <li><Link to="/code-of-conduct">Code of Conduct</Link></li>
              <li><Link to="/ethics-hotline">Ethics Hotline</Link></li>
              <li><Link to="/terms-conditions">Terms & Conditions</Link></li>
              <li><Link to="/privacy-statement">Privacy Statement</Link></li>
              <li><Link to="/governance">Governance</Link></li>
              <li><Link to="/cookie-settings">Cookie Settings</Link></li>
            </ul>
          </div>
        </div>
      </div>
      
      <div className="footer-bottom">
        <div className="container">
          <div className="copyright">
            © {new Date().getFullYear()} Teneeco Inc. All Rights Reserved.
          </div>
          <div className="footer-bottom-links">
            <Link to="/privacy-statement">Privacy</Link>
            <Link to="/terms-conditions">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
