import React, { useState } from 'react';
import { Users, Plus, MapPin, Package, Heart, Clock, Search, Filter } from 'lucide-react';

const CommunityBoard = () => {
  const [activeTab, setActiveTab] = useState<'requests' | 'offers'>('requests');
  const [showForm, setShowForm] = useState(false);
  
  const [posts, setPosts] = useState([
    { id: 1, type: 'request', title: 'Need Portable Generator', author: 'Sarah Jenkins', location: 'Zone 4 Shelter', time: '2 hours ago', urgent: true, desc: 'Our backup battery is dead and we have temperature-sensitive medication.' },
    { id: 2, type: 'offer', title: 'Extra Bottled Water', author: 'Mark T.', location: 'North Ridge', time: '5 hours ago', urgent: false, desc: 'I have 3 unopened cases of water to spare. Can drop off nearby.' },
    { id: 3, type: 'request', title: 'First Aid Kit Needed', author: 'Emma W.', location: 'South Valley', time: '1 hour ago', urgent: true, desc: 'Looking for bandages and antiseptic wipes.' },
  ]);

  const [newPost, setNewPost] = useState({ title: '', desc: '', location: '', urgent: false });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPosts([{ ...newPost, id: Date.now(), type: activeTab, author: 'You', time: 'Just now' }, ...posts]);
    setShowForm(false);
    setNewPost({ title: '', desc: '', location: '', urgent: false });
  };

  const filteredPosts = posts.filter(p => p.type === activeTab);

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <header style={{ marginBottom: '3rem' }}>
        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Users size={36} color="var(--primary)" />
          Community Rescue Board
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>Coordinate local supply requests and offers during an emergency.</p>
      </header>

      {/* Tabs */}
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
        <button 
          onClick={() => setActiveTab('requests')}
          style={{ 
            background: 'transparent', border: 'none', color: activeTab === 'requests' ? 'var(--primary)' : 'var(--text-secondary)',
            fontSize: '1.2rem', fontWeight: activeTab === 'requests' ? 'bold' : 'normal', cursor: 'pointer',
            borderBottom: activeTab === 'requests' ? '2px solid var(--primary)' : 'none', paddingBottom: '8px'
          }}
        >
          Supply Requests
        </button>
        <button 
          onClick={() => setActiveTab('offers')}
          style={{ 
            background: 'transparent', border: 'none', color: activeTab === 'offers' ? '#00f0ff' : 'var(--text-secondary)',
            fontSize: '1.2rem', fontWeight: activeTab === 'offers' ? 'bold' : 'normal', cursor: 'pointer',
            borderBottom: activeTab === 'offers' ? '2px solid #00f0ff' : 'none', paddingBottom: '8px'
          }}
        >
          Community Offers
        </button>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', gap: '1rem', flex: 1, maxWidth: '500px' }}>
          <div style={{ position: 'relative', flex: 1 }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
            <input type="text" placeholder="Search board..." className="input-field" style={{ paddingLeft: '40px' }} />
          </div>
          <button className="btn-secondary" style={{ padding: '0 1rem' }}><Filter size={18} /></button>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Plus size={18} /> New {activeTab === 'requests' ? 'Request' : 'Offer'}
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSubmit} className="glass-card animate-fade-in" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: `4px solid ${activeTab === 'requests' ? 'var(--primary)' : '#00f0ff'}` }}>
          <h3 style={{ marginBottom: '1.5rem', color: 'var(--text-primary)' }}>Post a New {activeTab === 'requests' ? 'Request' : 'Offer'}</h3>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1.5rem' }}>
            <div>
              <label className="input-label">Title</label>
              <input required value={newPost.title} onChange={e => setNewPost({...newPost, title: e.target.value})} type="text" placeholder="e.g. Need Medical Supplies" className="input-field" />
            </div>
            <div>
              <label className="input-label">Location</label>
              <input required value={newPost.location} onChange={e => setNewPost({...newPost, location: e.target.value})} type="text" placeholder="e.g. Shelter 42" className="input-field" />
            </div>
          </div>
          <div style={{ marginBottom: '1.5rem' }}>
            <label className="input-label">Description</label>
            <textarea required value={newPost.desc} onChange={e => setNewPost({...newPost, desc: e.target.value})} placeholder="Provide more details..." className="input-field" rows={3}></textarea>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
             <input type="checkbox" checked={newPost.urgent} onChange={e => setNewPost({...newPost, urgent: e.target.checked})} id="urgent" style={{ width: '18px', height: '18px', accentColor: 'var(--warning)' }} />
             <label htmlFor="urgent" style={{ color: 'var(--warning)', cursor: 'pointer' }}>Mark as High Priority / Urgent</label>
          </div>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
             <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
             <button type="submit" className="btn-primary">Post to Board</button>
          </div>
        </form>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredPosts.map((post, i) => (
          <div key={post.id} className={`glass-card delay-${(i % 5) * 100}`} style={{ padding: '1.5rem', borderTop: post.urgent ? '3px solid var(--warning)' : 'none', position: 'relative' }}>
            {post.urgent && <div style={{ position: 'absolute', top: '10px', right: '15px', color: 'var(--warning)', fontSize: '0.8rem', fontWeight: 'bold' }}>URGENT</div>}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1rem' }}>
              <div style={{ background: post.type === 'requests' ? 'rgba(255, 51, 102, 0.1)' : 'rgba(0, 240, 255, 0.1)', padding: '10px', borderRadius: '50%' }}>
                {post.type === 'requests' ? <Heart size={20} color="var(--primary)" /> : <Package size={20} color="#00f0ff" />}
              </div>
              <div>
                <h3 style={{ color: 'var(--text-primary)', fontSize: '1.1rem' }}>{post.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{post.author}</p>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', marginBottom: '1.5rem', lineHeight: '1.5' }}>{post.desc}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
                <MapPin size={14} /> {post.location}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--text-tertiary)', fontSize: '0.85rem' }}>
                <Clock size={14} /> {post.time}
              </div>
            </div>
          </div>
        ))}
        {filteredPosts.length === 0 && (
          <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '4rem', color: 'var(--text-tertiary)' }}>
            <Users size={48} style={{ opacity: 0.2, marginBottom: '1rem', display: 'inline-block' }} />
            <p>No {activeTab} posted yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityBoard;
