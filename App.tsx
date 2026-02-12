
import React, { useState, useEffect, useCallback } from 'react';
import {
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  ShieldAlert, 
  RefreshCw, 
  BarChart3, 
  Radio, 
  FileText, 
  Settings, 
  Info, 
  Activity, 
  LogOut,
  Bell,
  HardDrive,
  Cpu,
  Globe,
  ClipboardList
} from 'lucide-react';
import { SensorData, PredictionResult, RiskLevel, LocationInfo } from './types';
import { predictLandslide, generateRandomSensorData, generateHistory, getModelMetrics } from './services/mlService';
import SensorCard from './components/SensorCard';
import RiskGauge from './components/RiskGauge';
import PerformanceMetrics from './components/PerformanceMetrics';
import Login from './components/Login';
import LocationDetails from './components/LocationDetails';
import WeatherStation from './components/WeatherStation';
import ParameterGuide from './components/ParameterGuide';

const SITE_DATA: LocationInfo = {
  siteName: "Anamalai Hills Station CBE-01",
  region: "Tamil Nadu",
  subRegion: "Valparai Plateau",
  coordinates: "10.3283° N, 76.9558° E",
  elevation: "1,193m AMSL",
  installationDate: "15 JAN 2025",
  geologyType: "Crystalline Gneiss",
  riskClass: "Category-I High Risk Zone"
};

const SYSTEM_LOGS = [
  { id: 1, type: 'INFO', msg: 'System initialized successfully.', time: '08:00:00' },
  { id: 2, type: 'SYNC', msg: 'Cloud database synchronized.', time: '08:15:22' },
  { id: 3, type: 'CALIBRATION', msg: 'Sensor Node 04 calibrated.', time: '09:45:01' },
  { id: 4, type: 'NETWORK', msg: 'Redundant Uplink Active.', time: '10:12:44' },
];

const App: React.FC = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentData, setCurrentData] = useState<SensorData>(generateRandomSensorData());
  const [prediction, setPrediction] = useState<PredictionResult>(predictLandslide(currentData));
  const [history, setHistory] = useState<SensorData[]>(generateHistory(20));
  const [isSimulationRunning, setIsSimulationRunning] = useState(true);
  const [lastModelUpdate, setLastModelUpdate] = useState<string>(new Date().toLocaleTimeString());

  const updateSimulation = useCallback(() => {
    const newData = generateRandomSensorData();
    const newPrediction = predictLandslide(newData);
    setCurrentData(newData);
    setPrediction(newPrediction);
    setHistory(prev => [...prev.slice(-19), newData]);
  }, []);

  useEffect(() => {
    let interval: number;
    if (isLoggedIn && isSimulationRunning) {
      interval = window.setInterval(updateSimulation, 3000);
    }
    return () => clearInterval(interval);
  }, [isLoggedIn, isSimulationRunning, updateSimulation]);

  const handleManualRefresh = () => {
    updateSimulation();
    setLastModelUpdate(new Date().toLocaleTimeString());
  };

  const handleLogout = () => setIsLoggedIn(false);

  if (!isLoggedIn) return <Login onLogin={() => setIsLoggedIn(true)} />;

  return (
    <div className="h-screen bg-white text-gray-900 selection:bg-blue-100 flex flex-col overflow-hidden antialiased">
      {/* Header - Fixed Height */}
      <nav className="h-16 shrink-0 bg-white border-b border-gray-100 px-6 flex items-center justify-between z-50">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black shadow-lg shadow-blue-100">T</div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-gray-900 leading-none">
              Terra<span className="text-blue-600">Guard</span> AI
            </h1>
            <p className="text-[9px] text-gray-400 font-bold uppercase tracking-widest mt-0.5">Coimbatore Station Alpha</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="hidden md:flex items-center gap-4 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
            <div className="flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span className="text-[10px] font-bold text-gray-600">WESTERN GHATS</span>
            </div>
            <div className="w-px h-3 bg-gray-200"></div>
            <div className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5 text-emerald-500 animate-pulse" />
              <span className="text-[10px] font-bold text-emerald-600 uppercase">RT-Active</span>
            </div>
          </div>
          
          <div className="flex items-center gap-1">
            <button onClick={handleManualRefresh} className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-all"><RefreshCw className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-all relative"><Bell className="w-4 h-4" /><div className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></div></button>
            <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 transition-all"><Settings className="w-4 h-4" /></button>
          </div>
          
          <div className="h-6 w-px bg-gray-100 mx-1"></div>
          
          <button onClick={handleLogout} className="px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-black transition-all text-[10px] font-bold uppercase tracking-widest">Sign Out</button>
        </div>
      </nav>

      {/* Main Container - Flexible Height with Overflow Hidden */}
      <main className="flex-1 overflow-hidden p-4 bg-gray-50/30">
        <div className="h-full max-w-[1600px] mx-auto grid grid-cols-12 gap-4">
          
          {/* Column 1: Station Context (Left) */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4 overflow-y-auto pr-1">
            <LocationDetails location={SITE_DATA} />
            <WeatherStation />
            <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm grow min-h-[150px]">
              <div className="flex items-center gap-2 mb-4">
                <ClipboardList className="w-4 h-4 text-blue-600" />
                <h3 className="text-sm font-bold">Node Event Logs</h3>
              </div>
              <div className="space-y-2">
                {SYSTEM_LOGS.map(log => (
                  <div key={log.id} className="text-[10px] flex flex-col p-2 bg-gray-50 rounded-lg border border-transparent hover:border-blue-100 transition-all">
                    <div className="flex justify-between items-center mb-0.5">
                      <span className="font-black text-blue-600 uppercase tracking-tighter">{log.type}</span>
                      <span className="text-gray-400 font-mono">{log.time}</span>
                    </div>
                    <p className="font-semibold text-gray-600 line-clamp-1">{log.msg}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Column 2: Core Analytics (Center) */}
          <div className="col-span-12 lg:col-span-6 flex flex-col gap-4">
            {/* Top Stats Banner */}
            <div className="grid grid-cols-5 gap-3">
              <SensorCard id="soilMoistureSurface" value={currentData.soilMoistureSurface} />
              <SensorCard id="soilMoistureMid" value={currentData.soilMoistureMid} />
              <SensorCard id="rainfall" value={currentData.rainfall} />
              <SensorCard id="tiltAngle" value={currentData.tiltAngle} />
              <SensorCard id="vibration" value={currentData.vibration} />
            </div>

            {/* Stability Graph */}
            <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm flex flex-col grow min-h-0">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-md font-bold flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-blue-600" />
                    Hydrological Stability Gradient
                  </h3>
                  <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mt-1">Valparai Plateau - Real-time Analysis</p>
                </div>
                <div className="flex bg-gray-50 p-1 rounded-lg">
                  <span className="text-[9px] font-black px-3 py-1 bg-white text-blue-600 rounded shadow-sm">LIVE FEED</span>
                </div>
              </div>
              <div className="flex-1 min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={history}>
                    <defs>
                      <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15}/><stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                    <XAxis dataKey="timestamp" hide />
                    <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10, fill: '#94a3b8', fontWeight: 700}} />
                    <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 8px 16px rgba(0,0,0,0.04)', fontSize: '10px' }} />
                    <Area type="monotone" dataKey="soilMoistureSurface" stroke="#3b82f6" strokeWidth={3} fillOpacity={1} fill="url(#colorMoisture)" animationDuration={1000} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Diagnostic Footer Banner */}
            <div className="bg-gray-900 rounded-2xl p-4 flex items-center justify-between text-white shrink-0">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-blue-600 rounded-lg"><Cpu className="w-4 h-4" /></div>
                <div>
                  <p className="text-[9px] text-blue-300 font-black uppercase tracking-widest">Engine Status</p>
                  <p className="text-xs font-bold">Neural Core: Optimal (Load 12%)</p>
                </div>
              </div>
              <div className="h-8 w-px bg-white/10"></div>
              <div className="flex items-center gap-4">
                <div className="p-2 bg-gray-800 rounded-lg"><HardDrive className="w-4 h-4" /></div>
                <div>
                  <p className="text-[9px] text-gray-500 font-black uppercase tracking-widest">Data Buffer</p>
                  <p className="text-xs font-bold">92.4GB Available</p>
                </div>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-xl border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className="text-[10px] font-bold">UPTIME: 142h 12m</span>
              </div>
            </div>
          </div>

          {/* Column 3: Intelligence Output (Right) */}
          <div className="col-span-12 lg:col-span-3 flex flex-col gap-4 overflow-y-auto pr-1">
            <div className="shrink-0"><RiskGauge probability={prediction.probability} level={prediction.level} /></div>
            <ParameterGuide />
            <div className="grow"><PerformanceMetrics metrics={getModelMetrics()} /></div>
          </div>
        </div>
      </main>

      {/* Mini Footer - Fixed */}
      <footer className="h-8 bg-white border-t border-gray-100 flex items-center justify-between px-6 shrink-0">
        <p className="text-[8px] font-bold text-gray-400 uppercase tracking-[0.2em]">© 2025 TerraGuard CBE-Alpha Node • Secured Satellite Link Active</p>
        <div className="flex gap-4">
          <span className="text-[8px] font-bold text-gray-400 uppercase hover:text-blue-500 cursor-pointer transition-colors">Documentation</span>
          <span className="text-[8px] font-bold text-gray-400 uppercase hover:text-blue-500 cursor-pointer transition-colors">API Logs</span>
        </div>
      </footer>
    </div>
  );
};

export default App;
