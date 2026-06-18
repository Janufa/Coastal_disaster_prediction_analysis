import React, { useState, useEffect } from 'react';
import {
  Activity,
  Thermometer,
  AlertCircle,
  MapPin,
  Building,
  CloudLightning,
  Newspaper,
  Camera,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
  RadioReceiver,
  Users,
  Heart,
  Trash2
} from 'lucide-react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const BACKEND_BASE_URL = import.meta.env.VITE_BACKEND_URL || 'http://127.0.0.1:8002';

const QUOTES = [
  "“The earth is what we all have in common.” – Wendell Berry",
  "“Nature is not a place to visit. It is home.” – Gary Snyder",
  "“We won't have a society if we destroy the environment.” – Margaret Mead",
  "“The environment is where we all meet; where we all have a mutual interest.” – Lady Bird Johnson",
  "“He that plants trees loves others beside himself.” – Thomas Fuller",
  "“To leave the world better than you found it, sometimes you have to pick up other people’s trash.” – Bill Nye"
];

type PredictionType = {
  risk_level?: string;
  risk_score?: number;
  action?: string;
  where_to_move?: string;
  what_to_take?: string;
  floor_level_factor?: string;
  terminal_output?: string;
  date?: string;
  climate_condition?: string;
  coastal_status?: string;
};

type FormDataType = {
  latitude: number;
  longitude: number;
  floor_level: number | null;
  temperature: number;
  sea_level: number;
  precipitation: number;
  wind_speed: number;
  pressure: number;
  humidity: number;
  weather_description: string;
  weather_class: number;
};

type ChartPoint = {
  time: string;
  temp: number;
  precip: number;
  wind: number;
};

type NewsArticle = {
  title: string;
  description: string;
  url?: string;
  source?: {
    name?: string;
  };
};

const Dashboard = () => {
  const { user } = useAuth();
  const currentDate = new Date();
  const dateString = currentDate.toLocaleDateString(undefined, {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
  const dailyQuote = QUOTES[currentDate.getDay() % QUOTES.length];

  const [formData, setFormData] = useState<FormDataType>({
    latitude: 0,
    longitude: 0,
    floor_level: 0,
    temperature: 0,
    sea_level: 0,
    precipitation: 0,
    wind_speed: 0,
    pressure: 1013,
    humidity: 50,
    weather_description: "Clear Skies",
    weather_class: 0
  });

  const [locationStatus, setLocationStatus] = useState('Fetching your location...');
  const [prediction, setPrediction] = useState<PredictionType | null>(null);
  const [loading, setLoading] = useState(false);
  const [chartData, setChartData] = useState<ChartPoint[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);

  // Disaster Vision AI states
  const [visionImage, setVisionImage] = useState<string | null>(null);
  const [visionAnalysis, setVisionAnalysis] = useState<string | null>(null);
  const [isVisionLoading, setIsVisionLoading] = useState(false);

  // Community Hazard Report states
  const [reports, setReports] = useState([
    { id: 1, type: 'Water Logging', loc: 'Downtown Avenue, near Sector 4.', time: '10 mins ago', verified: true, verificationCount: 3 },
    { id: 2, type: 'Fallen Tree', loc: 'Blocking main road at Highway 42.', time: '25 mins ago', verified: false, verificationCount: 0 }
  ]);
  const [showReportForm, setShowReportForm] = useState(false);
  const [reportText, setReportText] = useState("");
  const [isReporting, setIsReporting] = useState(false);
  const [reportSuccess, setReportSuccess] = useState(false);

  const handleReportSubmit = () => {
    if (!reportText.trim()) return;
    setIsReporting(true);
    setTimeout(() => {
      setIsReporting(false);
      setReportSuccess(true);
      
      const newReport = {
        id: Date.now(),
        type: 'User Report',
        loc: reportText.substring(0, 50) + (reportText.length > 50 ? '...' : ''),
        time: 'Just now',
        verified: false,
        verificationCount: 0
      };
      setReports(prev => [newReport, ...prev]);

      setTimeout(() => {
        setReportSuccess(false);
        setShowReportForm(false);
        setReportText("");
      }, 3000);
    }, 1500);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const imageUrl = URL.createObjectURL(file);
      setVisionImage(imageUrl);
      setVisionAnalysis(null);
      setIsVisionLoading(true);

      // Mock AI processing delay
      setTimeout(() => {
        setIsVisionLoading(false);
        setVisionAnalysis("AI identifies potential water pooling vulnerabilities near structural foundations. Recommendation: Move electronics to higher shelves and ensure lower entryways are secured.");
      }, 2500);
    }
  };

  useEffect(() => {
    axios
      .get(`${BACKEND_BASE_URL}/api/news`)
      .then((res) => setNews(res.data.articles || []))
      .catch((err) => console.error("Failed to fetch news", err));

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (position) => {
          const lat = position.coords.latitude;
          const lon = position.coords.longitude;
          setLocationStatus('Location acquired. Fetching live climate data...');

          try {
            const weatherRes = await axios.get(
              `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,precipitation,relative_humidity_2m,surface_pressure,windspeed_10m`
            );

            const currentTemp = weatherRes.data.current_weather.temperature;
            const currentWind = weatherRes.data.current_weather.windspeed;
            const currentCode = weatherRes.data.current_weather.weathercode || 0;
            const currentPrecip = weatherRes.data.hourly.precipitation?.[0] || 0;
            const currentHumid = weatherRes.data.hourly.relative_humidity_2m?.[0] || 50;
            const currentPress = weatherRes.data.hourly.surface_pressure?.[0] || 1013;

            const getWeatherDesc = (code: number) => {
              if (code === 0) return { desc: "Clear Skies / Sunny", cls: 0 };
              if (code > 0 && code <= 3) return { desc: "Partly Cloudy", cls: 0 };
              if (code >= 45 && code <= 48) return { desc: "Foggy", cls: 1 };
              if (code >= 51 && code <= 67) return { desc: "Rainy", cls: 1 };
              if (code >= 71 && code <= 77) return { desc: "Snowy", cls: 1 };
              if (code >= 80 && code <= 82) return { desc: "Heavy Rain Showers", cls: 2 };
              if (code >= 95) return { desc: "Thunderstorm", cls: 2 };
              return { desc: "Clear Skies", cls: 0 };
            };

            const weatherInfo = getWeatherDesc(currentCode);

            const newFormData: FormDataType = {
              latitude: parseFloat(lat.toFixed(4)),
              longitude: parseFloat(lon.toFixed(4)),
              floor_level: 0,
              temperature: currentTemp,
              sea_level: 0.2,
              precipitation: currentPrecip,
              wind_speed: currentWind,
              pressure: currentPress,
              humidity: currentHumid,
              weather_description: weatherInfo.desc,
              weather_class: weatherInfo.cls
            };

            setFormData(newFormData);

            const hourlyData = weatherRes.data.hourly;
            const cData: ChartPoint[] = hourlyData.time.slice(0, 24).map((timeStr: string, index: number) => ({
              time: `${new Date(timeStr).getHours()}:00`,
              temp: hourlyData.temperature_2m[index],
              precip: hourlyData.precipitation[index],
              wind: hourlyData.windspeed_10m[index]
            }));
            setChartData(cData);

            setLocationStatus('AI analysis complete. You can adjust your floor level below.');
            runPrediction(newFormData);
          } catch (err) {
            setLocationStatus('Failed to fetch live weather data.');
            console.error(err);
          }
        },
        (error) => {
          setLocationStatus('Location access denied. Please enter data manually.');
          console.error(error);
        }
      );
    } else {
      setLocationStatus('Geolocation is not supported by your browser.');
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    const parsedValue = value === "" ? null : parseFloat(value);

    const updatedFormData: FormDataType = {
      ...formData,
      [name]: parsedValue as never
    };

    setFormData(updatedFormData);

    if (name === "floor_level") {
      if (parsedValue === null || Number.isNaN(parsedValue)) {
        setPrediction(null);
        return;
      }

      if (updatedFormData.latitude !== 0 && updatedFormData.longitude !== 0) {
        runPrediction(updatedFormData);
      }
    }
  };

  async function runPrediction(data: FormDataType) {
    if (data.floor_level === null) {
      setPrediction(null);
      return;
    }

    setLoading(true);
    try {
      let localPhone = undefined;
      let isSmsEnabled = false;
      const savedPrefs = localStorage.getItem('app_preferences');
      if (savedPrefs) {
        try {
          const parsed = JSON.parse(savedPrefs);
          isSmsEnabled = parsed.smsAlerts;
          if (parsed.myPhone) localPhone = parsed.myPhone;
        } catch(e) {}
      }

      const finalPhone = user?.phone || localPhone;

      const payload = {
        ...data,
        user_email: user?.email,
        user_phone: isSmsEnabled && finalPhone ? finalPhone : undefined
      };
      const response = await axios.post(`${BACKEND_BASE_URL}/api/predict`, payload);
      console.log("Prediction API response:", response.data);
      setPrediction(response.data);
    } catch (err) {
      console.error("Failed to fetch prediction from backend API", err);

      // Fallback local prediction if backend is offline
      const riskScore = (data.precipitation * 0.5) + (data.sea_level * 5) + (data.wind_speed * 0.05);
      const riskLevel = riskScore > 3 ? "High" : riskScore > 1.5 ? "Moderate" : "Low";

      let action = riskLevel === "High" ? "Immediate evacuation advised (Offline estimate)." : riskLevel === "Moderate" ? "Stay alert and monitor local news (Offline estimate)." : "Normal conditions.";
      let whereToMove = riskLevel === "High" ? "Evacuate to a designated higher-ground shelter or a building above 3rd floor." : riskLevel === "Moderate" ? "Prepare to move to upper floors (3rd floor or higher) or a nearby sturdy structure." : "No movement necessary. Stay informed.";
      let whatToTake = riskLevel === "Low" ? "No immediate preparations required." : "Emergency kit, documents, water, medicines, flashlight.";

      if (data.floor_level !== null) {
        if (data.floor_level > 2 && riskLevel !== "Low") {
          if (riskLevel === "High") {
            action = "Secure your location. Immediate evacuation to lower levels may be dangerous if flooded (Offline estimate).";
            whereToMove = "Stay securely on your current high floor, away from windows.";
            whatToTake = "Ensure you have your emergency kit, documents, water, and medicines ready.";
          } else if (riskLevel === "Moderate") {
            action = "Stay alert and monitor local news (Offline estimate).";
            whereToMove = "You are safe on your current floor. Monitor updates.";
            whatToTake = "Keep your go bag ready. Charge devices and power banks.";
          }
        }
      }

      setPrediction({
        risk_level: riskLevel,
        risk_score: riskScore,
        action: action,
        where_to_move: whereToMove,
        what_to_take: whatToTake,
        floor_level_factor: riskLevel === "Low" ? "No flood risk at your current level." : (data.floor_level !== null && data.floor_level > 2 ? "Your elevation provides partial safety." : "Your level may be vulnerable (offline mode)."),
        date: new Date().toISOString().split("T")[0],
        climate_condition: "Unknown (Backend Offline)",
        coastal_status: "Risk Level: " + riskLevel,
        terminal_output: "Backend offline. Running on local mock data."
      });
    } finally {
      setLoading(false);
    }
  }

  const handlePredict = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.floor_level !== null) {
      runPrediction(formData);
    }
  };

  const handleShare = async () => {
    if (navigator.share && prediction) {
      try {
        const shareText = `        🌍 COASTAL DISASTER MONITORING SYSTEM
                           📅 Date: ${prediction.date || new Date().toISOString().split("T")[0]}
                           🌦 Climate Condition: ${prediction.climate_condition || "Not Available"}
                           🌊 Coastal Status: ${prediction.coastal_status || "Not Available"}`;
        await navigator.share({
          title: 'Coastal Disaster Alert',
          text: shareText
        });
      } catch (err) {
        console.error("Error sharing:", err);
      }
    } else {
      alert("Native sharing is not supported on this browser or device. You can copy the alert context manually.");
    }
  };

  const terminalDisplay = `===== 🌍 COASTAL DISASTER MONITORING SYSTEM =====
📅 Date: ${prediction?.date || new Date().toISOString().split("T")[0]}
🌦 Climate Condition: ${prediction?.climate_condition || "Not Available"}
🌊 Coastal Status: ${prediction?.coastal_status || "Not Available"}
================================================`;

  const riskColor =
    prediction?.risk_level === 'High'
      ? 'var(--danger)'
      : prediction?.risk_level === 'Moderate'
        ? 'var(--warning)'
        : 'var(--success)';

  return (
    <div className="animate-fade-in" style={{ paddingBottom: '4rem' }}>
      <header
        style={{
          marginBottom: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}
      >
        <div>
          <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
            Predictions & Analysis
          </h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem' }}>
            Your location is automatically used to fetch live weather data for accurate AI risk assessment.
          </p>
        </div>

        <div
          style={{
            textAlign: 'right',
            background: 'rgba(255, 255, 255, 0.05)',
            padding: '1rem 1.5rem',
            borderRadius: 'var(--radius-md)',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <div
            style={{
              fontSize: '1.2rem',
              fontWeight: 600,
              color: 'var(--text-primary)',
              marginBottom: '0.2rem'
            }}
          >
            {dateString}
          </div>
          <div
            style={{
              fontSize: '0.9rem',
              color: 'var(--primary)',
              fontStyle: 'italic',
              maxWidth: '300px'
            }}
          >
            {dailyQuote}
          </div>
        </div>
      </header>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2rem'
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
          <h2
            style={{
              fontSize: '1.5rem',
              marginBottom: '1.5rem',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            <Activity color="var(--primary)" />
            Environment Parameters
          </h2>

          {locationStatus && (
            <div
              style={{
                background: 'rgba(255,170,0,0.1)',
                color: 'var(--warning)',
                padding: '10px',
                borderRadius: 'var(--radius-sm)',
                marginBottom: '1.5rem',
                fontSize: '0.9rem'
              }}
            >
              {locationStatus}
            </div>
          )}

          <form onSubmit={handlePredict} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <div style={{ flex: 1 }}>
                <label className="input-label">
                  <MapPin size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                  Latitude
                </label>
                <input
                  type="number"
                  name="latitude"
                  value={formData.latitude}
                  className="input-field"
                  readOnly
                  style={{ opacity: 0.7 }}
                />
              </div>

              <div style={{ flex: 1 }}>
                <label className="input-label">
                  <MapPin size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                  Longitude
                </label>
                <input
                  type="number"
                  name="longitude"
                  value={formData.longitude}
                  className="input-field"
                  readOnly
                  style={{ opacity: 0.7 }}
                />
              </div>
            </div>

            <div
              style={{
                background: 'rgba(0, 240, 255, 0.05)',
                border: '1px solid rgba(0, 240, 255, 0.2)',
                padding: '1rem',
                borderRadius: 'var(--radius-sm)'
              }}
            >
              <label className="input-label" style={{ color: 'var(--primary)' }}>
                <Building size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                Current Floor Level
              </label>
              <input
                type="number"
                name="floor_level"
                value={formData.floor_level ?? ""}
                onChange={handleChange}
                className="input-field"
                min="0"
                placeholder="Enter your current floor"
                required
              />
            </div>

            <div>
              <label className="input-label">
                <Thermometer size={14} style={{ display: 'inline', marginRight: '4px', verticalAlign: 'middle' }} />
                Live Temperature (°C)
              </label>
              <input
                type="number"
                name="temperature"
                value={formData.temperature}
                onChange={handleChange}
                className="input-field"
                step="0.1"
                required
              />
            </div>


          </form>

          {/* Disaster Vision AI feature */}
          <div style={{ marginTop: '2.5rem', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
              <Camera size={20} />
              Disaster Vision AI
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
              Upload an image of your surroundings for instant AI safety recommendations.
            </p>

            {!visionImage ? (
              <div 
                style={{ 
                  border: '2px dashed rgba(0, 240, 255, 0.3)', 
                  borderRadius: 'var(--radius-md)', 
                  padding: '2rem 1rem', 
                  textAlign: 'center',
                  background: 'rgba(0, 0, 0, 0.2)',
                  cursor: 'pointer',
                  position: 'relative',
                  transition: 'all 0.3s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.8)'; e.currentTarget.style.background = 'rgba(0, 240, 255, 0.05)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.3)'; e.currentTarget.style.background = 'rgba(0, 0, 0, 0.2)'; }}
              >
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handleImageUpload}
                  style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                />
                <Upload size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                <span style={{ color: 'var(--text-primary)', fontWeight: 500 }}>Click to Upload Image</span>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem', marginTop: '0.5rem' }}>or drag & drop</p>
              </div>
            ) : (
              <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ position: 'relative', borderRadius: 'var(--radius-sm)', overflow: 'hidden', border: '1px solid rgba(255,255,255,0.1)' }}>
                  <img src={visionImage} alt="Uploaded surroundings" style={{ width: '100%', display: 'block' }} />
                  <button 
                    onClick={() => { setVisionImage(null); setVisionAnalysis(null); }}
                    style={{ position: 'absolute', top: '10px', right: '10px', background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', fontSize: '0.8rem' }}
                  >
                    Clear
                  </button>
                </div>

                {isVisionLoading ? (
                  <div style={{ background: 'rgba(255, 255, 255, 0.03)', padding: '1.5rem', borderRadius: 'var(--radius-sm)', textAlign: 'center' }}>
                    <div style={{ animation: 'pulse 1.5s infinite alternate' }}>
                      <ImageIcon size={32} color="var(--primary)" style={{ margin: '0 auto 1rem' }} />
                    </div>
                    <p style={{ color: 'var(--primary)', fontWeight: 500, letterSpacing: '1px' }}>Analyzing environment...</p>
                  </div>
                ) : visionAnalysis ? (
                  <div className="animate-fade-in" style={{ background: 'rgba(0, 240, 255, 0.05)', borderLeft: '4px solid var(--primary)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                    <h4 style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', marginBottom: '0.5rem', fontSize: '0.9rem' }}>
                      <CheckCircle2 size={16} /> AI Recommendation
                    </h4>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
                      {visionAnalysis}
                    </p>
                  </div>
                ) : null}
              </div>
            )}
          </div>
        </div>

        <div className="glass-card delay-200" style={{ padding: '2rem', flex: 1 }}>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <RadioReceiver color="var(--primary)" />
              Community Hazard Reports
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {reports.map((r) => (
                <div key={r.id} className="animate-fade-in" style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)', borderLeft: `3px solid ${r.verified ? 'var(--warning)' : 'var(--danger)'}` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                    <span style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{r.type}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-tertiary)' }}>{r.time}</span>
                      <button 
                        onClick={() => setReports(prev => prev.filter(report => report.id !== r.id))}
                        title="Dismiss report"
                        style={{ background: 'transparent', border: 'none', color: 'var(--text-tertiary)', cursor: 'pointer', padding: '2px', display: 'flex' }}
                        onMouseOver={(e) => e.currentTarget.style.color = 'var(--danger)'}
                        onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-tertiary)'}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                  <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{r.loc}</p>
                  <div style={{ marginTop: '0.5rem', display: 'flex', alignItems: 'center', gap: '5px', fontSize: '0.8rem', color: r.verified ? 'var(--success)' : 'var(--text-tertiary)' }}>
                    {r.verified ? (
                      <><CheckCircle2 size={12} /> Verified by {r.verificationCount} users</>
                    ) : (
                      <><Users size={12} /> Unverified</>
                    )}
                  </div>
                </div>
              ))}

              {!showReportForm ? (
                <button 
                  onClick={() => setShowReportForm(true)}
                  className="btn-primary" 
                  style={{ marginTop: '0.5rem', padding: '12px', background: 'rgba(0, 240, 255, 0.1)', border: '1px dashed var(--primary)', color: 'var(--primary)', width: '100%', transition: 'all 0.3s' }}
                >
                  + Report a Hazard
                </button>
              ) : (
                <div className="animate-fade-in" style={{ marginTop: '0.5rem', background: 'rgba(0,0,0,0.2)', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid rgba(255,255,255,0.1)' }}>
                  {reportSuccess ? (
                    <div style={{ textAlign: 'center', color: 'var(--success)', padding: '1rem 0' }}>
                      <CheckCircle2 size={32} style={{ margin: '0 auto 0.5rem' }} />
                      <p>Report submitted successfully!<br/>Thank you for keeping the community safe.</p>
                    </div>
                  ) : (
                    <>
                      <h4 style={{ marginBottom: '0.5rem', color: 'var(--text-primary)', fontSize: '0.9rem' }}>Describe the Hazard</h4>
                      <textarea 
                        value={reportText}
                        onChange={(e) => setReportText(e.target.value)}
                        placeholder="E.g., Severe water logging on 5th Avenue..."
                        style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', padding: '10px', borderRadius: '4px', minHeight: '80px', marginBottom: '1rem', fontFamily: 'inherit' }}
                      />
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => setShowReportForm(false)} className="btn-secondary" style={{ flex: 1, padding: '8px' }}>Cancel</button>
                        <button onClick={handleReportSubmit} disabled={isReporting || !reportText.trim()} className="btn-primary" style={{ flex: 1, padding: '8px' }}>
                          {isReporting ? 'Submitting...' : 'Submit'}
                        </button>
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-card delay-100" style={{ padding: '2rem' }}>
            <h2
              style={{
                fontSize: '1.5rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <AlertCircle color="var(--secondary)" />
              AI Risk Assessment
            </h2>

            {!prediction && !loading && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '150px',
                  color: 'var(--text-tertiary)',
                  textAlign: 'center'
                }}
              >
                <Activity size={48} opacity={0.2} style={{ marginBottom: '1rem' }} />
                <p>Enter your floor level to see AI analysis.</p>
              </div>
            )}

            {loading && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  height: '150px',
                  color: 'var(--primary)'
                }}
              >
                <div
                  className="animate-fade-in"
                  style={{ animationIterationCount: 'infinite', animationDirection: 'alternate' }}
                >
                  <CloudLightning size={64} style={{ filter: 'drop-shadow(0 0 10px var(--primary))' }} />
                </div>
                <p style={{ marginTop: '1rem', fontFamily: 'var(--font-display)', letterSpacing: '2px' }}>
                  PROCESSING...
                </p>
              </div>
            )}

            {prediction && !loading && (
              <div className="animate-fade-in">
                <div
                  style={{
                    background: 'rgba(10, 10, 15, 0.8)',
                    border: `1px solid ${riskColor}`,
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                    marginBottom: '1.5rem',
                    boxShadow: 'inset 0 0 10px rgba(0,0,0,0.5)',
                    overflowX: 'auto'
                  }}
                >
                  <pre
                    style={{
                      fontFamily: '"Courier New", Courier, monospace',
                      fontSize: '0.95rem',
                      color: riskColor,
                      margin: 0,
                      whiteSpace: 'pre-wrap',
                      lineHeight: '1.6'
                    }}
                  >
                    {terminalDisplay}
                  </pre>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                    <h4 style={{ color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.80rem', marginBottom: '0.2rem' }}>
                      Required Action
                    </h4>
                    <p style={{ fontSize: '1rem', fontWeight: 500 }}>
                      {prediction.action || "No action available"}
                    </p>
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                      <h4 style={{ color: 'var(--secondary)', textTransform: 'uppercase', fontSize: '0.80rem', marginBottom: '0.2rem' }}>
                        Where to Move
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {prediction.where_to_move || "Not available"}
                      </p>
                    </div>

                    <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                      <h4 style={{ color: 'var(--warning)', textTransform: 'uppercase', fontSize: '0.80rem', marginBottom: '0.2rem' }}>
                        What to Take
                      </h4>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                        {prediction.what_to_take || "Not available"}
                      </p>
                    </div>
                  </div>

                  <div style={{ background: 'rgba(255,255,255,0.03)', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                    <h4 style={{ color: 'var(--text-tertiary)', textTransform: 'uppercase', fontSize: '0.80rem', marginBottom: '0.2rem' }}>
                      Floor Level Factor
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                      {prediction.floor_level_factor || "Not available"}
                    </p>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
                  <button
                    onClick={handleShare}
                    className="btn-secondary"
                    style={{
                      flex: 1,
                      borderColor: 'rgba(0, 240, 255, 0.3)',
                      color: 'var(--primary)',
                      padding: '12px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    Share Alert
                  </button>

                  <button
                    onClick={(e) => {
                       const btn = e.currentTarget;
                       btn.innerHTML = '<span style="display:flex;align-items:center;gap:8px;"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-check-circle-2"><circle cx="12" cy="12" r="10"/><path d="m9 12 2 2 4-4"/></svg> Marked as Safe</span>';
                       btn.style.background = 'rgba(0, 255, 128, 0.2)';
                       btn.style.borderColor = 'var(--success)';
                       btn.style.color = 'var(--success)';
                    }}
                    className="btn-primary"
                    style={{
                      flex: 1,
                      background: 'rgba(255, 170, 0, 0.1)',
                      borderColor: 'var(--warning)',
                      color: 'var(--warning)',
                      padding: '12px',
                      transition: 'all 0.3s',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px'
                    }}
                  >
                    <Heart size={16} /> Mark as Safe
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="glass-card delay-200" style={{ padding: '2rem', flex: 1 }}>
            <h2
              style={{
                fontSize: '1.5rem',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'center',
                gap: '10px'
              }}
            >
              <Activity color="var(--primary)" />
              24-Hour Climate Trends
            </h2>

            <div style={{ width: '100%', height: '250px' }}>
              {chartData.length > 0 ? (
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="time" stroke="rgba(255,255,255,0.5)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                    <YAxis yAxisId="left" stroke="rgba(255,255,255,0.5)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                    <YAxis yAxisId="right" orientation="right" stroke="rgba(255,255,255,0.5)" tick={{ fill: 'rgba(255,255,255,0.5)', fontSize: 12 }} />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: 'rgba(10, 10, 15, 0.9)',
                        borderColor: 'rgba(0, 240, 255, 0.2)',
                        borderRadius: '8px',
                        color: '#fff'
                      }}
                      itemStyle={{ color: '#fff' }}
                    />
                    <Line yAxisId="left" type="monotone" dataKey="temp" stroke="#ff3366" strokeWidth={2} name="Temp (°C)" dot={false} />
                    <Line yAxisId="right" type="monotone" dataKey="precip" stroke="#00f0ff" strokeWidth={2} name="Precip (mm)" dot={false} />
                  </LineChart>
                </ResponsiveContainer>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%', color: 'var(--text-tertiary)' }}>
                  Loading charts...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="glass-panel delay-300" style={{ marginTop: '2rem', padding: '2rem' }}>
        <h2
          style={{
            fontSize: '1.5rem',
            marginBottom: '1.5rem',
            display: 'flex',
            alignItems: 'center',
            gap: '10px'
          }}
        >
          <Newspaper color="var(--primary)" />
          Live Climate & Disaster News
        </h2>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {news.length > 0 ? (
            news.map((article, i) => (
              <a
                href={article.url || "#"}
                target="_blank"
                rel="noopener noreferrer"
                key={i}
                style={{ textDecoration: 'none', color: 'inherit' }}
              >
                <div
                  style={{
                    background: 'rgba(255,255,255,0.02)',
                    border: '1px solid rgba(255,255,255,0.05)',
                    borderRadius: 'var(--radius-md)',
                    padding: '1.5rem',
                    height: '100%',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }}
                  onMouseOver={(e) => {
                    e.currentTarget.style.transform = 'translateY(-5px)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.05)';
                    e.currentTarget.style.borderColor = 'rgba(0, 240, 255, 0.3)';
                  }}
                  onMouseOut={(e) => {
                    e.currentTarget.style.transform = 'translateY(0)';
                    e.currentTarget.style.background = 'rgba(255,255,255,0.02)';
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)';
                  }}
                >
                  <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem', lineHeight: '1.4', color: 'var(--text-primary)' }}>
                    {article.title}
                  </h3>
                  <p
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-secondary)',
                      marginBottom: '1rem',
                      display: '-webkit-box',
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: 'vertical',
                      overflow: 'hidden'
                    }}
                  >
                    {article.description}
                  </p>
                  <div style={{ fontSize: '0.8rem', color: 'var(--primary)', textTransform: 'uppercase' }}>
                    {article.source?.name}
                  </div>
                </div>
              </a>
            ))
          ) : (
            <div style={{ color: 'var(--text-tertiary)' }}>No news available at the moment.</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;