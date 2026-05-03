import React from 'react';

interface SpeakerNoteProps {
  note: string;
}

export const SpeakerNote: React.FC<SpeakerNoteProps> = ({ note }) => (
  <div className="glass-card p-8 bg-blue-600/10 border border-blue-500/30 rounded-3xl h-full shadow-2xl border-l-8 border-l-blue-500 flex flex-col justify-center">
    <div className="text-blue-400 font-black uppercase text-[10px] tracking-widest mb-2 flex items-center gap-2">
      <span className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span>
      Speaker Direction
    </div>
    <div className="overflow-y-auto scrollbar-hide">
      <p className="text-blue-100 text-base md:text-lg italic leading-relaxed opacity-80 font-medium">"{note}"</p>
    </div>
  </div>
);
