
import React from 'react';
import { RiskLevel } from '../types';

interface RiskGaugeProps {
  probability: number;
  level: RiskLevel;
}

const RiskGauge: React.FC<RiskGaugeProps> = ({ probability, level }) => {
  const percentage = Math.round(probability * 100);

  const getColors = () => {
    switch (level) {
      case RiskLevel.HIGH: return { bg: 'bg-red-500', text: 'text-red-600', ring: 'ring-red-100', border: 'border-red-200' };
      case RiskLevel.MEDIUM: return { bg: 'bg-amber-500', text: 'text-amber-600', ring: 'ring-amber-100', border: 'border-amber-200' };
      default: return { bg: 'bg-emerald-500', text: 'text-emerald-600', ring: 'ring-emerald-100', border: 'border-emerald-200' };
    }
  };

  const colors = getColors();

  return (
    <div className="flex flex-col items-center justify-center p-6 bg-white border border-gray-100 rounded-2xl shadow-sm">
      <h3 className="text-[10px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4">Risk Probability Index</h3>

      <div className={`relative w-40 h-40 rounded-full border-[6px] border-gray-50 flex items-center justify-center`}>
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="72"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            className="text-gray-100"
          />
          <circle
            cx="80"
            cy="80"
            r="72"
            fill="none"
            stroke="currentColor"
            strokeWidth="6"
            strokeDasharray={2 * Math.PI * 72}
            strokeDashoffset={2 * Math.PI * 72 * (1 - probability)}
            strokeLinecap="round"
            className={`${colors.text} transition-all duration-700 ease-out`}
          />
        </svg>

        <div className="text-center z-10">
          <span className={`text-4xl font-black ${colors.text}`}>{percentage}%</span>
          <p className="text-[9px] text-gray-400 font-bold tracking-widest uppercase">Inference</p>
        </div>
      </div>

      <div className={`mt-5 px-5 py-1.5 rounded-full border ${colors.border} ${colors.ring} ring-4 font-black text-[11px] tracking-[0.15em] ${colors.text} uppercase`}>
        {level} RISK
      </div>
    </div>
  );
};

export default RiskGauge;
