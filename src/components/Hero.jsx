import React from 'react';

const Hero = () => {
  return (
    <section className="hero-fullscreen">
      {/* YouTube Background Video */}
      <div className="video-background">
        <iframe
          src="https://www.youtube.com/embed/ISpun9rztbk?autoplay=1&mute=1&loop=1&playlist=ISpun9rztbk&controls=0&showinfo=0&rel=0&modestbranding=1&iv_load_policy=3&disablekb=1&fs=0"
          frameBorder="0"
          allow="autoplay; encrypted-media"
          allowFullScreen
          title="Background Video"
        ></iframe>
        <div className="video-overlay"></div>
      </div>
      
      <div className="hero-bottom-cta">
        <a href="#partnership" className="btn-hero-partnership">
          Learn about our new partnership &gt;&gt;
        </a>
      </div>

    </section>
  );
};

export default Hero;
