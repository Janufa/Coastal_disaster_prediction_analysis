import { useState } from 'react';
import { BookOpen, Waves, Wind, ThermometerSun } from 'lucide-react';

const Education = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email || !email.includes('@')) {
      alert('Please enter a valid email address.');
      return;
    }
    alert(`Successfully subscribed with ${email}! You will now receive coastal readiness newsletters.`);
    setEmail('');
  };
  const topics = [
    {
      title: "Cyclones & Storm Surges",
      icon: <Wind size={32} color="var(--primary)" />,
      description: "Severe tropical cyclones drive massive volumes of ocean water ashore. Learn how early warning systems predict storm surges and the vital importance of timely evacuation.",
      link: "https://www.noaa.gov/education/resource-collections/weather-atmosphere/hurricanes"
    },
    {
      title: "Tsunamis",
      icon: <Waves size={32} color="var(--secondary)" />,
      description: "Triggered by underwater earthquakes or volcanic eruptions, tsunamis can strike with little warning. Understand the geological triggers and how deep-ocean sensors track anomalies.",
      link: "https://www.tsunami.gov/"
    },
    {
      title: "Sea-Level Rise & Coastal Erosion",
      icon: <ThermometerSun size={32} color="var(--warning)" />,
      description: "Global warming melts polar caps and causes thermal expansion of oceans. Discover the slow-onset risks of coastal infrastructure deterioration and salt-water intrusion.",
      link: "https://climate.nasa.gov/vital-signs/sea-level/"
    }
  ];

  return (
    <div className="animate-fade-in">
      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <BookOpen size={48} color="var(--primary)" style={{ margin: '0 auto 1rem', display: 'block' }} />
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>Disaster Knowledge Base</h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          Education is the first line of defense. Empower yourself with knowledge on climate phenomena and coastal vulnerabilities.
        </p>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {topics.map((topic, idx) => (
          <div key={idx} className={`glass-card delay-${(idx + 1) * 100}`} style={{ padding: '2.5rem' }}>
            <div style={{ 
              background: 'rgba(255,255,255,0.03)', 
              width: '80px', height: '80px', 
              borderRadius: '50%', 
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              marginBottom: '1.5rem',
              boxShadow: 'var(--shadow-sm)',
              border: '1px solid var(--border-subtle)'
            }}>
              {topic.icon}
            </div>
            
            <h2 style={{ fontSize: '1.75rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{topic.title}</h2>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', height: '100px', overflow: 'hidden' }}>
              {topic.description}
            </p>
            
            <a href={topic.link} target="_blank" rel="noopener noreferrer" className="btn-secondary" style={{ width: '100%', display: 'inline-block', textAlign: 'center', textDecoration: 'none', padding: '0.8rem 1.5rem', boxSizing: 'border-box' }}>Read Full Guide &rarr;</a>
          </div>
        ))}
      </div>
      
      <div className="glass-panel" style={{ marginTop: '3rem', padding: '3rem', display: 'flex', alignItems: 'center', gap: '2rem', background: 'linear-gradient(135deg, rgba(112,0,255,0.1) 0%, rgba(0,240,255,0.1) 100%)' }}>
        <div style={{ flex: 1 }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Preparation is Prevention</h2>
          <p style={{ color: 'var(--text-secondary)' }}>Sign up for our coastal readiness newsletter to receive the latest analytical insights and emergency evacuation maps directly to your inbox.</p>
        </div>
        <div style={{ flex: 1, display: 'flex', gap: '1rem' }}>
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="input-field" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn-primary" onClick={handleSubscribe} style={{ whiteSpace: 'nowrap' }}>Subscribe</button>
        </div>
      </div>
    </div>
  );
};

export default Education;
