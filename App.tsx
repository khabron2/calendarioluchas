
import React, { useState, useEffect } from 'react';
import { WrestlingEvent } from './types';
import CalendarView from './components/CalendarView';
import EventModal from './components/EventModal';
import VideoPlayer from './components/VideoPlayer';

const STORAGE_KEY = 'wrestlecal_events_v1';

const INITIAL_EVENTS: WrestlingEvent[] = [
  {
    id: 'smackdown-2026-01-02',
    name: 'WWE SmackDown New Year Bash',
    type: 'WWE SmackDown',
    date: '2026-01-02',
    url: 'https://ok.ru/video/11205292919507',
    watched: false
  },
  {
    id: 'aew-collision-2026-01-03',
    name: 'AEW Collision',
    type: 'AEW Collision',
    date: '2026-01-03',
    url: 'https://voe.sx/e/gagvjj7ujac8',
    watched: false
  },
  {
    id: 'njpw-wk20-2026-01-04',
    name: 'NJPW WRESTLE KINGDOM 20',
    type: 'NJPW',
    date: '2026-01-04',
    url: 'https://ok.ru/videoembed/11096209885774?nochat=1',
    watched: false
  }
];

const App: React.FC = () => {
  const [events, setEvents] = useState<WrestlingEvent[]>([]);
  const [viewDate, setViewDate] = useState(new Date(2026, 0, 1));
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeVideo, setActiveVideo] = useState<WrestlingEvent | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        setEvents(parsed.length > 0 ? parsed : INITIAL_EVENTS);
      } catch (e) {
        setEvents(INITIAL_EVENTS);
      }
    } else {
      setEvents(INITIAL_EVENTS);
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
    }
  }, [events, isLoaded]);

  const addEvent = (event: Omit<WrestlingEvent, 'id' | 'watched'>) => {
    const newEvent: WrestlingEvent = {
      ...event,
      id: Math.random().toString(36).substr(2, 9),
      watched: false
    };
    setEvents(prev => [...prev, newEvent].sort((a, b) => a.date.localeCompare(b.date)));
    setIsModalOpen(false);
  };

  const toggleWatched = (id: string) => {
    setEvents(prev => prev.map(e => e.id === id ? { ...e, watched: !e.watched } : e));
  };

  const deleteEvent = (id: string) => {
    if (window.confirm("¿Eliminar este evento permanentemente?")) {
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };

  const navigateMonth = (direction: number) => {
    const nextDate = new Date(viewDate.getFullYear(), viewDate.getMonth() + direction, 1);
    setViewDate(nextDate);
  };

  const currentMonthEvents = events.filter(e => {
    const d = new Date(e.date + 'T00:00:00');
    return d.getMonth() === viewDate.getMonth() && d.getFullYear() === viewDate.getFullYear();
  });

  return (
    <main className="min-h-screen p-4 md:p-8 lg:p-12 space-y-8 pb-32 max-w-[1800px] mx-auto">
      <div className="flex flex-col md:flex-row items-baseline justify-between gap-6 border-b border-zinc-800 pb-8">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
             <button 
              onClick={() => navigateMonth(-1)}
              className="p-2 text-zinc-500 hover:text-white transition-colors"
              aria-label="Mes anterior"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" /></svg>
            </button>
            <h1 className="text-4xl md:text-5xl font-black uppercase italic tracking-tighter text-white">
              {viewDate.toLocaleString('es-ES', { month: 'long' })}
            </h1>
            <button 
              onClick={() => navigateMonth(1)}
              className="p-2 text-zinc-500 hover:text-white transition-colors"
              aria-label="Mes siguiente"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" /></svg>
            </button>
          </div>
          <span className="text-zinc-500 font-bold uppercase tracking-widest text-sm pt-2">
            {currentMonthEvents.length} {currentMonthEvents.length === 1 ? 'Show' : 'Shows'}
          </span>
        </div>

        <button 
          onClick={() => setIsModalOpen(true)}
          className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white font-bold rounded-lg text-sm uppercase tracking-widest transition-all active:scale-95 border border-zinc-700"
        >
          + Agregar Show
        </button>
      </div>

      <CalendarView 
        date={viewDate} 
        events={events} 
        onToggleWatched={toggleWatched}
        onDeleteEvent={deleteEvent}
        onPlayEvent={(event) => setActiveVideo(event)}
      />

      {isModalOpen && (
        <EventModal 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={addEvent} 
        />
      )}

      {activeVideo && (
        <VideoPlayer 
          event={activeVideo} 
          onClose={() => setActiveVideo(null)} 
        />
      )}
    </main>
  );
};

export default App;
