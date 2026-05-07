import React from 'react';

interface Visual3DProps {
  type: string;
}

export const Visual3D: React.FC<Visual3DProps> = ({ type }) => {
  const containerClass = "relative w-full h-full flex items-center justify-center perspective-2000";

  switch (type) {
    case 'sigma-cube':
      return (
        <div className={containerClass}>
          <div className="w-48 h-48 bg-gradient-to-br from-blue-500 to-violet-700 rounded-3xl shadow-3xl animate-cube-float flex items-center justify-center text-white text-7xl font-black rotate-y-25 transform-style-3d">
            Σ
            <div className="absolute inset-0 bg-white/10 rounded-3xl blur-2xl -z-10 animate-pulse"></div>
          </div>
          {[...Array(12)].map((_, i) => (
            <div key={i} className="absolute w-1 h-1 bg-blue-400 rounded-full animate-particle" style={{ left: `${Math.random()*100}%`, top: `${Math.random()*100}%`, animationDelay: `${i*0.3}s` }}></div>
          ))}
        </div>
      );
    case 'pop-extraction':
      return (
        <div className={containerClass}>
           <div className="w-64 h-64 border-2 border-white/5 rounded-full flex flex-wrap gap-2 p-12 items-center justify-center opacity-30 animate-slow-spin">
              {[...Array(24)].map((_, i) => <div key={i} className="w-2 h-2 bg-slate-400 rounded-full"></div>)}
           </div>
           <div className="absolute w-24 h-24 bg-blue-500/20 border border-blue-400 rounded-2xl flex flex-wrap gap-2 p-6 animate-float-mid shadow-2xl">
              {[...Array(6)].map((_, i) => <div key={i} className="w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_10px_rgba(96,165,250,0.5)]"></div>)}
           </div>
        </div>
      );
    case 'sphere-comparison':
      return (
        <div className={containerClass + " gap-12"}>
           <div className="w-48 h-48 bg-slate-800 rounded-full shadow-3xl border border-white/5 flex items-center justify-center text-slate-500 font-black text-xs tracking-widest animate-float-slow">POPULATION</div>
           <div className="w-20 h-20 bg-blue-600 rounded-full shadow-2xl border border-blue-400 flex items-center justify-center text-white font-black text-[8px] animate-float-mid">SAMPLE</div>
        </div>
      );
    case 'param-stat-glass':
      return (
        <div className={containerClass + " gap-8"}>
           <div className="w-32 h-44 glass-card bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center shadow-3xl rotate-y-20 animate-float-slow">
              <span className="text-5xl text-blue-400 font-serif">μ</span>
              <span className="text-[10px] font-bold text-slate-500 mt-4 uppercase tracking-widest">Parameter</span>
           </div>
           <div className="w-32 h-44 glass-card bg-blue-600/20 border border-blue-500/30 rounded-2xl flex flex-col items-center justify-center shadow-3xl rotate-y--20 animate-float-mid">
              <span className="text-5xl text-white font-serif">x̄</span>
              <span className="text-[10px] font-bold text-blue-400 mt-4 uppercase tracking-widest">Statistic</span>
           </div>
        </div>
      );
    case 'data-pipeline-3d':
      return (
        <div className={containerClass}>
           <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-slate-800 rounded-lg flex items-center justify-center border border-white/5">n</div>
              <div className="w-16 h-1 bg-slate-700 relative overflow-hidden">
                 <div className="absolute top-0 left-0 h-full w-4 bg-blue-500 animate-flow"></div>
              </div>
              <div className="w-16 h-16 bg-blue-600 rounded-xl shadow-2xl flex items-center justify-center font-bold text-2xl">∑</div>
              <div className="w-16 h-1 bg-slate-700 relative overflow-hidden">
                 <div className="absolute top-0 left-0 h-full w-4 bg-violet-500 animate-flow delay-500"></div>
              </div>
              <div className="w-12 h-12 bg-slate-100 rounded-lg flex items-center justify-center text-slate-900 font-bold">θ</div>
           </div>
        </div>
      );
    case 'four-glass-cards':
      return (
        <div className={containerClass + " grid grid-cols-2 gap-4 p-8"}>
           {['TIME', 'COST', 'ACCESS', 'DECISION'].map((t, i) => (
             <div key={t} className="glass-card bg-white/5 border border-white/10 rounded-2xl p-4 flex items-center gap-4 shadow-xl rotate-x-10 hover:rotate-x-0 transition-all duration-500" style={{ animationDelay: `${i*0.2}s` }}>
                <div className="w-8 h-8 bg-blue-600/20 rounded flex items-center justify-center text-blue-400 text-xs">✓</div>
                <span className="font-bold text-[10px] tracking-widest text-slate-400">{t}</span>
             </div>
           ))}
        </div>
      );
    case 'point-interval-panels':
      return (
        <div className={containerClass + " flex-col gap-8"}>
            <div className="w-full max-w-[256px] p-4 md:p-6 glass-card bg-blue-600/10 border border-blue-500/30 rounded-2xl text-center shadow-3xl rotate-x-20">
               <div className="w-3 h-3 bg-blue-400 rounded-full mx-auto mb-3 shadow-[0_0_15px_rgba(96,165,250,1)] animate-pulse"></div>
               <div className="text-lg md:text-xl font-black text-white">POINT: 72.0</div>
            </div>
            <div className="w-full max-w-[320px] p-4 md:p-6 glass-card bg-white/5 border border-white/10 rounded-2xl text-center shadow-3xl rotate-x-20">
              <div className="w-full h-1 bg-slate-700 rounded-full mb-3 relative overflow-hidden">
                 <div className="absolute left-1/4 right-1/4 h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"></div>
              </div>
              <div className="text-xl font-black text-slate-400">INTERVAL: [68 — 76]</div>
           </div>
        </div>
      );
    case 'formula-machine':
      return (
        <div className={containerClass}>
            <div className="p-6 md:p-10 bg-slate-900 border border-white/5 rounded-[30px] md:rounded-[40px] shadow-3xl relative w-full max-w-[350px]">
               <div className="text-[8px] md:text-[9px] font-black text-blue-500 tracking-[0.5em] mb-4 md:mb-6 uppercase opacity-50">Point Estimator</div>
               <div className="text-2xl md:text-4xl font-serif text-white mb-4 md:mb-6">Σx / n</div>
              <div className="flex gap-4 items-center">
                 <div className="text-slate-500 line-through opacity-50">160, 170, 180</div>
                 <div className="text-blue-400 font-black animate-pulse">→</div>
                 <div className="text-5xl font-black text-blue-500 underline decoration-4 underline-offset-8">170.0</div>
              </div>
           </div>
        </div>
      );
    case 'ci-number-line-3d':
      return (
        <div className={containerClass}>
           <div className="w-3/4 h-1.5 bg-slate-800 rounded-full relative">
              <div className="absolute left-[30%] right-[30%] h-4 -top-1.5 bg-blue-500/20 border-x-2 border-blue-500 shadow-[0_0_30px_rgba(59,130,246,0.4)] flex items-center justify-center">
                 <div className="w-4 h-4 bg-blue-500 rounded-full shadow-[0_0_15px_rgba(59,130,246,1)]"></div>
              </div>
              <div className="absolute left-[30%] -top-8 -translate-x-1/2 text-xs font-black text-slate-500">68.0</div>
              <div className="absolute right-[30%] -top-8 translate-x-1/2 text-xs font-black text-slate-500">76.0</div>
              <div className="absolute left-1/2 top-4 -translate-x-1/2 text-[9px] font-black text-blue-400 tracking-widest uppercase">95% Confidence</div>
           </div>
        </div>
      );
    case 'transform-card':
      return (
        <div className={containerClass}>
           <div className="perspective-2000 w-full flex justify-center gap-12">
              <div className="w-32 h-32 glass-card bg-white/5 border border-white/10 rounded-3xl flex items-center justify-center shadow-3xl rotate-y-30 animate-float-slow">
                 <span className="text-2xl font-serif text-slate-400 tracking-tighter">Σx/n</span>
              </div>
              <div className="text-4xl text-slate-700 flex items-center">→</div>
              <div className="w-32 h-32 glass-card bg-blue-600/80 border border-blue-400/50 rounded-3xl flex items-center justify-center shadow-3xl rotate-y--30 animate-float-mid">
                 <span className="text-3xl font-black text-white">75.4</span>
              </div>
           </div>
        </div>
      );
    case 'property-orbit':
      return (
        <div className={containerClass}>
           <div className="w-32 h-32 bg-blue-600 rounded-[40px] flex items-center justify-center shadow-3xl z-10 font-black text-white">TOOL</div>
           {[...Array(4)].map((_, i) => (
             <div 
               key={i} 
               className="absolute w-24 h-12 glass-card bg-white/5 border border-white/10 rounded-xl flex items-center justify-center text-[8px] font-black tracking-widest text-slate-400"
               style={{ transform: `rotate(${i*90}deg) translate(8rem) rotate(-${i*90}deg)`, animation: `orbit ${8}s linear infinite` }}
             >
               {['UNBIASED', 'CONSISTENT', 'EFFICIENT', 'SUFFICIENT'][i]}
             </div>
           ))}
        </div>
      );
    case 'target-bullseye-3d':
      return (
        <div className={containerClass}>
           <div className="w-48 h-48 rounded-full border-8 border-slate-800 flex items-center justify-center relative shadow-inner rotate-x-45">
              <div className="w-32 h-32 rounded-full border-4 border-slate-800"></div>
              <div className="w-16 h-16 rounded-full bg-blue-600 shadow-2xl flex items-center justify-center">
                 <div className="w-3 h-3 bg-white rounded-full animate-ping"></div>
              </div>
              {[...Array(8)].map((_, i) => {
                const tx = (Math.random() * 20 - 10) + 'px';
                const ty = (Math.random() * 20 - 10) + 'px';
                return (
                  <div key={i} className="absolute w-2 h-2 bg-blue-400 rounded-full" style={{ top: `50%`, left: `50%`, '--tw-translate-x': tx, '--tw-translate-y': ty, animation: `scatter 2s ease-out forwards ${i*0.2}s` } as any}></div>
                );
              })}
           </div>
        </div>
      );
    case 'convergence-graph-3d':
      return (
        <div className={containerClass}>
           <div className="w-full h-48 border-l border-b border-slate-700 relative mx-12 rotate-x-20">
              <svg viewBox="0 0 100 50" className="w-full h-full overflow-visible">
                 <path d="M0,50 Q40,0 100,25" fill="none" stroke="#3b82f6" strokeWidth="2" strokeDasharray="4 2" />
                 <line x1="0" y1="25" x2="100" y2="25" stroke="#fff" strokeWidth="0.5" strokeDasharray="1" opacity="0.2" />
                 <circle cx="100" cy="25" r="3" fill="#3b82f6" className="animate-pulse" />
              </svg>
              <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[8px] font-black text-slate-500 uppercase tracking-widest">n (Sample Size) →</div>
           </div>
        </div>
      );
    case 'efficiency-panels-premium':
      return (
        <div className={containerClass + " gap-12"}>
           <div className="w-36 h-48 glass-card bg-blue-600/5 border border-blue-500/30 rounded-3xl p-6 flex flex-col items-center justify-center rotate-y-20 shadow-3xl">
              <div className="w-full h-20 bg-blue-500/20 rounded-2xl flex items-center justify-center gap-1">
                 {[...Array(4)].map((_, i) => <div key={i} className="w-1.5 h-1.5 bg-blue-400 rounded-full"></div>)}
              </div>
              <span className="text-[9px] font-black text-blue-400 mt-6 tracking-widest uppercase">Efficient</span>
           </div>
           <div className="w-36 h-48 glass-card bg-white/5 border border-white/10 rounded-3xl p-6 flex flex-col items-center justify-center rotate-y--20 shadow-3xl">
              <div className="w-full h-20 bg-slate-800 rounded-2xl flex flex-wrap items-center justify-center gap-2 p-4">
                 {[...Array(12)].map((_, i) => <div key={i} className="w-1 h-1 bg-slate-500 rounded-full"></div>)}
              </div>
              <span className="text-[9px] font-black text-slate-500 mt-6 tracking-widest uppercase">Sufficient</span>
           </div>
        </div>
      );
    case 'final-concept-map':
      return (
        <div className={containerClass}>
           <div className="w-40 h-40 bg-gradient-to-br from-blue-500 to-indigo-700 rounded-[50px] shadow-3xl flex flex-col items-center justify-center text-white p-4">
              <div className="text-4xl mb-2">🎓</div>
              <div className="text-[10px] font-black uppercase tracking-widest">Synthesis</div>
           </div>
           <div className="absolute w-full h-full animate-slow-spin opacity-10">
              <svg viewBox="0 0 100 100" className="w-full h-full"><circle cx="50" cy="50" r="45" fill="none" stroke="white" strokeWidth="0.5" strokeDasharray="2 4" /></svg>
           </div>
        </div>
      );
    default: return null;
  }
};
