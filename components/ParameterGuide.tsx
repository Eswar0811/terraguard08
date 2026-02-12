
import React from 'react';
import { Info, Target, AlertTriangle } from 'lucide-react';

const ParameterGuide: React.FC = () => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm">
      <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2 mb-4">
        <Target className="w-4 h-4 text-blue-500" />
        AI Feature Weighting
      </h3>
      
      <div className="space-y-3">
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-500">PRECIPITATION ACCUMULATION</span>
            <span className="text-blue-600">35%</span>
          </div>
          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[35%]" />
          </div>
        </div>
        
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-500">PORE WATER PRESSURE (SOIL)</span>
            <span className="text-blue-600">30%</span>
          </div>
          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[30%]" />
          </div>
        </div>
        
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-500">CRUSTAL TILT GRADIENT</span>
            <span className="text-blue-600">25%</span>
          </div>
          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[25%]" />
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-[10px] font-bold">
            <span className="text-gray-500">SEISMIC VIBRATION NOISE</span>
            <span className="text-blue-600">10%</span>
          </div>
          <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
            <div className="h-full bg-blue-500 w-[10%]" />
          </div>
        </div>
      </div>

      <div className="mt-4 p-3 bg-blue-50/50 rounded-xl border border-blue-100/50 flex gap-2">
        <Info className="w-3 h-3 text-blue-500 shrink-0 mt-0.5" />
        <p className="text-[9px] text-blue-700 leading-tight font-medium">
          The Random Forest ensemble analyzes non-linear correlations between these factors every 3 seconds to predict slope failure.
        </p>
      </div>
    </div>
  );
};

export default ParameterGuide;
