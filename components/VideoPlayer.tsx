
import React, { useEffect } from 'react';
import { WrestlingEvent } from '../types';

interface Props {
  event: WrestlingEvent;
  onClose: () => void;
}

const VideoPlayer: React.FC<Props> = ({ event, onClose }) => {
  const getEmbedUrl = (url: string) => {
    if (url.includes('videoembed')) return url;
    
    const match = url.match(/ok\.ru\/video\/(\d+)/);
    if (match && match[1]) {
      return `https://ok.ru/videoembed/${match[1]}?nochat=1&autoplay=1`;
    }
    
    return url;
  };

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [onClose]);

  const embedUrl = getEmbedUrl(event.url);

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col animate-in fade-in duration-300">
      {/* Header del reproductor */}
      <div className="p-4 md:p-6 flex items-center justify-between bg-gradient-to-b from-black/80 to-transparent absolute top-0 left-0 right-0 z-10 transition-opacity opacity-0 hover:opacity-100 focus-within:opacity-100">
        <div className="flex items-center gap-4">
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-800 rounded-full text-white transition-colors"
          >
            <svg className="w-8 h-8 md:w-10 md:h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          </button>
          <div>
            <h2 className="text-xl md:text-2xl font-black text-white uppercase tracking-tighter">{event.name}</h2>
            <p className="text-zinc-400 text-xs md:text-sm font-bold uppercase tracking-widest">{event.type} • {event.date}</p>
          </div>
        </div>
        
        <button 
          onClick={onClose}
          className="text-white/50 hover:text-white flex items-center gap-2 uppercase text-xs font-black tracking-widest"
        >
          Cerrar <span>(Esc)</span>
        </button>
      </div>

      {/* Frame del video */}
      <div className="flex-1 flex items-center justify-center p-0 md:p-8">
        <div className="w-full h-full max-w-[1920px] aspect-video bg-zinc-900 shadow-2xl relative">
          <iframe 
            src={embedUrl}
            frameBorder="0"
            allow="autoplay; fullscreen"
            className="absolute inset-0 w-full h-full"
            title={event.name}
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default VideoPlayer;
