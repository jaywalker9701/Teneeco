import React from 'react';
import { Helmet } from 'react-helmet-async';
import Hero from '../components/Hero';
import AboutSection from '../components/AboutSection';
import PurposeSection from '../components/PurposeSection';
import Solutions from '../components/Solutions';
import Footprint from '../components/Footprint';
import SustainabilitySection from '../components/SustainabilitySection';
import ContactSection from '../components/ContactSection';

const Home = () => {
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "name": "Teneeco",
    "url": "https://www.teneeco.com",
    "logo": "https://www.teneeco.com/favicon.svg",
    "description": "Teneeco is a leading designer, manufacturer and marketer of automotive products for original equipment and aftermarket customers.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "15701 Technology Drive",
      "addressLocality": "Northville",
      "addressRegion": "MI",
      "postalCode": "48168",
      "addressCountry": "USA"
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+1-248-372-8000",
      "contactType": "customer service"
    }
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://www.teneeco.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://www.teneeco.com/search?q={search_term_string}",
      "query-input": "required name=search_term_string"
    }
  };

  return (
    <div className="home-page">
      <Helmet>
        <title>Teneeco | Driving Advancements in Global Mobility</title>
        <meta name="description" content="Official website of Teneeco. Explore our automotive solutions in Clean Air, Powertrain, and Performance Solutions." />
        <link rel="canonical" href="https://www.teneeco.com" />
        <script type="application/ld+json">
          {JSON.stringify(schemaMarkup)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(websiteSchema)}
        </script>
      </Helmet>
      <Hero />
      <AboutSection />
      <PurposeSection />
      <Solutions />
      <Footprint />
      <SustainabilitySection />
      <ContactSection />
    </div>
  );
};

export default Home;
