import React from 'react';
import { GaugeColor } from '../types';

interface NeonGaugeProps {
  value: number; // 0 to 100
  label: string;
  color: GaugeColor;
  suffix?: string;
}

export const NeonGauge: React.FC<NeonGaugeProps> = ({ value, label, color, suffix = '%' }) => {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  // Determine alert state for flickering effect
  const isCritical = value > 85;
  const flickerClass = isCritical ? 'animate-pulse' : '';

  return (
    <div className={`relative flex flex-col items-center justify-center p-4 border border-[#222] bg-[#0a0a0a] neon-box-${color === GaugeColor.RED ? 'red' : 'amber'} ${flickerClass}`}>
      <div className="relative w-32 h-32">
        {/* Background Circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke="#1a1a1a"
            strokeWidth="8"
            fill="transparent"
          />
          {/* Progress Circle */}
          <circle
            cx="64"
            cy="64"
            r={radius}
            stroke={color}
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="butt"
            className="transition-all duration-1000 ease-out drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]"
          />
        </svg>
        
        {/* Value Text */}
        <div className="absolute inset-0 flex items-center justify-center flex-col">
          <span className={`text-2xl font-bold ${color === GaugeColor.RED ? 'neon-text-red' : 'text-[#ffb000]'}`}>
            {Math.round(value)}{suffix}
          </span>
        </div>
      </div>
      <h3 className="mt-2 text-xs uppercase tracking-widest text-gray-500 font-bold">{label}</h3>
      
      {/* Decorative corners */}
      <div className={`absolute top-0 left-0 w-2 h-2 border-t border-l ${color === GaugeColor.RED ? 'border-[#ff003c]' : 'border-[#ffb000]'}`}></div>
      <div className={`absolute bottom-0 right-0 w-2 h-2 border-b border-r ${color === GaugeColor.RED ? 'border-[#ff003c]' : 'border-[#ffb000]'}`}></div>
    </div>
  );
};
