import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Map.css';
import { Layer } from 'leaflet';
import { tehsilSeverity, getColor, getTextColor, tehsilDetails, getUrgencyColor, getUrgencyText, TehsilDetails } from './mockData';

const Header = () => (
  <header className="app-header">
    <h2>Punjab Flood Relief</h2>
  </header>
);

const Footer = () => (
  <footer className="app-footer">
    <p>&copy; 2024 Punjab Flood Relief</p>
  </footer>
);

const Legend = () => (
  <div className="legend">
    <h4>Flood Severity</h4>
    <div className="legend-item">
      <span className="legend-color" style={{backgroundColor: '#dc2626'}}></span>
      <span>High</span>
    </div>
    <div className="legend-item">
      <span className="legend-color" style={{backgroundColor: '#f59e0b'}}></span>
      <span>Medium</span>
    </div>
    <div className="legend-item">
      <span className="legend-color" style={{backgroundColor: '#10b981'}}></span>
      <span>Low</span>
    </div>
    <div className="legend-item">
      <span className="legend-color" style={{backgroundColor: '#6b7280'}}></span>
      <span>None</span>
    </div>
  </div>
);

const InfoPanel: React.FC<{
  selectedTehsil: any;
  onClose: () => void;
  position: { x: number; y: number };
}> = ({ selectedTehsil, onClose, position }) => {
  if (!selectedTehsil) return null;

  const { tehsilName, severity, details } = selectedTehsil;

  return (
    <div 
      className="info-panel"
      style={{
        position: 'absolute',
        left: `${position.x}px`,
        top: `${position.y}px`,
        zIndex: 1000
      }}
    >
      <div className="info-panel-header">
        <h3>{tehsilName}</h3>
        <button className="close-button" onClick={onClose}>×</button>
      </div>
      
      <div className="info-panel-content">
        <div className="info-section">
          <div className="info-label">District</div>
          <div className="info-value">{details.district}</div>
        </div>
        
        <div className="info-section">
          <div className="info-label">Incidents</div>
          <div className="incident-count" style={{ color: getColor(severity) }}>
            {details.incidents}
          </div>
        </div>
        
        <div className="info-section">
          <div className="info-label">NGOs ({details.ngos.length})</div>
          <div className="ngo-list">
            {details.ngos.slice(0, 2).map((ngo: string, index: number) => (
              <div key={index} className="ngo-item">{ngo}</div>
            ))}
            {details.ngos.length > 2 && (
              <div className="more-items">+{details.ngos.length - 2} more</div>
            )}
          </div>
        </div>
        
        <div className="info-section">
          <div className="info-label">Needs ({details.needs.length})</div>
          <div className="needs-list">
            {details.needs.slice(0, 2).map((need: any, index: number) => (
              <div key={index} className="need-item">
                <div className="need-content">
                  <span className="need-icon">{need.icon}</span>
                  <span className="need-type">{need.type}</span>
                </div>
                <span 
                  className="urgency-badge" 
                  style={{ 
                    backgroundColor: getUrgencyColor(need.urgency) + '20',
                    color: getUrgencyColor(need.urgency)
                  }}
                >
                  {need.urgency}
                </span>
              </div>
            ))}
            {details.needs.length > 2 && (
              <div className="more-items">+{details.needs.length - 2} more</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const MapController: React.FC<{
  showTehsils: boolean;
  selectedDistrict: string | null;
  districtData: any;
  tehsilData: any;
  onBackToPunjab: () => void;
}> = ({ showTehsils, selectedDistrict, districtData, tehsilData, onBackToPunjab }) => {
  const map = useMap();

  // Handle back to Punjab view
  useEffect(() => {
    if (!showTehsils && districtData) {
      // Reset map view to Punjab with original center and zoom
      map.setView([31.1471, 75.3412], 8);
    }
  }, [map, showTehsils, districtData]);

  // Set map bounds to Punjab when data loads (but don't fit bounds)
  useEffect(() => {
    if (districtData) {
      const bounds = L.geoJSON(districtData).getBounds();
      map.setMaxBounds(bounds);
      // Remove the fitBounds call that was overriding the zoom
    }
  }, [map, districtData]);

  return null;
};

const App: React.FC = () => {
  const [districtGeoJsonData, setDistrictGeoJsonData] = useState<any>(null);
  const [tehsilGeoJsonData, setTehsilGeoJsonData] = useState<any>(null);
  const [showTehsils, setShowTehsils] = useState(false);
  const [selectedDistrict, setSelectedDistrict] = useState<string | null>(null);
  const [selectedTehsil, setSelectedTehsil] = useState<any>(null);
  const [selectedTehsilName, setSelectedTehsilName] = useState<string | null>(null);
  const [panelPosition, setPanelPosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    // Load district data
    fetch('/punjab-all-districts.geojson')
      .then(response => response.json())
      .then(data => {
        console.log('District data loaded:', data);
        setDistrictGeoJsonData(data);
      })
      .catch(error => console.error('Error loading district data:', error));

    // Load tehsil data
    fetch('/punjab_tehsils.geojson')
      .then(response => response.json())
      .then(data => {
        console.log('Tehsil data loaded:', data);
        setTehsilGeoJsonData(data);
      })
      .catch(error => console.error('Error loading tehsil data:', error));
  }, []);

  const handleDistrictClick = (feature: any, layer: any) => {
    console.log('District clicked:', feature.properties);
    const bounds = L.geoJSON(feature).getBounds();
    setSelectedDistrict(feature.properties.district);
    setShowTehsils(true);
    setSelectedTehsil(null); // Clear any selected tehsil
    setSelectedTehsilName(null);
    layer._map.fitBounds(bounds, { padding: [20, 20] });
  };

  const handleTehsilClick = (feature: any, e: L.LeafletMouseEvent) => {
    console.log('Tehsil clicked:', feature.properties);
    const tehsilName = feature.properties.tehsilName;
    const severity = tehsilSeverity[tehsilName] || 'none';
    const details: TehsilDetails = tehsilDetails[tehsilName] || {
      district: 'Unknown',
      incidents: 0,
      ngos: ['No NGOs reported'],
      needs: [{ type: 'No needs reported', urgency: 'low', icon: '❓' }]
    };

    // Get click position relative to the map container
    const mapContainer = e.target._map.getContainer();
    const rect = mapContainer.getBoundingClientRect();
    const x = e.containerPoint.x;
    const y = e.containerPoint.y;

    setSelectedTehsil({
      tehsilName,
      severity,
      details
    });
    setSelectedTehsilName(tehsilName);
    setPanelPosition({ x, y });
  };

  const handleBackToPunjab = () => {
    setShowTehsils(false);
    setSelectedDistrict(null);
    setSelectedTehsil(null);
    setSelectedTehsilName(null);
  };

  const handleCloseInfoPanel = () => {
    setSelectedTehsil(null);
    setSelectedTehsilName(null);
  };

  const styleTehsilGeoJSON = (feature: any) => {
    const tehsilName = feature.properties.tehsilName;
    const severity = tehsilSeverity[tehsilName] || 'none';
    const isSelected = selectedTehsilName === tehsilName;
    
    return {
      weight: isSelected ? 3 : 0, // Back to transparent boundaries, red for selected
      color: isSelected ? '#ff0000' : 'transparent', // Back to transparent, red for selected
      fillColor: getColor(severity),
      fillOpacity: isSelected ? 0.6 : 0.3,
      interactive: true
    };
  };

  const styleDistrictGeoJSON = (feature: any) => {
    return {
      weight: 1,
      color: '#1f2937',
      fillColor: 'transparent',
      fillOpacity: 0,
      interactive: true
    };
  };

  const onEachTehsil = (feature: any, layer: any) => {
    // Make sure tehsils are clickable
    layer.on('click', function(e: L.LeafletMouseEvent) {
      console.log('Tehsil clicked:', feature.properties.tehsilName);
      e.originalEvent.stopPropagation(); // Prevent event bubbling to district
      handleTehsilClick(feature, e);
    });

    // Add hover effects for tehsils
    layer.on('mouseover', function(e: L.LeafletMouseEvent) {
      const layer = e.target as L.Path;
      const tehsilName = feature.properties.tehsilName;
      const isSelected = selectedTehsilName === tehsilName;
      
      if (!isSelected) {
        layer.setStyle({
          weight: 2,
          color: '#007bff',
          fillOpacity: 0.6
        });
      }
      
      // Show tooltip with tehsil name
      layer.bindTooltip(tehsilName, {
        permanent: false,
        direction: 'top',
        offset: [0, -10],
        className: 'tehsil-tooltip'
      }).openTooltip();
    });

    layer.on('mouseout', function(e: L.LeafletMouseEvent) {
      const layer = e.target as L.Path;
      const tehsilName = feature.properties.tehsilName;
      const severity = tehsilSeverity[tehsilName] || 'none';
      const isSelected = selectedTehsilName === tehsilName;
      
      if (!isSelected) {
        layer.setStyle({
          weight: 0,
          color: 'transparent',
          fillOpacity: 0.3,
          fillColor: getColor(severity)
        });
      }
      
      // Close tooltip
      layer.closeTooltip();
    });
  };

  const onEachDistrict = (feature: any, layer: any) => {
    layer.on('click', function(e: L.LeafletMouseEvent) {
      handleDistrictClick(feature, layer);
    });

    // Add hover effects for districts
    layer.on('mouseover', function(e: L.LeafletMouseEvent) {
      const layer = e.target as L.Path;
      layer.setStyle({
        weight: 3,
        color: '#dc2626',
        fillOpacity: 0.1
      });
    });

    layer.on('mouseout', function(e: L.LeafletMouseEvent) {
      const layer = e.target as L.Path;
      layer.setStyle({
        weight: 1,
        color: '#1f2937',
        fillOpacity: 0
      });
    });
  };

  return (
    <div className="app-wrapper">
      <Header />
      <div className="app-container">
        <h1>Punjab Flood Relief Map</h1>
        <p className="description">
          Interactive map showing flood-affected areas in Punjab. Click on districts to zoom in and see tehsil details.
        </p>
        
        {showTehsils && (
          <div className="back-button">
            <button onClick={handleBackToPunjab}>
              ← Back to Punjab View
            </button>
          </div>
        )}
        
        <div className="map-container">
          <MapContainer
            center={[31.1471, 75.3412]}
            zoom={8}
            style={{ height: '600px', width: '100%' }}
            maxBounds={[[28.0, 73.0], [33.0, 78.0]]} // Punjab bounds
            maxBoundsViscosity={1.0} // Prevent panning outside bounds
            zoomControl={false} // Disable zoom controls
            scrollWheelZoom={false} // Disable scroll wheel zoom
            doubleClickZoom={false} // Disable double-click zoom
            touchZoom={false} // Disable touch zoom on mobile
            boxZoom={false} // Disable box zoom
            keyboard={false} // Disable keyboard zoom
          >
            <TileLayer
              url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
              subdomains="abcd"
              maxZoom={20}
            />
            
            <MapController 
              showTehsils={showTehsils}
              selectedDistrict={selectedDistrict}
              districtData={districtGeoJsonData}
              tehsilData={tehsilGeoJsonData}
              onBackToPunjab={handleBackToPunjab}
            />
            
            {/* Render districts first (bottom layer) */}
            {districtGeoJsonData && (
              <GeoJSON
                data={districtGeoJsonData}
                style={styleDistrictGeoJSON}
                onEachFeature={onEachDistrict}
              />
            )}
            
            {/* Render tehsils second (top layer) */}
            {tehsilGeoJsonData && (
              <GeoJSON
                data={tehsilGeoJsonData}
                style={styleTehsilGeoJSON}
                onEachFeature={onEachTehsil}
              />
            )}
          </MapContainer>
        </div>
        
        <InfoPanel 
          selectedTehsil={selectedTehsil} 
          onClose={handleCloseInfoPanel}
          position={panelPosition}
        />
        
        <Legend />
      </div>
      <Footer />
    </div>
  );
};

export default App;
