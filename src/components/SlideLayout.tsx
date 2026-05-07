import React from 'react';
import { SlideData } from '../data/slides';
import { Visual3D } from './Visual3D';

interface SlideLayoutProps {
  slide: SlideData;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({ slide }) => (
  <div className="w-full min-h-screen flex flex-col pt-24 md:pt-32 pb-8 px-6 md:px-24 relative z-10 animate-fade-in overflow-y-auto lg:overflow-hidden scroll-smooth">
    
    {/* HEADER SECTION */}
    <div className="mb-6 space-y-2 md:space-y-4 flex-shrink-0">
      <h2 className="text-4xl md:text-8xl font-black text-white leading-[1.1] md:leading-[1] tracking-tighter">
        {slide.title}
      </h2>
      <p className="text-base md:text-2xl font-medium text-blue-400 tracking-tight opacity-90 border-l-4 border-blue-600 pl-4 md:pl-6 ml-1 py-1">
        {slide.tagline}
      </p>
    </div>

    {/* MIDDLE SECTION: SPLIT GRID */}
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-0 pb-8">
       <div className="space-y-6 lg:overflow-y-auto lg:pr-4 scrollbar-hide">
          <div className="space-y-4">
             {slide.teachingPoints.map((point, i) => (
               <div key={i} className="flex items-center gap-4 md:gap-6 group">
                  <div className="w-2 h-2 md:w-3 md:h-3 bg-blue-600 rounded-full flex-shrink-0 group-hover:scale-150 transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.8)]"></div>
                  <p className="text-lg md:text-2xl text-slate-400 font-semibold group-hover:text-white transition-colors duration-300 leading-tight">{point}</p>
               </div>
             ))}
          </div>
       </div>

       <div className="h-[280px] md:h-full relative glass-card bg-white/[0.03] border border-white/5 rounded-[30px] md:rounded-[60px] shadow-3xl p-6 md:p-12 flex items-center justify-center overflow-hidden transform scale-90 md:scale-100 origin-center">
          <Visual3D type={slide.visualType} />
       </div>
    </div>

  </div>
);
