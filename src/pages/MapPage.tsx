import { MapContainer, TileLayer, Marker, Popup, Circle, Polyline } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { Locate, ShieldAlert, Navigation } from 'lucide-react';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MapPage = () => {
  const navigate = useNavigate();
  const [isEvacuationActive, setIsEvacuationActive] = useState(false);
  // Default center at a coastal area
  const position: [number, number] = [13.0827, 80.2707]; // Chennai coast example
  const shelterPosition: [number, number] = [13.0450, 80.2000]; // Inland shelter

  const evacuationRoute: [number, number][] = [
    position,
    [13.0727, 80.2507],
    [13.0600, 80.2200],
    shelterPosition
  ];

  return (
    <div className="animate-fade-in" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <header style={{ marginBottom: '1.5rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Live Coastal Tracking</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Monitor real-time vulnerabilities and active climate disaster zones.</p>
      </header>
      
      <div className="glass-panel" style={{ flex: 1, padding: '1rem', display: 'flex', position: 'relative', overflow: 'hidden' }}>
        
        {/* Analytics Overlay */}
        <div style={{ position: 'absolute', top: '2rem', right: '2rem', zIndex: 1000, width: '300px' }}>
          <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(10, 10, 12, 0.8)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', marginBottom: '1rem' }}>
              <Locate size={18} /> Zone Analytics
            </h3>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Current Risk:</span>
              <span style={{ color: 'var(--warning)', fontWeight: 600 }}>Moderate</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
              <span style={{ color: 'var(--text-secondary)' }}>Sea Temp Δ:</span>
              <span style={{ color: 'var(--danger)', fontWeight: 600 }}>+1.2°C</span>
            </div>
            
            <button onClick={() => navigate('/settings')} className="btn-primary" style={{ width: '100%', marginTop: '1rem', padding: '10px' }}>
              Configure Alerts for Zone
            </button>
          </div>
        </div>

        {/* Evacuation Command Overlay */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', zIndex: 1000 }}>
          <button 
            onClick={() => setIsEvacuationActive(!isEvacuationActive)}
            className={isEvacuationActive ? "btn-secondary" : "btn-primary"} 
            style={{ 
              padding: '15px 30px', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '10px',
              background: isEvacuationActive ? 'rgba(255,255,255,0.1)' : 'var(--primary)',
              color: isEvacuationActive ? 'var(--text-primary)' : '#000',
              boxShadow: isEvacuationActive ? 'none' : '0 10px 30px rgba(0, 240, 255, 0.3)'
            }}>
            <Navigation size={24} />
            {isEvacuationActive ? 'Cancel Evacuation Route' : 'Calculate Safe Evacuation Route'}
          </button>
        </div>

        <MapContainer center={position} zoom={11} style={{ height: '100%', width: '100%', borderRadius: 'var(--radius-sm)' }}>
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png"
          />
          <Marker position={position}>
            <Popup>
               <div style={{ color: '#000', fontFamily: 'var(--font-body)' }}>
                 <strong>Coastal Station Alpha</strong>
                 <br /> Sensors active.
               </div>
            </Popup>
          </Marker>

          {/* Visualization of risk area */}
          <Circle 
            center={position} 
            pathOptions={{ fillColor: 'red', color: 'var(--danger)', opacity: 0.5, fillOpacity: 0.2 }} 
            radius={8000} 
          >
            <Popup><div style={{ color: '#000' }}><ShieldAlert color="red" size={16}/> High-Risk Flood Zone</div></Popup>
          </Circle>

          {isEvacuationActive && (
            <>
              <Marker position={shelterPosition}>
                <Popup><div style={{ color: '#000' }}><strong>Verified Disaster Shelter</strong><br/>Capacity: 450/500</div></Popup>
              </Marker>
              <Polyline 
                positions={evacuationRoute} 
                pathOptions={{ color: '#00f0ff', weight: 4, dashArray: '10, 10' }} 
              />
            </>
          )}
        </MapContainer>
      </div>
    </div>
  );
};

export default MapPage;
