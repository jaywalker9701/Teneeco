import React, { useState, useEffect } from 'react';

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has already made a choice
    const consent = localStorage.getItem('teneeco-cookie-consent');
    if (!consent) {
      // Small delay before showing the banner
      const timer = setTimeout(() => {
        setIsVisible(true);
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleConsent = (choice) => {
    localStorage.setItem('teneeco-cookie-consent', choice);
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-consent-banner">
      <div className="container">
        <div className="cookie-content">
          <div className="cookie-text">
            <h4>COOKIE CONSENT</h4>
            <p>
              We use cookies to enhance your experience, analyze site traffic, and serve personalized content. By clicking "Allow All", you consent to our use of cookies.
            </p>
          </div>
          <div className="cookie-actions">
            <button className="btn-reject" onClick={() => handleConsent('rejected')}>
              REJECT
            </button>
            <button className="btn-allow" onClick={() => handleConsent('allowed')}>
              ALLOW ALL
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;
