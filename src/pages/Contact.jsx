import React from 'react';
import ContactSection from '../components/ContactSection';

const Contact = () => {
  return (
    <div className="contact-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">CONTACT US</h1>
        </div>
      </section>

      <ContactSection />
    </div>
  );
};

export default Contact;


