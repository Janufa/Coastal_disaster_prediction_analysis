import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Bell, Shield, Moon, Save } from 'lucide-react';

const Settings = () => {
  const [preferences, setPreferences] = useState({
    smsAlerts: true,
    emailAlerts: false,
    darkMode: true,
    autoLocation: true,
    pushNotifications: true,
    myPhone: ''
  });

  const [closedCircle, setClosedCircle] = useState<{name: string, phone: string, email: string}[]>([]);
  const [newContact, setNewContact] = useState({ name: '', phone: '', email: '' });

  useEffect(() => {
    const saved = localStorage.getItem('app_preferences');
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
    const savedCircle = localStorage.getItem('app_closed_circle');
    if (savedCircle) {
      setClosedCircle(JSON.parse(savedCircle));
    } else {
      // Fallback to legacy single contact if exists
      const savedContact = localStorage.getItem('app_contact');
      if (savedContact) {
        const parsed = JSON.parse(savedContact);
        if (parsed.phone) {
          setClosedCircle([{ name: 'Emergency Contact', phone: parsed.phone, email: parsed.email }]);
        }
      }
    }
  }, []);

  const handleToggle = (key: string) => {
    setPreferences(prev => {
      const newPrefs = { ...prev, [key]: !prev[key as keyof typeof prev] };
      if (key === 'darkMode') {
        if (!newPrefs.darkMode) {
          document.body.classList.add('light-mode');
        } else {
          document.body.classList.remove('light-mode');
        }
      }
      return newPrefs;
    });
  };

  const addContact = () => {
    if (newContact.name && newContact.phone) {
      const updated = [...closedCircle, newContact];
      setClosedCircle(updated);
      localStorage.setItem('app_closed_circle', JSON.stringify(updated));
      setNewContact({ name: '', phone: '', email: '' });
    }
  };

  const removeContact = (index: number) => {
    const updated = [...closedCircle];
    updated.splice(index, 1);
    setClosedCircle(updated);
    localStorage.setItem('app_closed_circle', JSON.stringify(updated));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    localStorage.setItem('app_preferences', JSON.stringify(preferences));
    localStorage.setItem('app_closed_circle', JSON.stringify(closedCircle));
    alert("Settings & Closed Circle successfully saved!");
  };

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem', maxWidth: '800px', margin: '0 auto' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <SettingsIcon size={36} color="var(--primary)" />
          Application Settings
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Manage your notification preferences and closed circle contacts.</p>
      </header>

      <form onSubmit={handleSave} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        
        {/* Notifications Card */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}>
            <Bell size={20} color="var(--warning)" />
            Alert Preferences
          </h2>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>SMS Disaster Warnings</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Receive immediate Twilio texts when AI detects High Risk.</p>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input 
                  type="tel" 
                  placeholder="Your Phone Number (e.g. +1...)" 
                  value={preferences.myPhone || ''} 
                  onChange={(e) => setPreferences({...preferences, myPhone: e.target.value})}
                  className="input-field"
                  style={{ width: '180px', padding: '8px', fontSize: '0.8rem' }}
                />
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                  <input type="checkbox" checked={preferences.smsAlerts} onChange={() => handleToggle('smsAlerts')} style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
                </label>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Email Summaries</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Receive weekly climate condition reports.</p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={preferences.emailAlerts} onChange={() => handleToggle('emailAlerts')} style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Push Notifications</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Receive instant device-level notifications for critical events.</p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={preferences.pushNotifications} onChange={() => handleToggle('pushNotifications')} style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
              </label>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Auto Location Tracking</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Allow the app to automatically track your location for nearby hazards.</p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={preferences.autoLocation} onChange={() => handleToggle('autoLocation')} style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
              </label>
            </div>
          </div>
        </div>

        {/* Closed Circle Card */}
        <div className="glass-card delay-100" style={{ padding: '2rem' }}>
           <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}>
            <Shield size={20} color="#00f0ff" />
            Closed Circle Contacts
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>Add close family or friends to quickly start a low-bandwidth video call during an emergency.</p>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '2rem' }}>
            {closedCircle.map((contact, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'rgba(255,255,255,0.05)', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid #00f0ff' }}>
                <div>
                  <h4 style={{ color: 'var(--text-primary)' }}>{contact.name}</h4>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{contact.phone} {contact.email && `• ${contact.email}`}</p>
                </div>
                <button type="button" onClick={() => removeContact(i)} style={{ background: 'transparent', border: 'none', color: 'var(--danger)', cursor: 'pointer', fontSize: '0.9rem' }}>Remove</button>
              </div>
            ))}
            {closedCircle.length === 0 && <p style={{ color: 'var(--text-tertiary)', fontStyle: 'italic' }}>No contacts added to your closed circle yet.</p>}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', padding: '1.5rem', background: 'rgba(0,0,0,0.2)', borderRadius: 'var(--radius-sm)', border: '1px dashed rgba(255,255,255,0.2)' }}>
            <h4 style={{ color: 'var(--text-primary)', fontSize: '1rem' }}>Add New Contact</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label className="input-label" style={{ marginBottom: '8px', fontSize: '0.8rem' }}>Name</label>
                <input type="text" placeholder="Jane Doe" value={newContact.name} onChange={(e) => setNewContact({...newContact, name: e.target.value})} className="input-field" style={{ padding: '8px' }} />
              </div>
              <div>
                <label className="input-label" style={{ marginBottom: '8px', fontSize: '0.8rem' }}>Phone Number</label>
                <input type="tel" placeholder="+1 (555) 000-0000" value={newContact.phone} onChange={(e) => setNewContact({...newContact, phone: e.target.value})} className="input-field" style={{ padding: '8px' }} />
              </div>
            </div>
            <button type="button" onClick={addContact} className="btn-secondary" style={{ alignSelf: 'flex-start', padding: '8px 16px', fontSize: '0.9rem' }}>Add to Circle</button>
          </div>
        </div>

        {/* System Config */}
        <div className="glass-card delay-200" style={{ padding: '2rem' }}>
           <h2 style={{ fontSize: '1.3rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px', color: 'var(--text-primary)' }}>
            <Moon size={20} color="#ff3366" />
            System Preferences
          </h2>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1rem', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
              <div>
                <h4 style={{ fontSize: '1rem', color: 'var(--text-primary)' }}>Enforce Dark Mode</h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: '4px' }}>Lock the application to the premium dark aesthetic.</p>
              </div>
              <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
                <input type="checkbox" checked={preferences.darkMode} onChange={() => handleToggle('darkMode')} style={{ width: '20px', height: '20px', accentColor: 'var(--primary)' }} />
              </label>
          </div>
        </div>

        <button type="submit" className="btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
          <Save size={20} />
          Save Preferences
        </button>

      </form>
    </div>
  );
};

export default Settings;
