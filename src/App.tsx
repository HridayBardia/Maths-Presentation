import React, { useState, useEffect } from 'react';
import { slides } from './data/slides';
import { SlideLayout } from './components/SlideLayout';
import { ProgressBar } from './components/ProgressBar';
import { NavigationControls } from './components/NavigationControls';
import './styles/animations.css';

export default function App() {
  const [current, setCurrent] = useState(0);

  // Keyboard navigation
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        setCurrent(prev => Math.min(prev + 1, slides.length - 1));
      }
      if (e.key === 'ArrowLeft') {
        setCurrent(prev => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, []);

  const slide = slides[current];

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans overflow-hidden selection:bg-blue-600/30 relative">
      {/* GLOBAL BACKGROUND ELEMENTS */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[70vw] h-[70vw] bg-blue-900/10 rounded-full blur-[150px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-indigo-900/10 rounded-full blur-[150px] animate-pulse delay-1000"></div>
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.02] mix-blend-overlay"></div>
      </div>

      <ProgressBar current={current} total={slides.length} />

      {/* TOP HEADER BAR */}
      <header className="fixed top-0 left-0 w-full p-4 md:p-8 flex justify-between items-center z-50 bg-[#020617]/80 backdrop-blur-xl border-b border-white/5">
         <div className="flex items-center gap-2 md:gap-4">
            <div className="w-8 h-8 md:w-10 md:h-10 bg-blue-600 rounded-lg md:rounded-xl flex items-center justify-center text-white font-black shadow-2xl shadow-blue-500/30 text-sm md:text-base">Σ</div>
            <div>
               <div className="text-[8px] md:text-[10px] font-black text-slate-100 uppercase tracking-[0.3em]">Module 04</div>
               <div className="text-[6px] md:text-[8px] font-bold text-slate-500 uppercase tracking-widest">Engineering Stats / Vol. 04</div>
            </div>
         </div>
         <NavigationControls 
           current={current} 
           total={slides.length} 
           onPrev={() => setCurrent(p => Math.max(p - 1, 0))}
           onNext={() => setCurrent(p => Math.min(p + 1, slides.length - 1))}
         />
      </header>

      <SlideLayout slide={slide} />
    </div>
  );
}
