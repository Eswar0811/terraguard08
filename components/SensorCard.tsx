
import React from 'react';
import { SENSOR_CONFIG } from '../constants';

interface SensorCardProps {
  id: keyof typeof SENSOR_CONFIG;
  value: number;
}

const SensorCard: React.FC<SensorCardProps> = ({ id, value }) => {
  const config = SENSOR_CONFIG[id];

  return (
    <div className="bg-white p-3.5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all group active:scale-95 cursor-default">
      <div className="flex items-center justify-between mb-2">
        <div className="p-1.5 rounded-lg bg-gray-50 text-gray-500 group-hover:bg-blue-50 group-hover:text-blue-600 transition-colors">
          {config.icon}
        </div>
        <div className="flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
          <span className="text-[8px] font-black text-gray-300 uppercase tracking-widest">LIVE</span>
        </div>
      </div>
      <div className="flex flex-col">
        <span className="text-[10px] text-gray-400 font-bold uppercase tracking-tighter leading-none mb-1">{config.label}</span>
        <div className="flex items-baseline">
          <span className="text-lg font-black text-gray-900 leading-none">{value}</span>
          <span className="ml-1 text-[9px] text-gray-400 font-bold">{config.unit}</span>
        </div>
      </div>
    </div>
  );
};

export default SensorCard;
