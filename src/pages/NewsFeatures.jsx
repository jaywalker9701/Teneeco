import React from 'react';
import { ChevronRight } from 'lucide-react';

const NewsFeatures = () => {
  const articles = [
    {
      title: "Monroe Ride Solutions’ Advanced MCx Damping Technology Coming to North American Passenger Vehicles",
      date: "March 31, 2026",
      summary: "Introduction of the MCx damping technology for the North American market, focusing on ride comfort and handling."
    },
    {
      title: "DRiV Expands Ferodo Premier Copper-Free Brake Pads for Commercial Vehicles",
      date: "March 05, 2026",
      summary: "Expansion of the eco-friendly, copper-free brake pad line for commercial vehicle applications."
    },
    {
      title: "Teneeco Joins Cadillac Formula 1® Team as Official Technical Partner Ahead of 2026 Debut",
      date: "January 22, 2026",
      summary: "Official technical partnership announcement with Cadillac for their upcoming F1 entry."
    },
    {
      title: "DRiV Showcases Commercial Vehicle Portfolio at HDAW 2026",
      date: "January 15, 2026",
      summary: "Highlights from the Heavy Duty Aftermarket Week (HDAW) 2026, showcasing the latest commercial vehicle solutions."
    },
    {
      title: "DRiV Expands Walker CARB-Compliant CalCat Coverage Across High-Demand Vehicles",
      date: "December 11, 2025",
      summary: "Increased coverage for emissions-compliant catalytic converters to meet strict regulatory standards."
    }
  ];

  return (
    <div className="news-page">
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">NEWS & FEATURES</h1>
          <p style={{ color: 'white', fontSize: '1.2rem', opacity: 0.9, maxWidth: '600px', marginTop: '1.5rem' }}>
            Thought leadership, reflections on process, and exploration to advance our understanding.
          </p>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="news-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '3rem' }}>
            {articles.map((article, index) => (
              <div key={index} className="news-card" style={{ borderBottom: '1px solid #eee', paddingBottom: '2rem' }}>
                <span style={{ color: '#666', fontSize: '0.9rem', fontWeight: '700', textTransform: 'uppercase' }}>{article.date}</span>
                <h3 style={{ color: '#001d34', fontSize: '1.5rem', margin: '1rem 0', lineHeight: '1.3', fontWeight: '800' }}>{article.title}</h3>
                <p style={{ color: '#555', lineHeight: '1.6', marginBottom: '1.5rem' }}>{article.summary}</p>
                <a href="#" style={{ color: '#0033A0', fontWeight: '700', textDecoration: 'none', display: 'inline-flex', alignItems: 'center' }}>
                  Read more <ChevronRight size={18} style={{ marginLeft: '5px' }} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default NewsFeatures;
