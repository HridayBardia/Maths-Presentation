import React from 'react';

interface ProgressBarProps {
  current: number;
  total: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total }) => (
  <div className="fixed top-0 left-0 w-full h-1 bg-slate-900 z-50">
    <div 
      className="h-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.8)] transition-all duration-1000 ease-out" 
      style={{ width: `${((current + 1) / total) * 100}%` }}
    ></div>
  </div>
);
