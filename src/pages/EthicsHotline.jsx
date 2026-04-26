import React from 'react';

const EthicsHotline = () => {
  return (
    <div className="legal-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">ETHICS HOTLINE</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper">
            <h2>Teneeco Compliance Hotline</h2>
            <p>At Teneeco, we are committed to an environment where open, honest communications are the expectation, not the exception. We want you to feel comfortable in approaching your supervisor or management in instances where you believe violations of policies or standards have occurred.</p>
            
            <p>In situations where you prefer to place an anonymous report in confidence, you are encouraged to use this hotline, hosted by a third-party provider, EthicsPoint. You are encouraged to submit reports relating to violations of our Code of Conduct, as well as ask for guidance related to policies and procedures and provide positive feedback.</p>

            <h2>Our Commitment to Non-Retaliation</h2>
            <p>Teneeco does not tolerate any form of retaliation against individuals who make reports in good faith. All reports are treated with the utmost confidentiality, and anonymity is protected to the extent permitted by law.</p>

            <div style={{ marginTop: '3rem' }}>
              <a 
                href="https://secure.ethicspoint.com/domain/media/en/gui/29312/index.html" 
                target="_blank" 
                rel="noopener noreferrer"
                className="btn-discover"
                style={{ display: 'inline-block' }}
              >
                ACCESS ETHICS HOTLINE
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default EthicsHotline;
