import React, { useState } from 'react';
import axios from 'axios';
import './AiHubPage.css';

const API = 'http://localhost:8081/api/ai';

const tabs = [
  { id: 'disease', label: '🦠 Disease Diagnosis', icon: '🦠' },
  { id: 'crops', label: '🌾 Crop Recommender', icon: '🌾' },
  { id: 'soil', label: '🧪 Soil AI Advisor', icon: '🧪' },
  { id: 'irrigation', label: '💧 Smart Irrigation', icon: '💧' },
  { id: 'market', label: '📈 Market Insights', icon: '📈' },
  { id: 'weather', label: '🌤️ Weather Advisory', icon: '🌤️' },
  { id: 'pest', label: '🐛 Pest Predictor', icon: '🐛' },
  { id: 'yield', label: '📊 Yield Predictor', icon: '📊' },
  { id: 'schemes', label: '🏛️ Govt Schemes', icon: '🏛️' },
];

const renderJson = (raw) => {
  try {
    // strip markdown code fences if present
    const cleaned = raw.replace(/```json|```/g, '').trim();
    const data = JSON.parse(cleaned);
    return <JsonDisplay data={data} />;
  } catch {
    return <p className="ai-text-result">{raw}</p>;
  }
};

const JsonDisplay = ({ data }) => {
  if (Array.isArray(data)) {
    return (
      <div className="json-array">
        {data.map((item, i) => (
          <div key={i} className="json-array-item">
            <JsonDisplay data={item} />
          </div>
        ))}
      </div>
    );
  }
  if (typeof data === 'object' && data !== null) {
    return (
      <div className="json-object">
        {Object.entries(data).map(([k, v]) => (
          <div key={k} className="json-row">
            <span className="json-key">{k.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}:</span>
            <span className="json-val">
              {typeof v === 'object' ? <JsonDisplay data={v} /> : String(v)}
            </span>
          </div>
        ))}
      </div>
    );
  }
  return <span>{String(data)}</span>;
};

const Loader = () => (
  <div className="ai-loader">
    <div className="ai-spinner"></div>
    <p>AI is analyzing... please wait</p>
  </div>
);

// ---- TAB FORMS ----

const DiseaseTab = () => {
  const [form, setForm] = useState({ cropName: '', symptoms: '', location: '', season: 'Kharif' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/diagnose-disease`, form);
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>🦠 AI Crop Disease Diagnosis</h3>
      <p className="tab-desc">Describe your crop's symptoms and get an instant AI diagnosis with treatment plan.</p>
      <div className="ai-form">
        <label>Crop Name</label>
        <input value={form.cropName} onChange={e => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Rice, Wheat, Cotton" />
        <label>Symptoms (describe in detail)</label>
        <textarea rows={4} value={form.symptoms} onChange={e => setForm({ ...form, symptoms: e.target.value })} placeholder="e.g. Yellow leaves, brown spots, wilting..." />
        <div className="form-row">
          <div>
            <label>Location / District</label>
            <input value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} placeholder="e.g. Warangal, Telangana" />
          </div>
          <div>
            <label>Season</label>
            <select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option>
            </select>
          </div>
        </div>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.cropName || !form.symptoms}>
          {loading ? 'Diagnosing...' : '🔍 Diagnose with AI'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const CropsTab = () => {
  const [form, setForm] = useState({ soilType: '', district: '', season: 'Kharif', waterAvailability: 'Medium', budgetRange: 'Medium (50K-1L)' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/recommend-crops`, form);
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>🌾 AI Crop Recommendation</h3>
      <p className="tab-desc">Get the best crop recommendations based on your soil, location and resources.</p>
      <div className="ai-form">
        <div className="form-row">
          <div>
            <label>Soil Type</label>
            <select value={form.soilType} onChange={e => setForm({ ...form, soilType: e.target.value })}>
              <option value="">Select soil type</option>
              <option>Alluvial</option><option>Black (Regur)</option><option>Red & Yellow</option>
              <option>Laterite</option><option>Sandy Loam</option><option>Clay Loam</option>
            </select>
          </div>
          <div>
            <label>Season</label>
            <select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option>
            </select>
          </div>
        </div>
        <label>District / Region</label>
        <input value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} placeholder="e.g. Hyderabad, Pune, Ludhiana" />
        <div className="form-row">
          <div>
            <label>Water Availability</label>
            <select value={form.waterAvailability} onChange={e => setForm({ ...form, waterAvailability: e.target.value })}>
              <option>High (Canal/Borewell)</option><option>Medium</option><option>Low (Rain-fed)</option>
            </select>
          </div>
          <div>
            <label>Budget Range</label>
            <select value={form.budgetRange} onChange={e => setForm({ ...form, budgetRange: e.target.value })}>
              <option>Low (Under 50K)</option><option>Medium (50K-1L)</option><option>High (Above 1L)</option>
            </select>
          </div>
        </div>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.soilType || !form.district}>
          {loading ? 'Analyzing...' : '🌱 Get AI Recommendations'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const SoilTab = () => {
  const [form, setForm] = useState({ ph: '', nitrogen: '', phosphorus: '', potassium: '', organicMatter: '', soilType: '', targetCrop: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/soil-analysis`, { ...form, ph: +form.ph, nitrogen: +form.nitrogen, phosphorus: +form.phosphorus, potassium: +form.potassium, organicMatter: +form.organicMatter });
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>🧪 AI Soil Health Advisor</h3>
      <p className="tab-desc">Enter your soil test report values and get AI-powered fertilizer and crop recommendations.</p>
      <div className="ai-form">
        <div className="form-row three">
          <div><label>pH Level</label><input type="number" step="0.1" value={form.ph} onChange={e => setForm({ ...form, ph: e.target.value })} placeholder="6.5" /></div>
          <div><label>Nitrogen (mg/kg)</label><input type="number" value={form.nitrogen} onChange={e => setForm({ ...form, nitrogen: e.target.value })} placeholder="50" /></div>
          <div><label>Phosphorus (mg/kg)</label><input type="number" value={form.phosphorus} onChange={e => setForm({ ...form, phosphorus: e.target.value })} placeholder="25" /></div>
        </div>
        <div className="form-row three">
          <div><label>Potassium (mg/kg)</label><input type="number" value={form.potassium} onChange={e => setForm({ ...form, potassium: e.target.value })} placeholder="110" /></div>
          <div><label>Organic Matter (%)</label><input type="number" step="0.1" value={form.organicMatter} onChange={e => setForm({ ...form, organicMatter: e.target.value })} placeholder="3.5" /></div>
          <div><label>Soil Type</label>
            <select value={form.soilType} onChange={e => setForm({ ...form, soilType: e.target.value })}>
              <option value="">Select</option>
              <option>Clay</option><option>Sandy</option><option>Loam</option><option>Sandy Loam</option><option>Clay Loam</option>
            </select>
          </div>
        </div>
        <label>Target Crop (optional)</label>
        <input value={form.targetCrop} onChange={e => setForm({ ...form, targetCrop: e.target.value })} placeholder="e.g. Rice, Wheat, Cotton" />
        <button className="ai-btn" onClick={submit} disabled={loading || !form.ph}>
          {loading ? 'Analyzing soil...' : '🧪 Analyze with AI'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const IrrigationTab = () => {
  const [form, setForm] = useState({ cropName: '', growthStage: 'Vegetative', soilType: '', temperature: '', humidity: '', rainfall: '', irrigationMethod: 'Drip' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/irrigation-advice`, { ...form, temperature: +form.temperature, humidity: +form.humidity, rainfall: +form.rainfall });
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>💧 AI Smart Irrigation Advisor</h3>
      <p className="tab-desc">Get AI-powered irrigation schedules tailored to your crop and weather conditions.</p>
      <div className="ai-form">
        <div className="form-row">
          <div><label>Crop Name</label><input value={form.cropName} onChange={e => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Rice" /></div>
          <div><label>Growth Stage</label>
            <select value={form.growthStage} onChange={e => setForm({ ...form, growthStage: e.target.value })}>
              <option>Germination</option><option>Vegetative</option><option>Flowering</option><option>Fruiting</option><option>Maturity</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div><label>Soil Type</label><input value={form.soilType} onChange={e => setForm({ ...form, soilType: e.target.value })} placeholder="e.g. Clay Loam" /></div>
          <div><label>Irrigation Method</label>
            <select value={form.irrigationMethod} onChange={e => setForm({ ...form, irrigationMethod: e.target.value })}>
              <option>Drip</option><option>Sprinkler</option><option>Flood</option><option>Furrow</option><option>Rain-fed</option>
            </select>
          </div>
        </div>
        <div className="form-row three">
          <div><label>Temperature (°C)</label><input type="number" value={form.temperature} onChange={e => setForm({ ...form, temperature: e.target.value })} placeholder="30" /></div>
          <div><label>Humidity (%)</label><input type="number" value={form.humidity} onChange={e => setForm({ ...form, humidity: e.target.value })} placeholder="70" /></div>
          <div><label>Rainfall (mm)</label><input type="number" value={form.rainfall} onChange={e => setForm({ ...form, rainfall: e.target.value })} placeholder="0" /></div>
        </div>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.cropName}>
          {loading ? 'Calculating...' : '💧 Get Irrigation Advice'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const MarketTab = () => {
  const [form, setForm] = useState({ cropName: '', currentPrice: '', district: '', season: 'Kharif' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/market-insights`, { ...form, currentPrice: +form.currentPrice });
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>📈 AI Market Price Insights</h3>
      <p className="tab-desc">Get AI-powered market trend analysis and optimal selling strategy for your crops.</p>
      <div className="ai-form">
        <div className="form-row">
          <div><label>Crop Name</label><input value={form.cropName} onChange={e => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Tomato, Rice, Cotton" /></div>
          <div><label>Current Price (Rs/quintal)</label><input type="number" value={form.currentPrice} onChange={e => setForm({ ...form, currentPrice: e.target.value })} placeholder="2500" /></div>
        </div>
        <div className="form-row">
          <div><label>District / Market</label><input value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} placeholder="e.g. Hyderabad, APMC Mumbai" /></div>
          <div><label>Season</label>
            <select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option>
            </select>
          </div>
        </div>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.cropName || !form.currentPrice}>
          {loading ? 'Analyzing market...' : '📈 Get Market Insights'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const WeatherTab = () => {
  const [form, setForm] = useState({ district: '', temperature: '', humidity: '', rainfall: '', weatherCondition: 'Clear', season: 'Kharif' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/weather-advisory`, { ...form, temperature: +form.temperature, humidity: +form.humidity, rainfall: +form.rainfall });
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>🌤️ AI Weather Advisory</h3>
      <p className="tab-desc">Get smart farming advisories based on current weather conditions in your area.</p>
      <div className="ai-form">
        <div className="form-row">
          <div><label>District</label><input value={form.district} onChange={e => setForm({ ...form, district: e.target.value })} placeholder="e.g. Warangal" /></div>
          <div><label>Weather Condition</label>
            <select value={form.weatherCondition} onChange={e => setForm({ ...form, weatherCondition: e.target.value })}>
              <option>Clear</option><option>Cloudy</option><option>Rainy</option><option>Stormy</option><option>Foggy</option><option>Heatwave</option>
            </select>
          </div>
        </div>
        <div className="form-row three">
          <div><label>Temperature (°C)</label><input type="number" value={form.temperature} onChange={e => setForm({ ...form, temperature: e.target.value })} placeholder="32" /></div>
          <div><label>Humidity (%)</label><input type="number" value={form.humidity} onChange={e => setForm({ ...form, humidity: e.target.value })} placeholder="65" /></div>
          <div><label>Rainfall (mm)</label><input type="number" value={form.rainfall} onChange={e => setForm({ ...form, rainfall: e.target.value })} placeholder="0" /></div>
        </div>
        <label>Season</label>
        <select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })}>
          <option>Kharif</option><option>Rabi</option><option>Zaid</option>
        </select>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.district}>
          {loading ? 'Generating advisory...' : '🌤️ Get Weather Advisory'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const PestTab = () => {
  const [form, setForm] = useState({ cropName: '', growthStage: 'Vegetative', temperature: '', humidity: '', recentWeather: 'Clear', region: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/pest-prediction`, { ...form, temperature: +form.temperature, humidity: +form.humidity });
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>🐛 AI Pest Risk Predictor</h3>
      <p className="tab-desc">Predict pest outbreaks before they happen and get preventive action plans.</p>
      <div className="ai-form">
        <div className="form-row">
          <div><label>Crop Name</label><input value={form.cropName} onChange={e => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Cotton, Tomato" /></div>
          <div><label>Growth Stage</label>
            <select value={form.growthStage} onChange={e => setForm({ ...form, growthStage: e.target.value })}>
              <option>Germination</option><option>Vegetative</option><option>Flowering</option><option>Fruiting</option><option>Maturity</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div><label>Region / District</label><input value={form.region} onChange={e => setForm({ ...form, region: e.target.value })} placeholder="e.g. Vidarbha, Telangana" /></div>
          <div><label>Recent Weather</label>
            <select value={form.recentWeather} onChange={e => setForm({ ...form, recentWeather: e.target.value })}>
              <option>Clear</option><option>Humid</option><option>Rainy</option><option>Hot & Dry</option><option>Foggy</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div><label>Temperature (°C)</label><input type="number" value={form.temperature} onChange={e => setForm({ ...form, temperature: e.target.value })} placeholder="35" /></div>
          <div><label>Humidity (%)</label><input type="number" value={form.humidity} onChange={e => setForm({ ...form, humidity: e.target.value })} placeholder="80" /></div>
        </div>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.cropName}>
          {loading ? 'Predicting risks...' : '🐛 Predict Pest Risks'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const YieldTab = () => {
  const [form, setForm] = useState({ cropName: '', variety: '', areaAcres: '', soilHealth: 'Good', irrigationType: 'Drip', season: 'Kharif', fertilizerUsed: '' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/yield-prediction`, { ...form, areaAcres: +form.areaAcres });
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>📊 AI Yield Predictor</h3>
      <p className="tab-desc">Estimate your crop yield before harvest and get optimization tips to improve it.</p>
      <div className="ai-form">
        <div className="form-row">
          <div><label>Crop Name</label><input value={form.cropName} onChange={e => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Wheat" /></div>
          <div><label>Variety</label><input value={form.variety} onChange={e => setForm({ ...form, variety: e.target.value })} placeholder="e.g. HD-2967" /></div>
        </div>
        <div className="form-row">
          <div><label>Area (Acres)</label><input type="number" step="0.5" value={form.areaAcres} onChange={e => setForm({ ...form, areaAcres: e.target.value })} placeholder="5" /></div>
          <div><label>Season</label>
            <select value={form.season} onChange={e => setForm({ ...form, season: e.target.value })}>
              <option>Kharif</option><option>Rabi</option><option>Zaid</option>
            </select>
          </div>
        </div>
        <div className="form-row">
          <div><label>Soil Health</label>
            <select value={form.soilHealth} onChange={e => setForm({ ...form, soilHealth: e.target.value })}>
              <option>Excellent</option><option>Good</option><option>Fair</option><option>Poor</option>
            </select>
          </div>
          <div><label>Irrigation Type</label>
            <select value={form.irrigationType} onChange={e => setForm({ ...form, irrigationType: e.target.value })}>
              <option>Drip</option><option>Sprinkler</option><option>Flood</option><option>Rain-fed</option>
            </select>
          </div>
        </div>
        <label>Fertilizer Used</label>
        <input value={form.fertilizerUsed} onChange={e => setForm({ ...form, fertilizerUsed: e.target.value })} placeholder="e.g. Urea + DAP, Organic compost" />
        <button className="ai-btn" onClick={submit} disabled={loading || !form.cropName || !form.areaAcres}>
          {loading ? 'Predicting yield...' : '📊 Predict Yield'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const SchemesTab = () => {
  const [form, setForm] = useState({ state: '', cropName: '', landHoldingAcres: '', farmerCategory: 'Small Farmer (< 2 hectares)' });
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    setLoading(true); setResult(null);
    try {
      const res = await axios.post(`${API}/govt-schemes`, form);
      setResult(res.data.result);
    } catch { setResult('Error calling AI service.'); }
    setLoading(false);
  };

  return (
    <div className="ai-tab-content">
      <h3>🏛️ AI Government Schemes Advisor</h3>
      <p className="tab-desc">Find all applicable government schemes, subsidies and grants you are eligible for.</p>
      <div className="ai-form">
        <div className="form-row">
          <div><label>State</label><input value={form.state} onChange={e => setForm({ ...form, state: e.target.value })} placeholder="e.g. Telangana, Maharashtra" /></div>
          <div><label>Main Crop</label><input value={form.cropName} onChange={e => setForm({ ...form, cropName: e.target.value })} placeholder="e.g. Cotton, Rice" /></div>
        </div>
        <div className="form-row">
          <div><label>Land Holding (Acres)</label><input type="number" value={form.landHoldingAcres} onChange={e => setForm({ ...form, landHoldingAcres: e.target.value })} placeholder="5" /></div>
          <div><label>Farmer Category</label>
            <select value={form.farmerCategory} onChange={e => setForm({ ...form, farmerCategory: e.target.value })}>
              <option>Marginal Farmer ({"<"} 1 hectare)</option>
              <option>Small Farmer ({"<"} 2 hectares)</option>
              <option>Medium Farmer (2-10 hectares)</option>
              <option>Large Farmer ({">"} 10 hectares)</option>
              <option>Tenant Farmer</option>
              <option>Women Farmer</option>
            </select>
          </div>
        </div>
        <button className="ai-btn" onClick={submit} disabled={loading || !form.state || !form.cropName}>
          {loading ? 'Finding schemes...' : '🏛️ Find Schemes for Me'}
        </button>
      </div>
      {loading && <Loader />}
      {result && <div className="ai-result">{renderJson(result)}</div>}
    </div>
  );
};

const tabComponents = {
  disease: DiseaseTab, crops: CropsTab, soil: SoilTab, irrigation: IrrigationTab,
  market: MarketTab, weather: WeatherTab, pest: PestTab, yield: YieldTab, schemes: SchemesTab,
};

const AiHubPage = () => {
  const [activeTab, setActiveTab] = useState('disease');
  const ActiveComponent = tabComponents[activeTab];

  return (
    <div className="ai-hub-page">
      <div className="ai-hub-header">
        <h1>🤖 AI Farming Intelligence Hub</h1>
        <p>Powered by Claude AI — Your smart agricultural assistant</p>
      </div>
      <div className="ai-tab-bar">
        {tabs.map(t => (
          <button
            key={t.id}
            className={`ai-tab-btn ${activeTab === t.id ? 'active' : ''}`}
            onClick={() => setActiveTab(t.id)}
          >
            {t.icon} {t.label.split(' ').slice(1).join(' ')}
          </button>
        ))}
      </div>
      <div className="ai-tab-panel">
        <ActiveComponent />
      </div>
    </div>
  );
};

export default AiHubPage;
