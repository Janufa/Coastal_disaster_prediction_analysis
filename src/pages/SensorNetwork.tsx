import { useState } from 'react';
import { Radio, MapPin, Activity, Wifi, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

const SensorNetwork = () => {
  const [refreshing, setRefreshing] = useState(false);
  const [sensors, setSensors] = useState([
    { id: 'SN-01A', location: 'Coastal Buoy Alpha', type: 'Pressure', status: 'Active', value: '1012 hPa', lastPing: '2 mins ago' },
    { id: 'SN-02B', location: 'Deep Ocean Sensor', type: 'Tsunami', status: 'Active', value: 'Normal Anomaly', lastPing: '5 mins ago' },
    { id: 'SN-03C', location: 'River Delta Station', type: 'Water Level', status: 'Warning', value: '+0.8m', lastPing: '1 min ago' },
    { id: 'SN-04D', location: 'City Harbor', type: 'Wind', status: 'Active', value: '25 km/h', lastPing: 'Just now' },
    { id: 'SN-05E', location: 'Offshore Platform', type: 'Temperature', status: 'Offline', value: '--', lastPing: '4 hours ago' },
    { id: 'SN-06F', location: 'Estuary Sensor', type: 'Salinity', status: 'Active', value: '35 ppt', lastPing: '10 mins ago' },
  ]);

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
      // Shuffle last ping times to simulate a refresh
      setSensors([...sensors].map(s => ({ ...s, lastPing: s.status === 'Offline' ? s.lastPing : 'Just now' })));
    }, 1500);
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '3rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
            <Radio size={40} color="var(--primary)" />
            Global Sensor Network
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '700px' }}>
            Monitor live telemetry from our distributed network of deep-ocean buoys, coastal water level stations, and atmospheric sensors.
          </p>
        </div>
        <button className="btn-secondary" onClick={handleRefresh} disabled={refreshing} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <RefreshCw size={18} className={refreshing ? "spin-animation" : ""} />
          {refreshing ? 'Syncing Nodes...' : 'Sync Data'}
        </button>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
           <div style={{ padding: '1rem', background: 'rgba(0, 255, 170, 0.1)', borderRadius: '50%' }}><Activity color="var(--success)" size={24} /></div>
           <div>
             <h3 style={{ fontSize: '1.8rem', margin: 0, color: 'var(--text-primary)' }}>142</h3>
             <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Active Sensors</p>
           </div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
           <div style={{ padding: '1rem', background: 'rgba(255, 170, 0, 0.1)', borderRadius: '50%' }}><Wifi color="var(--warning)" size={24} /></div>
           <div>
             <h3 style={{ fontSize: '1.8rem', margin: 0, color: 'var(--text-primary)' }}>98.5%</h3>
             <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Uptime (30d)</p>
           </div>
        </div>
        <div className="glass-card" style={{ padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
           <div style={{ padding: '1rem', background: 'rgba(0, 240, 255, 0.1)', borderRadius: '50%' }}><MapPin color="var(--primary)" size={24} /></div>
           <div>
             <h3 style={{ fontSize: '1.8rem', margin: 0, color: 'var(--text-primary)' }}>24</h3>
             <p style={{ margin: 0, color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Regions Monitored</p>
           </div>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>Sensor Telemetry Log</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                <th style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Node ID</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Location</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Telemetry Type</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Current Reading</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Status</th>
                <th style={{ padding: '1rem', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>Last Ping</th>
              </tr>
            </thead>
            <tbody>
              {sensors.map((sensor) => (
                <tr key={sensor.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)', animation: refreshing ? 'pulse 1.5s infinite' : 'none' }}>
                  <td style={{ padding: '1rem', fontFamily: 'monospace', color: 'var(--primary)' }}>{sensor.id}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{sensor.location}</td>
                  <td style={{ padding: '1rem', color: 'var(--text-secondary)' }}>{sensor.type}</td>
                  <td style={{ padding: '1rem', fontWeight: 500 }}>{sensor.value}</td>
                  <td style={{ padding: '1rem' }}>
                    {sensor.status === 'Active' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--success)', background: 'rgba(0, 255, 170, 0.1)', padding: '4px 10px', borderRadius: '100px', fontSize: '0.85rem' }}><CheckCircle2 size={14} /> Active</span>}
                    {sensor.status === 'Warning' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--warning)', background: 'rgba(255, 170, 0, 0.1)', padding: '4px 10px', borderRadius: '100px', fontSize: '0.85rem' }}><AlertTriangle size={14} /> Warning</span>}
                    {sensor.status === 'Offline' && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', color: 'var(--text-tertiary)', background: 'rgba(255, 255, 255, 0.05)', padding: '4px 10px', borderRadius: '100px', fontSize: '0.85rem' }}>Offline</span>}
                  </td>
                  <td style={{ padding: '1rem', color: 'var(--text-tertiary)', fontSize: '0.9rem' }}>{sensor.lastPing}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <style>
        {`
          @keyframes pulse {
            0% { opacity: 1; }
            50% { opacity: 0.5; }
            100% { opacity: 1; }
          }
          .spin-animation {
            animation: spin 1s linear infinite;
          }
          @keyframes spin {
            100% { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default SensorNetwork;
