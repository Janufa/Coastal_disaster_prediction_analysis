import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { BarChart2, Thermometer, Droplets } from 'lucide-react';

const seaLevelData = [
  { year: '1995', level: 10 },
  { year: '2000', level: 25 },
  { year: '2005', level: 40 },
  { year: '2010', level: 55 },
  { year: '2015', level: 75 },
  { year: '2020', level: 90 },
  { year: '2025', level: 110 }
];

const temperatureData = [
  { year: '1995', anomaly: 0.45 },
  { year: '2000', anomaly: 0.52 },
  { year: '2005', anomaly: 0.65 },
  { year: '2010', anomaly: 0.72 },
  { year: '2015', anomaly: 0.90 },
  { year: '2020', anomaly: 1.02 },
  { year: '2025', anomaly: 1.25 }
];

const disasterFrequency = [
  { region: 'North America', cyclones: 12, floods: 25 },
  { region: 'Asia', cyclones: 28, floods: 45 },
  { region: 'Europe', cyclones: 4, floods: 18 },
  { region: 'South America', cyclones: 6, floods: 22 },
  { region: 'Africa', cyclones: 8, floods: 15 },
];

const Analytics = () => {
  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '2rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Historical Analytics</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Deep-dive into verified global climatic trends over the past few decades.</p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
        
        {/* Sea Level Chart */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Droplets color="var(--primary)" />
            Global Mean Sea Level Rise (mm)
          </h2>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <AreaChart data={seaLevelData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorLevel" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00f0ff" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#00f0ff" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: 'rgba(0, 240, 255, 0.2)', borderRadius: '8px', color: '#fff' }} 
                  itemStyle={{ color: '#00f0ff' }}
                />
                <Area type="monotone" dataKey="level" stroke="#00f0ff" fillOpacity={1} fill="url(#colorLevel)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Temperature Chart */}
        <div className="glass-card delay-100" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Thermometer color="#ff3366" />
            Global Temperature Anomaly (°C)
          </h2>
          <div style={{ width: '100%', height: '300px' }}>
            <ResponsiveContainer>
              <AreaChart data={temperatureData} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorTemp" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff3366" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#ff3366" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="year" stroke="rgba(255,255,255,0.5)" />
                <YAxis stroke="rgba(255,255,255,0.5)" />
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                <Tooltip 
                  contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: 'rgba(255, 51, 102, 0.2)', borderRadius: '8px', color: '#fff' }} 
                  itemStyle={{ color: '#ff3366' }}
                />
                <Area type="monotone" dataKey="anomaly" stroke="#ff3366" fillOpacity={1} fill="url(#colorTemp)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Disasters Chart */}
      <div className="glass-panel delay-200" style={{ marginTop: '2rem', padding: '2rem' }}>
        <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BarChart2 color="var(--warning)" />
          Regional Coastal Disaster Frequency (2010 - 2025)
        </h2>
        <div style={{ width: '100%', height: '400px' }}>
          <ResponsiveContainer>
            <BarChart data={disasterFrequency} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
              <XAxis dataKey="region" stroke="rgba(255,255,255,0.5)" />
              <YAxis stroke="rgba(255,255,255,0.5)" />
              <Tooltip 
                contentStyle={{ backgroundColor: 'rgba(10, 10, 15, 0.9)', borderColor: 'rgba(255, 170, 0, 0.2)', borderRadius: '8px', color: '#fff' }} 
                cursor={{fill: 'rgba(255,255,255,0.05)'}}
              />
              <Bar dataKey="cyclones" stackId="a" fill="#ff3366" name="Cyclones/Hurricanes" radius={[0, 0, 4, 4]} />
              <Bar dataKey="floods" stackId="a" fill="#00f0ff" name="Severe Floods" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
