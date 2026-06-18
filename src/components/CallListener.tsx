import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Phone, PhoneOff } from 'lucide-react';

const CallListener = () => {
  const [incomingCall, setIncomingCall] = useState<any>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      // Listen for a new incoming call request from another tab
      if (e.key === 'app_active_call' && e.newValue) {
        const callData = JSON.parse(e.newValue);
        setIncomingCall(callData);
      }
      // Hide if caller ends the request
      if (e.key === 'app_call_status' && e.newValue === 'ended') {
        setIncomingCall(null);
      }
    };
    
    // Check if there's already an active ringing call when component mounts
    const active = localStorage.getItem('app_active_call');
    const status = localStorage.getItem('app_call_status');
    if (active && status === 'ringing') {
       setIncomingCall(JSON.parse(active));
    }

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const acceptCall = () => {
    localStorage.setItem('app_call_status', 'accepted');
    const callerName = incomingCall?.callerName || 'Unknown';
    setIncomingCall(null);
    navigate(`/video-call?name=${encodeURIComponent(callerName)}&role=receiver`);
  };

  const declineCall = () => {
    localStorage.setItem('app_call_status', 'declined');
    localStorage.removeItem('app_active_call');
    setIncomingCall(null);
  };

  if (!incomingCall) return null;

  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(10, 10, 15, 0.85)', backdropFilter: 'blur(10px)', zIndex: 99999, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="glass-card incoming-ring" style={{ padding: '3rem 4rem', textAlign: 'center', borderRadius: 'var(--radius-lg)', border: '2px solid rgba(0, 240, 255, 0.4)' }}>
         <h2 style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '1rem', textTransform: 'uppercase', letterSpacing: '2px' }}>Incoming Video Call Request</h2>
         <h3 style={{ fontSize: '3rem', color: 'var(--text-primary)', marginBottom: '0.5rem' }}>{incomingCall.callerName}</h3>
         <p style={{ color: 'var(--primary)', marginBottom: '3rem' }}>AetherCast Secure Network</p>
         
         <div style={{ display: 'flex', gap: '3rem', justifyContent: 'center' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <button onClick={acceptCall} className="accept-btn" style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#00cc66', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(0,204,102,0.6)' }}>
                   <Phone size={32} color="white" />
                </button>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Accept</span>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <button onClick={declineCall} className="decline-btn" style={{ width: '70px', height: '70px', borderRadius: '50%', background: '#ff3366', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(255,51,102,0.6)' }}>
                   <PhoneOff size={32} color="white" />
                </button>
                <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Decline</span>
            </div>
         </div>
      </div>
      <style>{`
        .incoming-ring {
          animation: ringPulse 2s infinite;
        }
        @keyframes ringPulse {
          0% { box-shadow: 0 0 0 0 rgba(0, 240, 255, 0.5); }
          70% { box-shadow: 0 0 0 25px rgba(0, 240, 255, 0); }
          100% { box-shadow: 0 0 0 0 rgba(0, 240, 255, 0); }
        }
        .accept-btn:hover { background: #00e673 !important; transform: scale(1.1); transition: all 0.2s; }
        .decline-btn:hover { background: #ff4d79 !important; transform: scale(1.1); transition: all 0.2s; }
      `}</style>
    </div>
  );
};

export default CallListener;
