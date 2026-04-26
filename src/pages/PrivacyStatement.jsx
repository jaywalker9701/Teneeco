import React from 'react';
import { Helmet } from 'react-helmet-async';

const PrivacyStatement = () => {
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
        "name": "Privacy Statement",
        "item": "https://www.teneeco.com/privacy-statement"
      }
    ]
  };

  return (
    <div className="legal-page">
      <Helmet>
        <title>Privacy Statement | Teneeco</title>
        <meta name="description" content="Official Privacy Statement of Teneeco. Learn how we collect, use, and share your personal information." />
        <link rel="canonical" href="https://www.teneeco.com/privacy-statement" />
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">PRIVACY STATEMENT</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper">
            <h2>WHO WE ARE</h2>
            <p>Teneeco is a leading designer, manufacturer and marketer of automotive products for original equipment and aftermarket customers. Our principal place of business is located at 15701 Technology Drive, Northville, MI 48168, USA. Teneeco is the provider of the website www.teneeco.com and is responsible for the personal information processing in connection with the use of the website.</p>
            
            <h2>WHAT THIS PRIVACY STATEMENT APPLIES TO</h2>
            <p>This Privacy Statement applies to personal information collected through Our business operations and Our Sites (such as https://www.teneeco.com and/or any related services, sales, marketing or events websites, microsites, brand sites or applications that rely on this Privacy Statement (collectively in this Privacy Statement as "Site").</p>

            <h2>THE PERSONAL INFORMATION WE COLLECT ABOUT YOU</h2>
            <p>We collect personal information that enables Us to identify you, such as your name, postal address, e-mail address, or telephone number. We collect other information about you, such as information about your internet connection, the browser you use to access Our Site and usage details.</p>

            <h3>Information you provide to Us</h3>
            <p>We collect personal information that you provide to Us, such as name, mailing address, email, telephone number, payment information, and correspondence. This includes information provided at the time of registering to use Our Site, subscribing to Our service, uploading documents, or requesting further services.</p>

            <h3>Information We collect through automatic data collection technologies</h3>
            <p>As you navigate through and interact with Our Site, We may use automatic data collection technologies such as cookies to collect certain information about your equipment, browsing actions, and patterns, including details of your visits to Our Site, traffic data, location data, logs, and resources accessed.</p>

            <h2>HOW WE SHARE YOUR INFORMATION</h2>
            <p>We only share information when We have Legitimate Business Interest, your Consent, when We have to comply with a Legal Obligation, when We have to protect your rights and others, or Performance of a contract that you are part of. We restrict access to your information to only those persons who need to use it for the relevant purpose.</p>

            <h2>YOUR RIGHTS</h2>
            <p>Depending on the country or region you are located in, you may have certain rights as an individual, which you may exercise in relation to the personal information We hold about you. This includes the right to access, rectification, erasure, and to object to processing.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrivacyStatement;
