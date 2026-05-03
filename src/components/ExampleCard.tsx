import React from 'react';

interface ExampleCardProps {
  example: string;
}

export const ExampleCard: React.FC<ExampleCardProps> = ({ example }) => (
  <div className="glass-card p-8 bg-slate-900/50 border border-white/5 rounded-3xl h-full shadow-2xl relative overflow-hidden group flex flex-col justify-center">
    <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity text-5xl">💡</div>
    <div className="text-blue-500 font-black uppercase text-[10px] tracking-widest mb-2 opacity-70">Practical Case Application</div>
    <div className="overflow-y-auto scrollbar-hide">
      <p className="text-slate-200 text-lg md:text-xl font-bold leading-tight tracking-tight">{example}</p>
    </div>
  </div>
);
