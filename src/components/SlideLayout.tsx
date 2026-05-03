import React from 'react';
import { SlideData } from '../data/slides';
import { Visual3D } from './Visual3D';
import { ExampleCard } from './ExampleCard';
import { SpeakerNote } from './SpeakerNote';

interface SlideLayoutProps {
  slide: SlideData;
}

export const SlideLayout: React.FC<SlideLayoutProps> = ({ slide }) => (
  <div className="w-full h-screen flex flex-col pt-32 pb-12 px-12 lg:px-24 relative z-10 animate-fade-in overflow-hidden">

    {/* HEADER SECTION */}
    <div className="mb-6 space-y-4 flex-shrink-0">
      <h2 className="text-6xl md:text-8xl font-black text-white leading-[1] tracking-tighter">
        {slide.title}
      </h2>
      <p className="text-xl md:text-2xl font-medium text-blue-400 tracking-tight opacity-90 border-l-4 border-blue-600 pl-6 ml-1 py-1">
        {slide.tagline}
      </p>
    </div>

    {/* MIDDLE SECTION: SPLIT GRID */}
    <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-8 min-h-0">
       <div className="space-y-6 overflow-y-auto pr-4 scrollbar-hide">
          <div className="space-y-4">
             {slide.teachingPoints.map((point, i) => (
               <div key={i} className="flex items-center gap-6 group">
                  <div className="w-3 h-3 bg-blue-600 rounded-full flex-shrink-0 group-hover:scale-150 transition-all duration-300 shadow-[0_0_15px_rgba(37,99,235,0.8)]"></div>
                  <p className="text-xl md:text-2xl text-slate-400 font-semibold group-hover:text-white transition-colors duration-300 leading-tight">{point}</p>
               </div>
             ))}
          </div>
       </div>

       <div className="h-full relative glass-card bg-white/[0.03] border border-white/5 rounded-[60px] shadow-3xl p-12 flex items-center justify-center overflow-hidden">
          <Visual3D type={slide.visualType} />
       </div>
    </div>

    {/* BOTTOM SECTION: CONTEXT CARDS */}
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-40 flex-shrink-0 mb-4">
       <ExampleCard example={slide.example} />
       <SpeakerNote note={slide.speakerNote} />
    </div>
  </div>
);
