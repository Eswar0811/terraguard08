
import React from 'react';
import { ModelMetrics } from '../types';
import { ShieldCheck } from 'lucide-react';

interface PerformanceMetricsProps {
  metrics: ModelMetrics;
}

const PerformanceMetrics: React.FC<PerformanceMetricsProps> = ({ metrics }) => {
  return (
    <div className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-gray-900 flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-500" />
          Model Metrics
        </h3>
        <span className="text-[9px] font-black text-gray-400">RF-ENT-V3</span>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">Accuracy</p>
          <p className="text-lg font-black text-gray-900 leading-none">{(metrics.accuracy * 100).toFixed(1)}%</p>
        </div>
        <div className="p-3 bg-gray-50 rounded-xl border border-gray-100">
          <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest mb-1">F1-Score</p>
          <p className="text-lg font-black text-gray-900 leading-none">{metrics.f1.toFixed(3)}</p>
        </div>
      </div>

      <div className="grow">
        <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-2">Inference Distribution</p>
        <div className="grid grid-cols-2 gap-px bg-gray-100 border border-gray-100 rounded-xl overflow-hidden shadow-inner">
          <div className="bg-white p-3 text-center">
            <span className="block text-[8px] font-black text-gray-300 uppercase">T-NEG</span>
            <span className="text-sm font-black text-gray-800">{metrics.confusionMatrix[0][0]}</span>
          </div>
          <div className="bg-white p-3 text-center">
            <span className="block text-[8px] font-black text-gray-300 uppercase">F-POS</span>
            <span className="text-sm font-black text-red-500">{metrics.confusionMatrix[0][1]}</span>
          </div>
          <div className="bg-white p-3 text-center">
            <span className="block text-[8px] font-black text-gray-300 uppercase">F-NEG</span>
            <span className="text-sm font-black text-orange-500">{metrics.confusionMatrix[1][0]}</span>
          </div>
          <div className="bg-white p-3 text-center">
            <span className="block text-[8px] font-black text-gray-300 uppercase">T-POS</span>
            <span className="text-sm font-black text-emerald-600">{metrics.confusionMatrix[1][1]}</span>
          </div>
        </div>
      </div>

      <p className="mt-4 text-[9px] text-gray-400 font-medium leading-tight">
        * Model self-corrects using back-propagation on detected geological micro-movements.
      </p>
    </div>
  );
};

export default PerformanceMetrics;
