import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useParams, Link } from 'react-router-dom';
import { ChevronRight, Shield, Globe, Award } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams();

  // Mock data for products/solutions
  const productData = {
    'clean-air': {
      title: 'CLEAN AIR SOLUTIONS',
      subtitle: 'Driving Towards Zero Emissions',
      desc: 'Teneeco is a global leader in designing, manufacturing, and marketing emission control products and systems for the light vehicle, commercial truck, and off-highway markets.',
      features: [
        'Advanced Selective Catalytic Reduction (SCR)',
        'Gasoline Particulate Filters (GPF)',
        'Acoustic Systems and Lightweight Valves',
        'Cold-End and Hot-End Assemblies'
      ],
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200'
    },
    'powertrain': {
      title: 'POWERTRAIN SOLUTIONS',
      subtitle: 'Innovative Engine Technologies',
      desc: 'Our Powertrain business group is a global leader in providing innovative products for internal combustion, hybrid, and electric powertrains.',
      features: [
        'Advanced Piston and Ring Systems',
        'High-Performance Cylinder Liners',
        'Valve Seats and Guides',
        'Sealing and Gasket Solutions'
      ],
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200'
    }
  };

  const product = productData[id] || productData['clean-air'];

  const productSchema = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "description": product.desc,
    "image": product.img,
    "brand": {
      "@type": "Brand",
      "name": "Teneeco"
    },
    "offers": {
      "@type": "Offer",
      "availability": "https://schema.org/InStock",
      "url": `https://www.teneeco.com/product/${id}`
    }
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
        "name": "Solutions",
        "item": "https://www.teneeco.com/solutions"
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": product.title,
        "item": `https://www.teneeco.com/product/${id}`
      }
    ]
  };

  return (
    <div className="product-detail-page">
      <Helmet>
        <title>{product.title} | Teneeco Technologies</title>
        <meta name="description" content={product.desc} />
        <link rel="canonical" href={`https://www.teneeco.com/product/${id}`} />
        <script type="application/ld+json">
          {JSON.stringify(productSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <section className="contact-hero" style={{ height: '50vh' }}>
        <div className="container">
          <Link to="/solutions" style={{ color: '#C1D82F', textDecoration: 'none', display: 'flex', alignItems: 'center', marginBottom: '2rem', fontWeight: '700' }}>
            <ChevronRight size={18} style={{ transform: 'rotate(180deg)', marginRight: '5px' }} /> BACK TO SOLUTIONS
          </Link>
          <h1 className="hero-title">{product.title}</h1>
          <p style={{ color: 'white', fontSize: '1.5rem', opacity: 0.9 }}>{product.subtitle}</p>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '6rem' }}>
            <div>
              <h2 style={{ marginTop: 0 }}>OVERVIEW</h2>
              <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: '#555', marginBottom: '3rem' }}>
                {product.desc}
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
                {product.features.map((f, i) => (
                  <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1.5rem', background: '#f8f9fa', borderRadius: '4px' }}>
                    <Shield size={24} color="#0033A0" />
                    <span style={{ fontWeight: '700', color: '#001d34' }}>{f}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="product-sidebar">
              <div style={{ padding: '3rem', background: '#001d34', color: 'white', borderRadius: '4px' }}>
                <h3 style={{ color: 'white', marginBottom: '2rem' }}>TECHNICAL EXPERTISE</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                  <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <Globe size={32} color="#C1D82F" />
                    <div>
                      <h4 style={{ margin: 0, color: 'white' }}>Global Network</h4>
                      <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', opacity: 0.8 }}>Engineering centers on 5 continents.</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1.5rem' }}>
                    <Award size={32} color="#C1D82F" />
                    <div>
                      <h4 style={{ margin: 0, color: 'white' }}>Industry Leader</h4>
                      <p style={{ margin: '0.5rem 0 0', fontSize: '0.9rem', opacity: 0.8 }}>Over 100 years of innovation.</p>
                    </div>
                  </div>
                </div>
                <button className="btn-discover" style={{ width: '100%', marginTop: '3rem', borderColor: '#C1D82F', color: '#C1D82F' }}>
                  REQUEST SPECIFICATIONS
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
