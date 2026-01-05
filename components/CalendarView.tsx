
import React from 'react';
import { WrestlingEvent } from '../types';
import EventCard from './EventCard';

interface Props {
  date: Date;
  events: WrestlingEvent[];
  onToggleWatched: (id: string) => void;
  onDeleteEvent: (id: string) => void;
  onPlayEvent: (event: WrestlingEvent) => void;
}

const CalendarView: React.FC<Props> = ({ date, events, onToggleWatched, onDeleteEvent, onPlayEvent }) => {
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDayOfMonth = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const padding = Array.from({ length: firstDayOfMonth }, (_, i) => null);

  const getEventsForDay = (day: number) => {
    const dayStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return events.filter(e => e.date === dayStr);
  };

  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

  return (
    <div className="space-y-12">
      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-4 md:gap-8 opacity-20">
        {dayNames.map(name => (
          <div key={name} className="text-center font-black uppercase text-xs tracking-[0.4em] text-white">
            {name}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 md:gap-8">
        {padding.map((_, i) => (
          <div key={`pad-${i}`} className="hidden lg:block aspect-[2/3] border border-zinc-900/50 rounded-[2.5rem]"></div>
        ))}
        {days.map(day => {
          const dayEvents = getEventsForDay(day);
          const isToday = new Date().toDateString() === new Date(year, month, day).toDateString();

          return (
            <div 
              key={day} 
              className={`flex flex-col space-y-4 group min-h-[150px]`}
            >
              <div className="flex items-center justify-between px-2">
                <span className={`text-2xl font-black italic tracking-tighter ${
                  isToday ? 'text-red-600' : 'text-zinc-800 group-hover:text-zinc-600 transition-colors'
                }`}>
                  {String(day).padStart(2, '0')}
                </span>
                {isToday && (
                  <div className="w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse"></div>
                )}
              </div>
              
              <div className="flex-1 space-y-4">
                {dayEvents.length > 0 ? (
                  dayEvents.map(event => (
                    <EventCard 
                      key={event.id} 
                      event={event} 
                      onToggle={() => onToggleWatched(event.id)} 
                      onDelete={() => onDeleteEvent(event.id)}
                      onPlay={() => onPlayEvent(event)}
                    />
                  ))
                ) : (
                  <div className="h-1 bg-zinc-900/30 rounded-full mx-2 opacity-50"></div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarView;
