import { useState } from 'react';
import { Home, Map, BookOpen, AlertTriangle, Settings, CloudLightning, BarChart2, PhoneCall, Radio, User, Lock, LogOut, Users, Wifi, WifiOff } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Sidebar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const [isOffline, setIsOffline] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };
  return (
    <div className="sidebar glass-panel">
      <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
          padding: '10px',
          borderRadius: '12px',
          display: 'flex',
          boxShadow: 'var(--shadow-glow)'
        }}>
          <CloudLightning color="#fff" size={24} />
        </div>
        <h2 style={{ fontSize: '1.25rem' }}>Aether<span className="text-gradient">Cast</span></h2>
      </div>

      <nav style={{ padding: '1rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <NavLink 
          to="/" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <Home size={20} />
          <span style={{ fontWeight: 500 }}>Dashboard</span>
        </NavLink>

        <NavLink 
          to="/map" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <Map size={20} />
          <span style={{ fontWeight: 500 }}>Live Tracking Map</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>

        <NavLink 
          to="/education" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <BookOpen size={20} />
          <span style={{ fontWeight: 500 }}>Disaster Education</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>

        <NavLink 
          to="/analytics" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <BarChart2 size={20} />
          <span style={{ fontWeight: 500 }}>Historical Analytics</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>

        <NavLink 
          to="/emergency" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <PhoneCall size={20} />
          <span style={{ fontWeight: 500 }}>Emergency Hub</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>

        <NavLink 
          to="/community" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <Users size={20} />
          <span style={{ fontWeight: 500 }}>Community Board</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>

        <NavLink 
          to="/sensors" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <Radio size={20} />
          <span style={{ fontWeight: 500 }}>Global Sensor Network</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>

        <NavLink 
          to="/alerts" 
          style={({isActive}) => ({
            display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px',
            borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-danger)',
            background: isActive ? 'rgba(255, 255, 255, 0.05)' : 'transparent',
            borderLeft: isActive ? '3px solid var(--danger)' : '3px solid transparent',
            transition: 'all 0.3s ease'
          })}
        >
          <AlertTriangle size={20} />
          <span style={{ fontWeight: 500 }}>Active Alerts</span>
          {!isAuthenticated && <Lock size={14} style={{ marginLeft: 'auto', opacity: 0.5 }} />}
        </NavLink>
      </nav>

      <div style={{ marginTop: 'auto', padding: '2rem' }}>
        {/* Network Status Indicator */}
        <div 
          onClick={() => setIsOffline(!isOffline)}
          style={{ 
            marginBottom: '1rem', padding: '10px', borderRadius: 'var(--radius-sm)', 
            background: isOffline ? 'rgba(255, 170, 0, 0.1)' : 'rgba(0, 240, 255, 0.05)',
            border: isOffline ? '1px solid rgba(255, 170, 0, 0.3)' : '1px solid rgba(0, 240, 255, 0.2)',
            display: 'flex', alignItems: 'center', gap: '10px', cursor: 'pointer', transition: 'all 0.3s'
          }}
          title="Toggle Network Status (Mock)"
        >
          {isOffline ? (
            <WifiOff size={18} color="var(--warning)" />
          ) : (
            <Wifi size={18} color="#00f0ff" />
          )}
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Status</div>
            <div style={{ fontSize: '0.9rem', color: isOffline ? 'var(--warning)' : '#00f0ff', fontWeight: 'bold' }}>
              {isOffline ? 'Local Mesh Network' : 'Global Cellular'}
            </div>
          </div>
        </div>

        <NavLink 
          to="/settings"  
          style={({isActive}) => ({
            width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            padding: '12px 16px', borderRadius: 'var(--radius-sm)', textDecoration: 'none',
            color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)',
            background: isActive ? 'rgba(255, 255, 255, 0.1)' : 'rgba(255, 255, 255, 0.05)',
            transition: 'all 0.3s ease', border: '1px solid rgba(255,255,255,0.1)'
          })}
        >
          <Settings size={18} />
          Settings
        </NavLink>
        
        {isAuthenticated ? (
          <button 
            onClick={handleLogout}
            style={{
              marginTop: '1rem',
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              padding: '12px 16px', borderRadius: 'var(--radius-sm)', textDecoration: 'none',
              color: 'var(--text-secondary)',
              background: 'rgba(255, 255, 255, 0.05)',
              transition: 'all 0.3s ease', border: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer',
              fontSize: '1rem'
            }}
          >
            <LogOut size={18} />
            Sign Out
          </button>
        ) : (
          <NavLink 
            to="/signin" 
            style={({isActive}) => ({
              marginTop: '1rem',
              width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              padding: '12px 16px', borderRadius: 'var(--radius-sm)', textDecoration: 'none',
              color: isActive ? '#fff' : 'var(--primary)',
              background: isActive ? 'var(--primary)' : 'rgba(0, 240, 255, 0.05)',
              transition: 'all 0.3s ease', border: '1px solid rgba(0, 240, 255, 0.2)'
            })}
          >
            <User size={18} />
            Sign In / Register
          </NavLink>
        )}
      </div>
    </div>
  );
};

export default Sidebar;
