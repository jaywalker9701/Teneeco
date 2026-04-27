import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const SolutionsPage = () => {
  const categories = [
    { 
      title: 'CLEAN AIR', 
      slug: 'clean-air',
      desc: 'Leading global supplier of emission control technologies for light vehicle and commercial truck manufacturers.', 
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200' 
    },
    { 
      title: 'POWERTRAIN', 
      slug: 'powertrain',
      desc: 'Innovative solutions for internal combustion, hybrid, and electric powertrains to improve fuel economy and performance.', 
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200' 
    },
    { 
      title: 'PERFORMANCE SOLUTIONS', 
      desc: 'Advanced suspension technologies that deliver superior ride comfort, control, and vehicle stability.', 
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200' 
    },
    { 
      title: 'DRiV (AFTERMARKET)', 
      desc: 'Premium global aftermarket parts including Monroe ride control and Champion ignition systems.', 
      img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200' 
    }
  ];

  const itemListSchema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "itemListElement": categories.map((cat, idx) => ({
      "@type": "ListItem",
      "position": idx + 1,
      "name": cat.title,
      "description": cat.desc,
      "url": `https://www.teneeco.com/solutions#${cat.title.toLowerCase().replace(' ', '-')}`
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
        "name": "Solutions",
        "item": "https://www.teneeco.com/solutions"
      }
    ]
  };

  return (
    <div className="solutions-page">
      <Helmet>
        <title>Our Solutions | Teneeco Global Automotive Technologies</title>
        <meta name="description" content="Discover Teneeco's innovative solutions in Clean Air, Powertrain, Performance Solutions, and DRiV Aftermarket." />
        <link rel="canonical" href="https://www.teneeco.com/solutions" />
        <script type="application/ld+json">
          {JSON.stringify(itemListSchema)}
        </script>
        <script type="application/ld+json">
          {JSON.stringify(breadcrumbSchema)}
        </script>
      </Helmet>

      <section className="contact-hero">
        <div className="container">
          <h1 className="hero-title">OUR SOLUTIONS</h1>
          <p className="solutions-hero-text">
            We are driving advancements in global mobility through four business groups, each a leader in their respective categories.
          </p>
        </div>
      </section>

      <section className="legal-content-section">
        <div className="container">
          <div className="solutions-cards-grid">
            {categories.map((cat, idx) => (
              <div key={idx} className="solution-card">
                <img 
                  src={cat.img} 
                  alt={cat.title} 
                  className="solution-card-img"
                />
                <div className="solution-card-overlay">
                  <h2 className="solution-card-title">
                    {cat.title}
                  </h2>
                  <p className="solution-card-desc">{cat.desc}</p>
                  <Link 
                    to={`/product/${cat.slug || 'clean-air'}`} 
                    className="btn-discover btn-secondary-outline"
                  >
                    discover {cat.title.split(' ')[0]} <ChevronRight size={18} className="icon-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default SolutionsPage;
