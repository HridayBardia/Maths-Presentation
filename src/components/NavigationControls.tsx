import React from 'react';

interface NavigationControlsProps {
  onPrev: () => void;
  onNext: () => void;
  current: number;
  total: number;
}

export const NavigationControls: React.FC<NavigationControlsProps> = ({ onPrev, onNext, current, total }) => (
  <div className="flex gap-4 items-center">
    <button 
      onClick={onPrev}
      disabled={current === 0}
      className="w-12 h-12 rounded-xl bg-slate-900 border border-white/5 flex items-center justify-center text-lg hover:bg-slate-800 transition-all disabled:opacity-20 shadow-xl"
    >
      ←
    </button>
    <div className="text-[9px] font-black bg-slate-900 border border-white/5 px-4 py-2.5 rounded-full text-slate-500 tracking-[0.2em] shadow-inner">
      {String(current + 1).padStart(2, '0')} / {total}
    </div>
    <button 
      onClick={onNext}
      disabled={current === total - 1}
      className="w-40 h-12 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20 disabled:opacity-20"
    >
      Next Slide →
    </button>
  </div>
);
