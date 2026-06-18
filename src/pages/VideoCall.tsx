import { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { PhoneOff, Loader2, Video, VideoOff, Mic, MicOff } from 'lucide-react';

const VideoCall = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  const contactName = searchParams.get('name') || 'Emergency Contact';
  const role = searchParams.get('role') || 'caller';
  
  const [callState, setCallState] = useState<'ringing' | 'connected' | 'declined'>('ringing');
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  useEffect(() => {
    if (role === 'caller') {
      // Send the request!
      localStorage.setItem('app_active_call', JSON.stringify({ callerName: 'You', timestamp: Date.now() }));
      localStorage.setItem('app_call_status', 'ringing');

      const handleStorage = (e: StorageEvent) => {
        if (e.key === 'app_call_status') {
          if (e.newValue === 'accepted') setCallState('connected');
          if (e.newValue === 'declined') setCallState('declined');
        }
      };
      window.addEventListener('storage', handleStorage);
      
      return () => {
        window.removeEventListener('storage', handleStorage);
      };
    } else {
      // Receiver path
      setCallState('connected');
    }
  }, [role]);

  // Handle video stream matching exactly what we had before that worked nicely
  useEffect(() => {
    if (callState === 'connected' && isVideoOn) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(s => {
          setStream(s);
          if (videoRef.current) videoRef.current.srcObject = s;
        })
        .catch(console.error);
    } else {
      if (stream) {
        stream.getTracks().forEach(track => track.stop());
        setStream(null);
      }
    }
  }, [callState, isVideoOn, stream]);

  const endCall = () => {
    localStorage.setItem('app_call_status', 'ended');
    localStorage.removeItem('app_active_call');
    navigate('/emergency');
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '80vh' }}>
      
      {callState === 'ringing' && (
        <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', background: 'rgba(0, 240, 255, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', border: '3px solid var(--primary)', position: 'relative' }}>
             <span style={{ fontSize: '3.5rem', color: 'var(--text-primary)', fontWeight: 'bold' }}>
               {contactName.charAt(0) || 'E'}
             </span>
             <div style={{ position: 'absolute', bottom: '-10px', right: '-10px', background: '#00f0ff', borderRadius: '50%', padding: '5px' }}>
                <Loader2 size={20} color="#1a1a2e" style={{ animation: 'spin 2s linear infinite' }} />
             </div>
          </div>
          <h2 style={{ fontSize: '2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>Sending Call Request to {contactName}...</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '1rem', fontSize: '1.2rem', letterSpacing: '1px' }}>Waiting for them to accept...</p>
          <p style={{ color: 'var(--warning)', marginTop: '2rem', fontStyle: 'italic', fontSize: '0.9rem' }}>Open the app in another browser tab to simulate receiving and accepting this call request!</p>
          <button onClick={endCall} className="btn-secondary" style={{ marginTop: '2.5rem', display: 'flex', alignItems: 'center', gap: '8px', background: 'transparent', color: '#ff3366', border: '2px solid #ff3366', padding: '10px 20px', borderRadius: '30px' }}>
            <PhoneOff size={18} /> Cancel Request
          </button>
        </div>
      )}

      {callState === 'declined' && (
        <div className="glass-card" style={{ width: '100%', maxWidth: '500px', padding: '3rem', textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem', color: 'var(--danger)' }}>Call Declined</h2>
          <p style={{ color: 'var(--text-secondary)', margin: '1rem 0 2rem 0' }}>{contactName} declined your call request.</p>
          <button onClick={() => navigate('/emergency')} className="btn-primary">Return to Hub</button>
        </div>
      )}

      {callState === 'connected' && (
        <div className="glass-panel" style={{ width: '100%', maxWidth: '800px', height: '600px', borderRadius: 'var(--radius-lg)', overflow: 'hidden', border: '2px solid var(--primary)', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: '#111' }}>
          
          {isVideoOn ? (
            <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '150px', height: '150px', borderRadius: '50%', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid var(--primary)' }}>
               <span style={{ fontSize: '4rem', color: 'var(--text-secondary)' }}>{contactName.charAt(0) || 'E'}</span>
            </div>
          )}

          <div style={{ position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '1.5rem', zIndex: 10 }}>
            <button onClick={() => setIsMuted(!isMuted)} style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', background: isMuted ? '#ff3366' : 'rgba(255,255,255,0.2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
              {isMuted ? <MicOff size={24} /> : <Mic size={24} />}
            </button>
            <button onClick={() => setIsVideoOn(!isVideoOn)} style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', background: !isVideoOn ? '#ffaa00' : 'rgba(255,255,255,0.2)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', backdropFilter: 'blur(10px)' }}>
              {isVideoOn ? <Video size={24} /> : <VideoOff size={24} />}
            </button>
            <button onClick={endCall} style={{ width: '60px', height: '60px', borderRadius: '50%', border: 'none', background: '#ff3366', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: '0 4px 15px rgba(255,51,102,0.4)' }}>
              <PhoneOff size={24} />
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default VideoCall;
