import React from 'react';
import { Link } from 'react-router-dom';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Custom "T" Icon to match Teneeco branding
const customTIcon = L.divIcon({
  className: 'custom-t-marker',
  html: '<div class="marker-pin"><span>T</span></div>',
  iconSize: [30, 42],
  iconAnchor: [15, 42]
});

// Generate ~60 markers across the US
const generateUSLocations = () => {
  const locations = [];
  // Major clusters in industrial regions
  const clusters = [
    { lat: [41, 45], lng: [-85, -80], count: 20 }, // Michigan/Ohio area
    { lat: [33, 42], lng: [-122, -117], count: 8 }, // California
    { lat: [28, 35], lng: [-100, -94], count: 10 }, // Texas
    { lat: [35, 40], lng: [-80, -74], count: 12 }, // North East
    { lat: [30, 36], lng: [-88, -82], count: 10 }, // South
  ];

  clusters.forEach(cluster => {
    for (let i = 0; i < cluster.count; i++) {
      locations.push({
        id: locations.length,
        position: [
          cluster.lat[0] + Math.random() * (cluster.lat[1] - cluster.lat[0]),
          cluster.lng[0] + Math.random() * (cluster.lng[1] - cluster.lng[0])
        ],
        name: `Teneeco Facility #${locations.length + 1}`
      });
    }
  });
  return locations;
};

const usLocations = generateUSLocations();

const Locations = () => {
  return (
    <div className="locations-page">
      {/* Header Section */}
      <section className="locations-header-banner">
        <div className="container">
          <h1 className="locations-title">LOCATIONS</h1>
        </div>
      </section>

      {/* Breadcrumbs Section */}
      <section className="breadcrumb-section">
        <div className="container">
          <div className="breadcrumbs">
            <Link to="/contact" className="breadcrumb-link">Contact Teneeco</Link>
            <span className="breadcrumb-separator">&gt;</span>
            <span className="breadcrumb-current">Teneeco's Global Presence</span>
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="map-display-section">
        <div className="container">
          <div className="map-wrapper leaflet-map-wrapper">
            <MapContainer 
              center={[38, -97]} 
              zoom={4} 
              scrollWheelZoom={false}
              style={{ height: '600px', width: '100%' }}
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              {usLocations.map(loc => (
                <Marker 
                  key={loc.id} 
                  position={loc.position}
                  icon={customTIcon}
                >
                  <Popup>
                    <strong>{loc.name}</strong><br />
                    Teneeco Global Operations
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </section>

      {/* Footer Info Section */}
      <section className="presence-info-section">
        <div className="container">
          <div className="presence-grid">
            <div className="presence-col">
              <h3>NORTH AMERICA</h3>
              <p>Over 60 manufacturing and engineering facilities supporting the automotive industry across the United States.</p>
            </div>
            <div className="presence-col">
              <h3>GLOBAL INNOVATION</h3>
              <p>Our US-based R&D centers lead the way in clean air and ride performance technologies.</p>
            </div>
            <div className="presence-col">
              <h3>OPERATIONAL EXCELLENCE</h3>
              <p>Leveraging high-tech manufacturing to deliver superior quality components to global OEMs.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Locations;
