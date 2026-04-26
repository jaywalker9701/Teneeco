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
          <img src={sustainabilityImg} alt="Sustainability" className="sustainability-image" />
          <div className="video-play-overlay">
            {/* Minimalistic play bar representation as seen in the image */}
            <div className="video-controls-hint">
              <span className="play-icon">▶</span>
              <div className="progress-bar"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SustainabilitySection;
