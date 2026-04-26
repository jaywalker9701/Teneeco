import React from 'react';
import careersHeroImg from '../assets/careers_hero.png';

const Careers = () => {
  return (
    <div className="careers-page">
      <section className="careers-hero">
        <div className="hero-overlay" style={{ backgroundImage: `url(${careersHeroImg})` }}></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">TEAM Teneeco</h1>
            <p className="hero-text">
              At Teneeco, we're not just manufacturing products; we're shaping the future of transportation. Our relentless pursuit of excellence drives us to push boundaries, challenge norms and continuously evolve. Here, your ideas have the power to transform the way the world moves.
            </p>
            <a href="https://jobs.teneeco.com" className="btn-join" target="_blank" rel="noopener noreferrer">
              Join Team Teneeco <span className="external-icon">↗</span>
            </a>
          </div>
        </div>
      </section>

      <section className="way-careers-section">
        <div className="container">
          <div className="way-content">
            <h2 className="way-title">THE Teneeco WAY</h2>
            <p className="way-text">
              At Teneeco, winning isn't simply a goal; it's integral to our culture. It drives us to challenge the status quo, push the boundaries of what's possible, and do it again and again.
            </p>
            <a href="/about" className="btn-discover">
              Discover why <span className="arrow">»</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;
