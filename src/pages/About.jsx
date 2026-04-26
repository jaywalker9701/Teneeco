import React from 'react';
import { 
  MessageSquare, 
  Scissors, 
  Timer, 
  Target, 
  Trophy,
  ChevronRight
} from 'lucide-react';

const About = () => {
  const logos = [
    { name: 'Ford', url: 'https://cdn.worldvectorlogo.com/logos/ford-1.svg' },
    { name: 'GM', url: 'https://cdn.worldvectorlogo.com/logos/general-motors-logo.svg' },
    { name: 'BMW', url: 'https://cdn.worldvectorlogo.com/logos/bmw-logo-2020-1.svg' },
    { name: 'Toyota', url: 'https://cdn.worldvectorlogo.com/logos/toyota-logo.svg' },
    { name: 'Mercedes', url: 'https://cdn.worldvectorlogo.com/logos/mercedes-benz-9.svg' },
    { name: 'Audi', url: 'https://cdn.worldvectorlogo.com/logos/audi-11.svg' },
    { name: 'Volkswagen', url: 'https://cdn.worldvectorlogo.com/logos/volkswagen-logo-2019.svg' },
    { name: 'Honda', url: 'https://cdn.worldvectorlogo.com/logos/honda-7.svg' },
    { name: 'Nissan', url: 'https://cdn.worldvectorlogo.com/logos/nissan-6.svg' },
    { name: 'Stellantis', url: 'https://cdn.worldvectorlogo.com/logos/stellantis-logo.svg' },
    { name: 'Hyundai', url: 'https://cdn.worldvectorlogo.com/logos/hyundai-motor-company-logo.svg' },
    { name: 'Kia', url: 'https://cdn.worldvectorlogo.com/logos/kia-6.svg' },
    { name: 'Volvo', url: 'https://cdn.worldvectorlogo.com/logos/volvo-2.svg' },
    { name: 'Caterpillar', url: 'https://cdn.worldvectorlogo.com/logos/caterpillar-8.svg' },
    { name: 'John Deere', url: 'https://cdn.worldvectorlogo.com/logos/john-deere-1.svg' },
    { name: 'Cummins', url: 'https://cdn.worldvectorlogo.com/logos/cummins-logo.svg' },
    { name: 'PACCAR', url: 'https://cdn.worldvectorlogo.com/logos/paccar.svg' },
    { name: 'Navistar', url: 'https://cdn.worldvectorlogo.com/logos/navistar.svg' },
    { name: 'Scania', url: 'https://cdn.worldvectorlogo.com/logos/scania-1.svg' },
    { name: 'MAN', url: 'https://cdn.worldvectorlogo.com/logos/man-2.svg' },
    { name: 'DAF', url: 'https://cdn.worldvectorlogo.com/logos/daf-4.svg' }
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section 
        className="about-hero" 
        style={{ 
          backgroundImage: 'url("https://images.unsplash.com/photo-1510672854267-9359d44d98aa?auto=format&fit=crop&q=80&w=1920")' 
        }}
      >
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title" style={{ textAlign: 'left' }}>POWERING WHAT'S NEXT</h1>
            <p className="hero-subtitle" style={{ textAlign: 'left' }}>
              With more than a century of innovation, Teneeco's pursuit of excellence is powered by a team who doesn't just adapt to change but accelerates it. And fueling that drive? Team Teneeco's collective focus on our purpose: to be the most trusted partner and the world's best manufacturer and distributor in the transportation industry.
            </p>
            <div style={{ textAlign: 'left' }}>
              <button className="btn-discover" style={{ border: '2px solid #C1D82F', background: 'transparent', color: '#C1D82F' }}>
                read our story <ChevronRight size={20} style={{ marginLeft: '10px' }} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="values-section">
        <div className="container">
          <span className="section-label">HOW WE WORK</span>
          <h2 className="section-title">OUR VALUES</h2>
          
          <div className="values-grid">
            <div className="value-item">
              <div className="value-icon-box">
                <MessageSquare size={48} color="#001d34" strokeWidth={1} />
              </div>
              <h3>RADICAL CANDOR</h3>
              <p>We must engage in productive debate and create constructive tension. Be open and brutally honest, with positive intent. Truth is harmony.</p>
            </div>

            <div className="value-item">
              <div className="value-icon-box">
                <Scissors size={48} color="#001d34" strokeWidth={1} />
              </div>
              <h3>SIMPLIFY</h3>
              <p>We must reject bureaucracy, minimize layers, and eliminate silos. Be clear, break down barriers, put together a plan, and focus on execution.</p>
            </div>

            <div className="value-item">
              <div className="value-icon-box">
                <Timer size={48} color="#001d34" strokeWidth={1} />
              </div>
              <h3>ORGANIZATIONAL VELOCITY</h3>
              <p>We must build a global team and an organizational structure that facilitates fast decision making, speed of execution matters.</p>
            </div>

            <div className="value-item">
              <div className="value-icon-box">
                <Target size={48} color="#001d34" strokeWidth={1} />
              </div>
              <h3>TENACIOUS EXECUTION</h3>
              <p>We must drive an accountability and ownership mindset that is the bedrock of our culture, and the foundation for all we do.</p>
            </div>

            <div className="value-item">
              <div className="value-icon-box">
                <Trophy size={48} color="#001d34" strokeWidth={1} />
              </div>
              <h3>WIN</h3>
              <p>We must win the trust and confidence of our employees and customers.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Leadership Section */}
      <section className="leadership-section">
        <div className="leadership-grid">
          <div className="leadership-content">
            <h2 className="section-title" style={{ marginBottom: '1.5rem', lineHeight: '1', textAlign: 'left' }}>OUR LEADERSHIP <br/>TEAM. OUR EDGE.</h2>
            <p style={{ fontSize: '1.1rem', color: '#555', marginBottom: '3rem', maxWidth: '500px', lineHeight: '1.6', textAlign: 'left' }}>
              Under the leadership of CEO Jim Voss, our leadership team is accelerating Teneeco's journey of becoming the most trusted partner and the world's best manufacturer and distributor in the transportation industry.
            </p>
            <div style={{ textAlign: 'left' }}>
              <button className="btn-discover" style={{ borderColor: '#0033A0', color: '#0033A0' }}>
                meet our leaders <ChevronRight size={20} style={{ marginLeft: '10px' }} />
              </button>
            </div>
          </div>
          <div className="leadership-image-wrapper">
            <img 
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=1000" 
              alt="CEO Jim Voss" 
              className="leadership-image"
              style={{ objectPosition: 'top center' }}
            />
          </div>
        </div>
      </section>

      {/* Our Impact Section */}
      <section className="impact-section">
        <div className="container">
          <div className="impact-header">
            <div>
              <span className="section-label" style={{ color: 'white', opacity: 0.8, textAlign: 'left' }}>OUR IMPACT</span>
              <h2 className="section-title" style={{ color: 'white', margin: 0, textAlign: 'left' }}>2024 BY THE NUMBERS</h2>
            </div>
            <button className="btn-discover" style={{ borderColor: '#C1D82F', color: '#C1D82F' }}>
              learn more <ChevronRight size={20} style={{ marginLeft: '10px' }} />
            </button>
          </div>

          <div className="impact-grid">
            <div className="impact-item">
              <div className="impact-value">30%</div>
              <p className="impact-text">reduction in recordable incident rate compared to the 2019 baseline</p>
            </div>
            <div className="impact-item">
              <div className="impact-value">23%</div>
              <p className="impact-text">reduction in energy consumption compared to the 2019 baseline</p>
            </div>
            <div className="impact-item">
              <div className="impact-value">18%</div>
              <p className="impact-text">reduction in GHG emissions intensity (scope 1 and 2) compared to the 2019 baseline</p>
            </div>
            <div className="impact-item">
              <div className="impact-value">89%</div>
              <p className="impact-text">of manufacturing sites were certified to ISO 14001 Environmental Management System</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Customers Section */}
      <section className="customers-section">
        <div className="container">
          <span className="section-label">OUR CUSTOMERS</span>
          <h2 className="section-title">WHO WE SERVE</h2>
          
          <div className="customers-grid">
            {logos.map((logo, index) => (
              <div key={index} className="customer-logo-box">
                <img src={logo.url} alt={logo.name} title={logo.name} onError={(e) => { e.target.style.display='none'; e.target.nextSibling.style.display='block'; }} />
                <span style={{ display: 'none', fontWeight: 'bold', color: '#999' }}>{logo.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
