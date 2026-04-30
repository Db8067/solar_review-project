import { useState, useEffect } from 'react';
import { Sun, CloudRain, ThermometerSun, Zap, Loader2, CloudLightning } from 'lucide-react';
import SolarChart from './components/Chart';
import { historicalDatabase, aiForecastDatabase } from './database';

function App() {
  const [activeTab, setActiveTab] = useState('current'); // 'database', 'current', 'future'
  const [historical, setHistorical] = useState([]);
  const [forecast, setForecast] = useState([]);
  const [loading, setLoading] = useState(true);
  const [predicting, setPredicting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    setLoading(true);
    try {
      // Load both databases instantly so they are never empty
      setHistorical(historicalDatabase);
      setForecast(aiForecastDatabase);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePredict = async () => {
    setPredicting(true);
    try {
      // Simulate AI generation delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      setForecast(aiForecastDatabase);
      setActiveTab('future'); // Auto-switch to future tab on generation
    } catch (err) {
      setError(err.message);
    } finally {
      setPredicting(false);
    }
  };

  const currentStatus = historical.length > 0 ? historical[historical.length - 1] : null;

  return (
    <div className="min-h-screen p-6 md:p-10 font-sans">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-4xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-amber-300">
              Nexus Solar Predictor
            </h1>
            <p className="text-slate-400 mt-2">Machine Learning-powered weather & solar light intensity forecasting</p>
          </div>

          <button
            onClick={handlePredict}
            disabled={predicting}
            className={`
              glass-panel flex items-center gap-2 px-6 py-3 rounded-xl font-medium
              transition-all duration-300 hover:scale-105 hover:bg-white/10
              ${predicting ? 'opacity-70 cursor-not-allowed' : 'hover:shadow-[0_0_20px_rgba(251,191,36,0.3)]'}
            `}
          >
            {predicting ? <Loader2 className="w-5 h-5 animate-spin text-amber-400" /> : <Zap className="w-5 h-5 text-amber-400" />}
            {predicting ? 'AI Analyzing...' : 'Generate AI Forecast'}
          </button>
        </header>

        {error && (
          <div className="bg-red-500/20 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl flex items-center gap-3">
            <CloudLightning className="w-6 h-6 shrink-0" />
            <p>{error}</p>
          </div>
        )}

        {/* Top Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 transform transition-transform hover:-translate-y-1">
            <div className="p-3 bg-blue-500/20 rounded-lg">
              <ThermometerSun className="w-7 h-7 text-blue-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">Last Known Temp</p>
              <p className="text-3xl font-bold mt-1 text-slate-100">
                {currentStatus ? `${currentStatus.temperature.toFixed(1)}°C` : '--'}
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 transform transition-transform hover:-translate-y-1">
            <div className="p-3 bg-slate-500/20 rounded-lg">
              <CloudRain className="w-7 h-7 text-slate-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">Cloud Cover</p>
              <p className="text-3xl font-bold mt-1 text-slate-100">
                {currentStatus ? `${currentStatus.cloud_cover}%` : '--'}
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 transform transition-transform hover:-translate-y-1">
            <div className="p-3 bg-amber-500/20 rounded-lg">
              <Sun className="w-7 h-7 text-amber-400" />
            </div>
            <div>
              <p className="text-slate-400 text-sm font-medium">Latest Intensity</p>
              <p className="text-3xl font-bold mt-1 text-slate-100">
                {currentStatus ? `${Math.round(currentStatus.solar_intensity_actual || 0)}` : '--'} <span className="text-sm font-normal text-slate-400">W/m²</span>
              </p>
            </div>
          </div>

          <div className="glass-panel p-6 rounded-2xl flex items-start gap-4 transform transition-transform hover:-translate-y-1 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
            <div className="p-3 bg-emerald-500/20 rounded-lg z-10">
              <Zap className="w-7 h-7 text-emerald-400" />
            </div>
            <div className="z-10">
              <p className="text-slate-400 text-sm font-medium">AI Status</p>
              <p className="text-2xl font-bold mt-1 text-emerald-400">
                {forecast.length > 0 ? "Active Predictor" : "Awaiting Data"}
              </p>
            </div>
          </div>
        </div>

        {/* Main Chart Section */}
        <main className="glass-panel rounded-2xl p-6 lg:p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-slate-200">System Views</h2>
            <div className="flex bg-slate-800/50 rounded-lg p-1">
              <button
                onClick={() => setActiveTab('database')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'database' ? 'bg-blue-500/20 text-blue-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                1. Training Database
              </button>
              <button
                onClick={() => setActiveTab('current')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'current' ? 'bg-amber-500/20 text-amber-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                2. Past/Current Scenario
              </button>
              <button
                onClick={() => setActiveTab('future')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${activeTab === 'future' ? 'bg-emerald-500/20 text-emerald-400' : 'text-slate-400 hover:text-slate-200'}`}
              >
                3. Future Predictions
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center h-[400px] text-slate-400">
              <Loader2 className="w-10 h-10 animate-spin mb-4 text-blue-500" />
              <p>Fetching satellite weather intel...</p>
            </div>
          ) : (
            <div className="mt-6">
              {activeTab === 'database' && (
                <div className="overflow-x-auto h-[400px] overflow-y-auto w-full custom-scrollbar">
                  <table className="w-full text-sm text-left text-slate-300">
                    <thead className="text-xs text-slate-400 uppercase bg-slate-800/80 sticky top-0 shadow-md">
                      <tr>
                        <th className="px-6 py-3">Timestamp</th>
                        <th className="px-6 py-3">Temp (°C)</th>
                        <th className="px-6 py-3">Humidity (%)</th>
                        <th className="px-6 py-3">Cloud (%)</th>
                        <th className="px-6 py-3">Intensity (W/m²)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {historical.map((row, i) => (
                        <tr key={i} className="border-b border-slate-700/50 hover:bg-slate-800/30">
                          <td className="px-6 py-4">{new Date(row.timestamp).toLocaleString()}</td>
                          <td className="px-6 py-4">{row.temperature.toFixed(1)}</td>
                          <td className="px-6 py-4">{row.humidity}</td>
                          <td className="px-6 py-4">{row.cloud_cover}</td>
                          <td className="px-6 py-4 font-bold text-amber-400">{Math.round(row.solar_intensity_actual || row.solar_intensity_predicted || 0)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === 'current' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-slate-400">Visualization of the historical dataset up to the current hour.</p>
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>
                      <span className="text-slate-300 font-medium">Historical Actuals</span>
                    </div>
                  </div>
                  <SolarChart historicalData={historical} forecastData={[]} />
                </div>
              )}

              {activeTab === 'future' && (
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <p className="text-sm text-slate-400">AI predictions for the next 72 hours based on recent inputs.</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.6)]"></div>
                        <span className="text-slate-300 font-medium">Recent History</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.6)]"></div>
                        <span className="text-slate-300 font-medium">AI Predictions</span>
                      </div>
                    </div>
                  </div>
                  {/* For future view, we'll only show the last 48 hours of history so the chart isn't too squished */}
                  <SolarChart historicalData={historical.slice(-48)} forecastData={forecast} />
                </div>
              )}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}

export default App
