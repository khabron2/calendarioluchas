
import React from 'react';
import { WrestlingEvent, EVENT_COLORS, DEFAULT_COVERS } from '../types';

interface Props {
  event: WrestlingEvent;
  onToggle: () => void;
  onDelete: () => void;
  onPlay: () => void;
}

const EventCard: React.FC<Props> = ({ event, onToggle, onDelete, onPlay }) => {
  const brandColor = EVENT_COLORS[event.type] || 'bg-zinc-600';
  const cover = event.coverUrl || DEFAULT_COVERS[event.type];
  const year = new Date(event.date + 'T00:00:00').getFullYear();

  // Mapeo de logos estilizados (simulando los de la captura)
  const renderLogo = () => {
    if (event.type === 'WWE RAW') {
      return (
        <div className="flex flex-col items-center leading-none scale-90 md:scale-100">
          <span className="text-white font-black text-lg md:text-2xl italic tracking-tighter border-b-2 border-red-600 px-1">RAW</span>
          <span className="text-[10px] text-white font-bold tracking-[0.2em] mt-1">IS WAR</span>
        </div>
      );
    }
    if (event.type === 'WWE SmackDown') {
      return (
        <div className="flex flex-col items-center leading-none scale-90 md:scale-100">
          <span className="text-white font-black text-lg md:text-2xl italic tracking-tighter bg-blue-600 px-2 py-0.5">SMACK</span>
          <span className="text-[10px] text-white font-bold tracking-[0.3em] mt-0.5">DOWN</span>
        </div>
      );
    }
    return (
      <span className="text-white font-black text-sm md:text-base uppercase tracking-tighter text-center line-clamp-2">
        {event.name}
      </span>
    );
  };

  return (
    <div 
      className={`group relative aspect-[2/3] w-full rounded-[1.5rem] md:rounded-[2.5rem] overflow-hidden cursor-pointer shadow-2xl transition-all duration-500 hover:scale-105 hover:z-50 ring-offset-4 ring-offset-black ${
        event.watched ? 'opacity-40 grayscale' : 'hover:ring-4 ring-white/20'
      }`}
      onClick={onPlay}
    >
      {/* Background Poster */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${cover})` }}
      />

      {/* Brand Color Overlay (Bottom) */}
      <div className={`absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-${brandColor.split('-')[1]}-900/80 to-transparent z-10`} />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-4 md:p-6 z-20 flex flex-col items-center justify-end space-y-2">
        <div className="w-full flex justify-center drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)] mb-2">
          {renderLogo()}
        </div>
        <span className="text-[10px] md:text-xs text-zinc-400 font-bold tracking-[0.3em] drop-shadow-md">
          {year}
        </span>
      </div>

      {/* Floating Actions */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-30 opacity-0 group-hover:opacity-100 transition-opacity">
        <button 
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
          className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-white hover:text-black transition-all"
        >
          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
        </button>
        <button 
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          className="p-2 bg-black/60 backdrop-blur-md rounded-full text-white hover:bg-red-600 transition-all"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
        </button>
      </div>

      {/* Watched Indicator Overlay */}
      {event.watched && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center pointer-events-none">
          <div className="p-3 bg-red-600 rounded-full shadow-2xl">
            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" /></svg>
          </div>
        </div>
      )}
    </div>
  );
};

export default EventCard;
