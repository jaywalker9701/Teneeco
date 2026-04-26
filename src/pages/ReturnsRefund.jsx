import React from 'react';
import { Helmet } from 'react-helmet-async';

const ReturnsRefund = () => {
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
        "name": "Returns & Refund Policy",
        "item": "https://www.teneeco.com/returns-refunds"
      }
    ]
  };

  return (
    <div className="legal-page">
      <Helmet>
        <title>Returns & Refund Policy | Teneeco</title>
        <meta name="description" content="Teneeco's policies regarding product returns and refunds for our automotive solutions." />
        <link rel="canonical" href="https://www.teneeco.com/returns-refunds" />
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">RETURNS & REFUNDS</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper">
            <h2>QUALITY GUARANTEE</h2>
            <p>We stand behind the quality of our automotive and industrial solutions. If a product does not meet our rigorous standards or your expectations, we are committed to making it right.</p>
            
            <h2>RETURN PROCESS</h2>
            <p>Items must be returned in their original packaging and condition within 30 days of receipt. Custom-engineered solutions or installed components may have different return conditions based on the specific service agreement.</p>

            <h3>How to Initiate a Return</h3>
            <ol style={{ marginLeft: '1.5rem', marginBottom: '2rem' }}>
              <li>Contact our customer service team at support@teneeco.com.</li>
              <li>Provide your order number and reason for the return.</li>
              <li>Receive an RMA (Return Merchandise Authorization) number and shipping instructions.</li>
            </ol>

            <h2>REFUNDS</h2>
            <p>Once your return is received and inspected, we will notify you of the approval or rejection of your refund. Approved refunds will be processed back to the original method of payment within 5-10 business days.</p>

            <h2>WARRANTY CLAIMS</h2>
            <p>Many Teneeco products are covered by specific performance warranties. For warranty-related issues, please refer to the documentation provided with your product or contact our technical support team.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ReturnsRefund;
