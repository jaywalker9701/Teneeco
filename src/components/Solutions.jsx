import React, { useState } from 'react';
import cleanAirImg from '../assets/Teneeco_way_industrial_collage_1777025032805.png'; // Fallback for now

const Solutions = () => {
  const [activeTab, setActiveTab] = useState('Clean Air');

  const tabs = [
    { 
      name: 'Clean Air', 
      content: 'As global experts in emissions control systems, Team Teneeco designs, engineers, and manufactures solutions that power the transportation industry, from light vehicle to commercial trucks and off-highway vehicles.',
      img: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      name: 'Powertrain', 
      content: 'Our powertrain solutions focus on efficiency and performance, delivering advanced technology for the next generation of internal combustion and hybrid engines.',
      img: 'https://images.unsplash.com/photo-1504917595217-d4dc5ebe6122?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      name: 'Performance Solutions', 
      content: 'We provide specialized performance systems that enhance vehicle handling and ride comfort, pushing the boundaries of automotive engineering.',
      img: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&q=80&w=1200'
    },
    { 
      name: 'DRiV', 
      content: 'DRiV is a leading global supplier of innovative products and services to the aftermarkets and original equipment manufacturers.',
      img: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1200'
    }
  ];

  const activeContent = tabs.find(t => t.name === activeTab);

  return (
    <section className="solutions-tabbed-section">
      <div className="container">
        <div className="solutions-header">
          <div className="solutions-title-group">
            <span className="section-subtitle">SOLUTIONS</span>
            <h2 className="section-title">FUELING THE FUTURE</h2>
          </div>
          <a href="/solutions" className="btn-view-all">
            View all solutions <span className="arrow">»</span>
          </a>
        </div>

        <div className="solutions-tabs">
          <div className="tabs-nav">
            {tabs.map(tab => (
              <button
                key={tab.name}
                className={`tab-btn ${activeTab === tab.name ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.name)}
              >
                {tab.name}
              </button>
            ))}
          </div>

          <div className="tab-content-wrapper">
            <div className="tab-image">
                <img 
                  src={activeContent.img} 
                  alt={`${activeContent.name} - Teneeco Solutions`} 
                  loading="lazy"
                />
            </div>
            <div className="tab-details">
              <div className="tab-description">
                <p>{activeContent.content}</p>
                <p>Our cutting-edge technologies don't simply meet the demand for fuel economy, emissions control, and acoustic performance, they continuously redefine the standard.</p>
                <p>We're not waiting for the future of eco-friendly mobility, we're building it.</p>
              </div>
              <a href={`/solutions/${activeTab.toLowerCase().replace(' ', '-')}`} className="tab-link">
                Explore {activeTab} <span className="arrow">»</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Solutions;
