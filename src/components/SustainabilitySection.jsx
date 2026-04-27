import React from 'react';
import sustainabilityImg from '../assets/sustainability_forest.png';

const SustainabilitySection = () => {
  return (
    <section className="sustainability-section">
      <div className="container">
        <div className="sustainability-header">
          <div className="sustainability-info">
            <span className="section-subtitle">SUSTAINABILITY</span>
            <h2 className="section-title">BOLD STEPS TODAY. LASTING IMPACT TOMORROW.</h2>
            <p className="sustainability-description">
              Team Teneeco's unwavering commitment to social responsibility and sustainability is absolute, no matter the challenge. We continuously improve our environmental, health, and safety practices while crafting premium products that power global mobility—today and for the future.
            </p>
          </div>
          <div className="sustainability-cta">
            <a href="/sustainability" className="btn-journey">
              Follow our journey <span className="arrow">»</span>
            </a>
          </div>
        </div>
        
        <div className="sustainability-video-wrapper">
          <iframe
            src="https://www.youtube.com/embed/ISpun9rztbk?autoplay=1&mute=1&loop=1&playlist=ISpun9rztbk&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0"
            frameBorder="0"
            allow="autoplay; encrypted-media"
            allowFullScreen
            title="Sustainability Video"
            className="sustainability-video"
          ></iframe>
          <div className="video-overlay-blocker"></div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
