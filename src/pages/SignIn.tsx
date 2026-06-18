import React, { useState } from 'react';
import { Lock, ArrowRight, ShieldCheck, Mail, Phone } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SignIn = () => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    login({ email, phone });
    navigate('/');
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh', paddingBottom: '4rem' }}>
      <div className="glass-card" style={{ padding: '3rem', width: '100%', maxWidth: '450px', textAlign: 'center' }}>
        
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: '1.5rem' }}>
          <div style={{ 
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            padding: '1.2rem',
            borderRadius: '50%',
            boxShadow: 'var(--shadow-glow)'
          }}>
            <ShieldCheck color="#fff" size={36} />
          </div>
        </div>

        <h1 className="text-gradient" style={{ fontSize: '2.2rem', marginBottom: '0.5rem' }}>AetherCast Portal</h1>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2.5rem', fontSize: '0.95rem' }}>Sign in to manage your emergency zones and automated SMS alerts. The live tracking dashboard remains open to the public.</p>

        <form onSubmit={handleSignIn} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', textAlign: 'left' }}>
          <div>
            <label className="input-label" style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16} color="var(--primary)" />
              Account Email
            </label>
            <input 
              type="email" 
              required
              placeholder="admin@aethercast.live" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              className="input-field" 
            />
          </div>

          <div>
            <label className="input-label" style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Phone size={16} color="var(--primary)" />
              Phone Number (For SMS Alerts)
            </label>
            <input 
              type="tel" 
              required
              placeholder="+1234567890" 
              value={phone} 
              onChange={(e) => setPhone(e.target.value)} 
              className="input-field" 
            />
          </div>

          <div>
            <label className="input-label" style={{ marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Lock size={16} color="var(--primary)" />
              Secure Password
            </label>
            <input 
              type="password" 
              required
              placeholder="••••••••" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              className="input-field" 
            />
          </div>

          <button type="submit" className="btn-primary" style={{ width: '100%', padding: '1rem', marginTop: '1rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
            Authenticate
            <ArrowRight size={20} />
          </button>
        </form>

        <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.9rem', margin: 0 }}>
            Don't have an account? <Link to="/signup" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: 500 }}>Sign up</Link>
          </p>
          <p style={{ color: 'var(--text-tertiary)', fontSize: '0.85rem', margin: 0 }}>
            Government/Enterprise login? <a href="#" style={{ color: 'var(--secondary)', textDecoration: 'none' }}>Use API Token</a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
