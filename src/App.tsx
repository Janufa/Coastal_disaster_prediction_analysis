import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import MapPage from './pages/MapPage';
import Education from './pages/Education';
import Analytics from './pages/Analytics';
import Emergency from './pages/Emergency';
import SensorNetwork from './pages/SensorNetwork';
import Settings from './pages/Settings';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import VideoCall from './pages/VideoCall';
import CommunityBoard from './pages/CommunityBoard';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ChatBot from './components/ChatBot';
import CallListener from './components/CallListener';

function App() {
  useEffect(() => {
    const savedPrefs = localStorage.getItem('app_preferences');
    if (savedPrefs) {
      const prefs = JSON.parse(savedPrefs);
      if (prefs.darkMode === false) {
        document.body.classList.add('light-mode');
      }
    }
  }, []);

  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Sidebar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/signin" element={<SignIn />} />
              <Route path="/signup" element={<SignUp />} />

              {/* Protected Routes */}
              <Route path="/map" element={<ProtectedRoute><MapPage /></ProtectedRoute>} />
              <Route path="/education" element={<ProtectedRoute><Education /></ProtectedRoute>} />
              <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
              <Route path="/emergency" element={<ProtectedRoute><Emergency /></ProtectedRoute>} />
              <Route path="/sensors" element={<ProtectedRoute><SensorNetwork /></ProtectedRoute>} />
              <Route path="/community" element={<ProtectedRoute><CommunityBoard /></ProtectedRoute>} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/video-call" element={<ProtectedRoute><VideoCall /></ProtectedRoute>} />
              <Route path="/alerts" element={
                <ProtectedRoute>
                  <div className="animate-fade-in"><h1 className="text-gradient">Active Alerts</h1><p style={{marginTop: '1rem', color: 'var(--text-secondary)'}}>No active alerts at this time.</p></div>
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <ChatBot />
          <CallListener />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
