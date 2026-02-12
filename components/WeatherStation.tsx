
import React from 'react';
import { Cloud, Thermometer, Wind, Droplets, Sun } from 'lucide-react';

const WeatherStation: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
          <Cloud className="w-4 h-4 text-blue-500" />
          Local Weather Node
        </h3>
        <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded">STABLE</span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl">
          <Thermometer className="w-4 h-4 text-orange-400" />
          <div>
            <p className="text-[10px] text-gray-400 font-bold leading-none">TEMP</p>
            <p className="text-xs font-bold text-gray-700">28.4°C</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl">
          <Wind className="w-4 h-4 text-blue-400" />
          <div>
            <p className="text-[10px] text-gray-400 font-bold leading-none">WIND</p>
            <p className="text-xs font-bold text-gray-700">12 km/h</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl">
          <Droplets className="w-4 h-4 text-cyan-400" />
          <div>
            <p className="text-[10px] text-gray-400 font-bold leading-none">HUMIDITY</p>
            <p className="text-xs font-bold text-gray-700">62%</p>
          </div>
        </div>
        <div className="flex items-center gap-2 p-2 bg-gray-50 rounded-xl">
          <Sun className="w-4 h-4 text-yellow-500" />
          <div>
            <p className="text-[10px] text-gray-400 font-bold leading-none">UV INDEX</p>
            <p className="text-xs font-bold text-gray-700">4.1 (Low)</p>
          </div>
        </div>
      </div>
      
      <p className="mt-4 text-[10px] text-gray-400 font-medium italic text-center">
        Data synced with IMD Coimbatore Station CBE-MET
      </p>
    </div>
  );
};

export default WeatherStation;
