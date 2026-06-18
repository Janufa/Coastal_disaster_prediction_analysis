import { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

type Message = {
  id: number;
  text: string;
  sender: 'user' | 'bot';
};

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: "Hello! I am your Coastal Disaster Assistant. Do you need help with any of the sections?\n\nHere is how you can ask a doubt:\n• 'How do I use the Evacuation Route?'\n• 'Where can I request emergency supplies?'\n• 'How do I make a video call?'", sender: 'bot' }
  ]);
  const [inputStr, setInputStr] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = () => {
    if (!inputStr.trim()) return;

    const userMsg: Message = { id: Date.now(), text: inputStr, sender: 'user' };
    setMessages(prev => [...prev, userMsg]);
    setInputStr('');

    // Mock bot response
    setTimeout(() => {
      let reply = "I'm sorry, I cannot connect to the intelligence server right now.";
      const lower = userMsg.text.toLowerCase();
      if (lower.includes('climate') || lower.includes('weather') || lower.includes('temperature')) {
        reply = "The climate is constantly changing. Our AI model monitors current conditions like temperature, humidity, and pressure to predict any anomalies. Check the dashboard for real-time updates.";
      } else if (lower.includes('disaster') || lower.includes('flood') || lower.includes('tsunami') || lower.includes('earthquake') || lower.includes('cyclone') || lower.includes('hurricane')) {
        reply = "In case of a disaster, stay calm. Move to higher ground for floods/tsunamis, or take cover under sturdy furniture for earthquakes. Run the 'Evacuation Route' tool on the map to find your quickest escape path.";
      } else if (lower.includes('evacuation') || lower.includes('route') || lower.includes('escape') || lower.includes('navigate')) {
        reply = "To find a safe route:\n1. Open the **Live Tracking Map**.\n2. Click the 'Route Planner' feature.\n3. It will display the safest and fastest route to your nearest emergency shelter avoiding hazard zones.";
      } else if (lower.includes('supplies') || lower.includes('food') || lower.includes('water') || lower.includes('medical') || lower.includes('medicine')) {
        reply = "If you need supplies or medical help, head over to the **Community Board**. You can post a request for food, water, or medical assistance, and nearby volunteers can offer help. If it's a severe emergency, use the Emergency Hub.";
      } else if (lower.includes('circle') || lower.includes('contacts') || lower.includes('video') || lower.includes('call') || lower.includes('family')) {
        reply = "The **Emergency Hub** lets you maintain a 'Closed Circle' of family and friends. You can initiate low-bandwidth video calls to ensure everyone's safety, even when network connectivity is poor. Add contacts in Settings.";
      } else if (lower.includes('prediction') || lower.includes('ai') || lower.includes('model') || lower.includes('data')) {
        reply = "Our AI system processes data from a global sensor network—including satellite imagery and ocean buoys—to predict coastal hazard probabilities with high accuracy. You can view these metrics on the main Dashboard.";
      } else if (lower.includes('prepare') || lower.includes('mitigation') || lower.includes('prep') || lower.includes('kit')) {
        reply = "Always keep an emergency kit ready! It should include: water (1 gallon/person/day), non-perishable food, flashlight, first aid kit, extra batteries, whistle, and important documents in a waterproof bag.";
      } else if (lower.includes('sensor') || lower.includes('network') || lower.includes('buoy')) {
        reply = "The Global Sensor Network uses data from global satellite imaging, deep-ocean buoys, and local weather stations to continuously feed real-time analytics to our disaster prediction models.";
      } else if (lower.includes('help') || lower.includes('how to use') || lower.includes('guide') || lower.includes('sections')) {
        reply = "Here is a quick guide:\n1. **Dashboard**: View high-level metrics and alerts.\n2. **Live Tracking Map**: Monitor real-world hazards and calculate safe Evacuation Routes.\n3. **Community Board**: Request supplies or offer help to nearby peers.\n4. **Emergency Hub**: Fast-dial verified rescue contacts and start low-bandwidth Video Calls with your Closed Circle.\n5. **Sensor Network**: Learn how our AI gathers global climate data.\n6. **Settings**: Add Closed Circle contacts and configure alerts.";
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        reply = "Hello there! Do you need help with our app sections?\n\nTry asking me a doubt like:\n• 'How do I use the Live Tracking Map?'\n• 'Tell me about the Community Board.'\n• 'How do I set up Emergency Contacts?'";
      } else {
        reply = "I've recorded your query. I can help you with all sections of the app!\n\nIf you have a doubt, try asking:\n• 'How do I find an evacuation route?'\n• 'Where to request medical supplies?'\n• 'How does the AI Dashboard work?'";
      }

      setMessages(prev => [...prev, { id: Date.now(), text: reply, sender: 'bot' }]);
    }, 1000);
  };

  const toggleChat = () => setIsOpen(!isOpen);

  return (
    <>
      {/* Chat Button */}
      <button
        onClick={toggleChat}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--primary)',
          color: '#1a1a2e',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 15px rgba(0, 240, 255, 0.4)',
          border: 'none',
          cursor: 'pointer',
          zIndex: 9999,
          transition: 'transform 0.3s ease'
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isOpen ? <X size={28} /> : <MessageCircle size={28} />}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div
          className="glass-panel animate-fade-in"
          style={{
            position: 'fixed',
            bottom: '6.5rem',
            right: '2rem',
            width: '350px',
            height: '500px',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            zIndex: 9999,
            border: '1px solid rgba(0, 240, 255, 0.2)',
            background: 'var(--bg-glass)'
          }}
        >
          {/* Header */}
          <div
            style={{
              padding: '1rem',
              background: 'rgba(0, 240, 255, 0.1)',
              borderBottom: '1px solid rgba(0, 240, 255, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <Bot size={24} color="var(--primary)" />
            <span style={{ fontWeight: 600, fontSize: '1.1rem', color: 'var(--text-primary)' }}>Disaster Assistant</span>
          </div>

          {/* Messages */}
          <div
            style={{
              flex: 1,
              padding: '1rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            {messages.map(msg => (
              <div
                key={msg.id}
                style={{
                  display: 'flex',
                  justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                }}
              >
                <div
                  style={{
                    maxWidth: '85%',
                    padding: '0.8rem 1rem',
                    borderRadius: 'var(--radius-md)',
                    background: msg.sender === 'user' ? 'var(--primary)' : 'rgba(255, 255, 255, 0.05)',
                    color: msg.sender === 'user' ? '#1a1a2e' : 'var(--text-primary)',
                    borderBottomRightRadius: msg.sender === 'user' ? 0 : 'var(--radius-md)',
                    borderBottomLeftRadius: msg.sender === 'bot' ? 0 : 'var(--radius-md)',
                    fontSize: '0.9rem',
                    lineHeight: '1.4',
                    whiteSpace: 'pre-wrap'
                  }}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Prompt Chips */}
          <div style={{ padding: '0 1rem 0.5rem', display: 'flex', gap: '0.5rem', overflowX: 'auto', flexWrap: 'wrap' }}>
            {["Evacuation Route?", "Emergency Supplies?", "Closed Circle?", "AI Predictions?"].map((prompt, i) => (
              <button 
                key={i}
                onClick={() => setInputStr(prompt)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 'var(--radius-full)',
                  background: 'rgba(0, 240, 255, 0.1)',
                  border: '1px solid rgba(0, 240, 255, 0.3)',
                  color: 'var(--primary)',
                  fontSize: '0.8rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.background = 'rgba(0, 240, 255, 0.2)' }}
                onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(0, 240, 255, 0.1)' }}
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div
            style={{
              padding: '1rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              display: 'flex',
              gap: '10px',
              background: 'rgba(0, 0, 0, 0.2)'
            }}
          >
            <input
              type="text"
              value={inputStr}
              onChange={(e) => setInputStr(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask me anything..."
              style={{
                flex: 1,
                padding: '0.8rem 1rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                background: 'rgba(255, 255, 255, 0.05)',
                color: 'var(--text-primary)',
                outline: 'none'
              }}
            />
            <button
              onClick={handleSend}
              style={{
                width: '45px',
                height: '45px',
                borderRadius: '50%',
                background: 'var(--primary)',
                border: 'none',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#1a1a2e',
                cursor: 'pointer',
                flexShrink: 0
              }}
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
