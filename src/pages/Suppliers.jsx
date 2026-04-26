import React from 'react';
import { FileText, ShieldCheck, Users, Globe } from 'lucide-react';

const Suppliers = () => {
  return (
    <div className="suppliers-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">SUPPLIERS</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper" style={{ maxWidth: '1000px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem' }}>
              <div>
                <h2 style={{ marginTop: 0 }}>GENERAL RESOURCES</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    <FileText size={32} color="#0033A0" />
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Supplier Requirements Manual</h4>
                      <p style={{ margin: '0.5rem 0 0', color: '#666' }}>The core document outlining the expectations for all Teneeco suppliers.</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    <ShieldCheck size={32} color="#0033A0" />
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Restricted Substances</h4>
                      <p style={{ margin: '0.5rem 0 0', color: '#666' }}>Guidelines regarding hazardous materials in the supply chain.</p>
                    </div>
                  </div>
                </div>

                <h2 style={{ marginTop: '4rem' }}>PURCHASING TERMS</h2>
                <p>Global purchasing terms and conditions governing all supplier relationships.</p>
                <a href="#" style={{ color: '#0033A0', fontWeight: '700', textDecoration: 'underline' }}>View Global Purchase Terms</a>
              </div>

              <div>
                <h2 style={{ marginTop: 0 }}>SUPPLIER ENGAGEMENT</h2>
                <p style={{ fontSize: '1.1rem', fontStyle: 'italic', color: '#555', borderLeft: '4px solid #C1D82F', paddingLeft: '1.5rem' }}>
                  "Teneeco values the strength that comes from a broad and inclusive supplier network. We recognize that having a diverse supplier base facilitates mutual success."
                </p>
                
                <h2 style={{ marginTop: '4rem' }}>SUSTAINABILITY</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginTop: '2rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    <Users size={32} color="#0033A0" />
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Supplier Code of Conduct</h4>
                      <p style={{ margin: '0.5rem 0 0', color: '#666' }}>Ethical, social, and environmental standards for our partners.</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'flex-start' }}>
                    <Globe size={32} color="#0033A0" />
                    <div>
                      <h4 style={{ margin: 0, fontSize: '1.2rem', fontWeight: '800' }}>Conflict Minerals Policy</h4>
                      <p style={{ margin: '0.5rem 0 0', color: '#666' }}>Ensuring responsible sourcing across all categories.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Suppliers;
