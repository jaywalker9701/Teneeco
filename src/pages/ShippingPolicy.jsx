import React from 'react';
import { Helmet } from 'react-helmet-async';

const ShippingPolicy = () => {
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
        "name": "Shipping Policy",
        "item": "https://www.teneeco.com/shipping-policy"
      }
    ]
  };

  return (
    <div className="legal-page">
      <Helmet>
        <title>Shipping Policy | Teneeco</title>
        <meta name="description" content="Detailed information about Teneeco's local and international shipping policies." />
        <link rel="canonical" href="https://www.teneeco.com/shipping-policy" />
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>
      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">SHIPPING POLICY</h1>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="legal-text-wrapper">
            <h2>LOGISTICS & DISTRIBUTION</h2>
            <p>At Teneeco, we maintain a sophisticated global distribution network to ensure your industrial and automotive components arrive on time and in perfect condition. Our shipping processes are optimized for speed, reliability, and safety.</p>
            
            <h2>SHIPPING METHODS</h2>
            <h3>Domestic Shipping (USA)</h3>
            <p>Standard ground shipping typically arrives within 3-5 business days. Expedited shipping options (2-day and Overnight) are available for critical components at an additional cost.</p>

            <h3>International Shipping</h3>
            <p>We ship to over 150 countries. International transit times vary based on customs and local logistics, typically ranging from 7-14 business days. All international shipments are fully tracked.</p>

            <h2>FREIGHT & BULK ORDERS</h2>
            <p>Large-scale industrial orders (Clean Air systems, Powertrain assemblies) are shipped via freight. Our logistics team will coordinate specific delivery windows and requirements for these shipments.</p>

            <h2>TRACKING YOUR ORDER</h2>
            <p>Once your order is processed, you will receive a tracking number via email. You can monitor your shipment status through our portal or directly via the carrier's website.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ShippingPolicy;
