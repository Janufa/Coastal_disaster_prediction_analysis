import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Phone, ShieldAlert, HeartPulse, Building2, Megaphone, Anchor, Video } from 'lucide-react';

const Emergency = () => {
  const [closedCircle, setClosedCircle] = useState<{name: string, phone: string, email: string}[]>([]);

  useEffect(() => {
    const savedCircle = localStorage.getItem('app_closed_circle');
    if (savedCircle) {
      setClosedCircle(JSON.parse(savedCircle));
    } else {
      const savedContact = localStorage.getItem('app_contact');
      if (savedContact) {
        const parsed = JSON.parse(savedContact);
        if (parsed.phone) {
          setClosedCircle([{ name: 'Emergency Contact', phone: parsed.phone, email: parsed.email }]);
        }
      }
    }
  }, []);
  const contacts = [
    {
      role: 'National Disaster Helpline',
      number: '112',
      desc: 'All-in-one emergency contact for immediate rescue operations.',
      icon: <ShieldAlert size={24} color="#ff3366" />
    },
    {
      role: 'Coast Guard Emergency',
      number: '1093',
      desc: 'For maritime and immediate coastal zone evacuations.',
      icon: <Anchor size={24} color="#00f0ff" />
    },
    {
      role: 'Medical Ambulance',
      number: '108',
      desc: 'Dispatch emergency medical technicians immediately.',
      icon: <HeartPulse size={24} color="#ff3366" />
    },
    {
      role: 'State Flood Control Room',
      number: '1070',
      desc: 'Centralized flood relief and specific shelter allocations.',
      icon: <Building2 size={24} color="#00f0ff" />
    }
  ];

  let allContacts: any[] = [...contacts];
  closedCircle.forEach(contact => {
    allContacts.unshift({
      role: 'Closed Circle Contact',
      name: contact.name,
      number: contact.phone,
      desc: 'Your saved closed circle contact. Supports low-bandwidth video calling.',
      icon: <Video size={24} color="#00f0ff" />,
      isVideoEnabled: true as any
    });
  });

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '1rem', display: 'inline-flex', alignItems: 'center', gap: '15px' }}>
          <Megaphone size={36} color="var(--warning)" />
          Emergency Command Center
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          When coastal disasters strike, every second counts. Keep these verified numbers accessible, and pre-plan your evacuation routes.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {allContacts.map((c: any, i) => (
          <div key={i} className={`glass-card delay-${i * 100}`} style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', transition: 'transform 0.3s' }}
            onMouseOver={(e) => e.currentTarget.style.transform = 'translateY(-10px)'}
            onMouseOut={(e) => e.currentTarget.style.transform = 'translateY(0)'}
          >
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '50%', marginBottom: '1.5rem' }}>
              {c.icon}
            </div>
            <h2 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: 'var(--text-primary)' }}>{c.name || c.role}</h2>
            <h3 style={{ fontSize: '2.5rem', fontFamily: 'var(--font-display)', color: 'var(--text-primary)', margin: '0.5rem 0', letterSpacing: '2px' }}>{c.number}</h3>
            {c.name && c.role === 'Closed Circle Contact' && <p style={{ color: 'var(--primary)', fontWeight: 'bold', marginBottom: '0.5rem' }}>{c.role}</p>}
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: '1.5', margin: '1rem 0 2rem 0' }}>{c.desc}</p>
            
            {c.isVideoEnabled ? (
              <Link to={`/video-call?name=${encodeURIComponent(c.name || 'Emergency Contact')}&phone=${encodeURIComponent(c.number || '')}`} style={{ width: '100%', textDecoration: 'none', display: 'block', marginTop: 'auto' }}>
                <button className="btn-secondary" style={{ width: '100%', paddingTop: '10px', paddingBottom: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                  <Video size={16} /> Low-Bandwidth Video Call
                </button>
              </Link>
            ) : (
              <a href={`tel:${c.number}`} style={{ textDecoration: 'none', display: 'block', marginTop: 'auto', width: '100%' }}>
                <button className="btn-secondary" style={{ width: '100%', paddingTop: '10px', paddingBottom: '10px' }}>
                  <Phone size={16} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
                  Call Now
                </button>
              </a>
            )}
          </div>
        ))}
      </div>

      <div className="glass-panel delay-400" style={{ marginTop: '3rem', padding: '3rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '1rem', color: 'var(--warning)' }}>Evacuation Protocol</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginTop: '2rem', textAlign: 'left' }}>
          <div style={{ background: 'rgba(255,170,0,0.05)', borderLeft: '4px solid var(--warning)', padding: '1.5rem', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>1. Stay Informed</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Enable App push notifications and SMS alerts. Only trust official sources.</p>
          </div>
          <div style={{ background: 'rgba(255,170,0,0.05)', borderLeft: '4px solid var(--warning)', padding: '1.5rem', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>2. Prepare Go-Bag</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Pack 3 days of water, non-perishable food, passports, cash, and medical supplies.</p>
          </div>
          <div style={{ background: 'rgba(255,170,0,0.05)', borderLeft: '4px solid var(--warning)', padding: '1.5rem', borderRadius: 'var(--radius-sm)' }}>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '0.5rem' }}>3. Secure Home</h4>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Turn off main gas/electricity. Move valuables to the highest possible floor.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Emergency;
