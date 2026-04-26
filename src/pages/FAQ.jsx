import React from 'react';
import { Helmet } from 'react-helmet-async';

const FAQ = () => {
  const faqs = [
    {
      q: "What industries does Teneeco serve?",
      a: "Teneeco is a global leader in designing, manufacturing, and marketing automotive products for original equipment (OE) and aftermarket customers, serving the passenger car, commercial truck, off-highway, and industrial markets."
    },
    {
      q: "Where can I find Teneeco products?",
      a: "Our products are available worldwide through an extensive network of distributors and original equipment manufacturers. You can find our specific brands like Monroe, Champion, and Walker at most major automotive parts retailers."
    },
    {
      q: "What are your core business segments?",
      a: "We operate through four business groups: Clean Air, Powertrain, Performance Solutions, and DRiV (Aftermarket & Ride Performance)."
    },
    {
      q: "How can I apply for a job at Teneeco?",
      a: "Please visit our Careers page to view current openings and submit your application through our global recruitment portal."
    },
    {
      q: "What is your commitment to sustainability?",
      a: "Teneeco is committed to environmental stewardship and sustainable operations. We focus on reducing emissions through our Clean Air solutions and optimizing efficiency in our manufacturing processes."
    }
  ];

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(faq => ({
      "@type": "Question",
      "name": faq.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.a
      }
    }))
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": "https://www.teneeco.com"
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "FAQ",
        "item": "https://www.teneeco.com/faq"
      }
    ]
  };

  return (
    <div className="legal-page">
      <Helmet>
        <title>Frequently Asked Questions | Teneeco</title>
        <meta name="description" content="Find answers to common questions about Teneeco's automotive products, industries served, and sustainability commitment." />
        <link rel="canonical" href="https://www.teneeco.com/faq" />
        <script type="application/ld+json">
          {JSON.stringify(faqSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">FREQUENTLY ASKED QUESTIONS</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper" style={{ maxWidth: '900px' }}>
            {faqs.map((faq, index) => (
              <div key={index} style={{ marginBottom: '3rem', paddingBottom: '2rem', borderBottom: '1px solid #eee' }}>
                <h3 style={{ fontSize: '1.4rem', fontWeight: '800', color: '#001d34', marginBottom: '1rem', textTransform: 'uppercase' }}>
                  {faq.q}
                </h3>
                <p style={{ fontSize: '1.1rem', lineHeight: '1.7', color: '#555' }}>
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;
