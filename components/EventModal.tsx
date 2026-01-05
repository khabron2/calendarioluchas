
import React, { useState } from 'react';
import { EventType } from '../types';

interface Props {
  onClose: () => void;
  onSubmit: (event: { name: string; type: EventType; date: string; url: string; coverUrl?: string }) => void;
}

const EVENT_TYPES: EventType[] = [
  'WWE RAW', 
  'WWE SmackDown', 
  'AEW Dynamite', 
  'AEW Collision', 
  'NJPW', 
  'PPV',
  'Indie'
];

const EventModal: React.FC<Props> = ({ onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    type: 'WWE RAW' as EventType,
    date: new Date().toISOString().split('T')[0],
    url: '',
    coverUrl: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.date) return;
    
    onSubmit({
      ...formData,
      name: formData.type 
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl">
      <div 
        className="w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-[2rem] shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300"
      >
        <div className="p-8 space-y-8">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black uppercase italic tracking-tighter text-white">Agregar Episodio</h2>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-zinc-800 rounded-full text-zinc-500 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Fecha del Evento</label>
              <input 
                autoFocus
                type="date"
                required
                value={formData.date}
                onChange={e => setFormData(prev => ({ ...prev, date: e.target.value }))}
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl p-5 text-2xl font-black text-white focus:ring-4 ring-red-600 focus:bg-zinc-800 transition-all cursor-pointer outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Marca / Tipo de Show</label>
              <div className="relative">
                <select 
                  value={formData.type}
                  onChange={e => setFormData(prev => ({ ...prev, type: e.target.value as EventType }))}
                  className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl p-5 text-xl font-bold text-white focus:ring-4 ring-red-600 appearance-none cursor-pointer outline-none"
                >
                  {EVENT_TYPES.map(type => (
                    <option key={type} value={type} className="bg-zinc-900">{type}</option>
                  ))}
                </select>
                <div className="absolute right-5 top-1/2 -translate-y-1/2 pointer-events-none text-zinc-500">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" /></svg>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">Enlace de Streaming (OK.ru / URL)</label>
              <input 
                type="url"
                required
                value={formData.url}
                onChange={e => setFormData(prev => ({ ...prev, url: e.target.value }))}
                placeholder="Pega la URL del video aquí..."
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl p-5 text-lg text-zinc-300 focus:ring-4 ring-red-600 outline-none"
              />
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-zinc-500 uppercase tracking-[0.2em] ml-1">URL Póster Personalizado (Opcional)</label>
              <input 
                type="url"
                value={formData.coverUrl}
                onChange={e => setFormData(prev => ({ ...prev, coverUrl: e.target.value }))}
                placeholder="Vacio para póster por defecto"
                className="w-full bg-zinc-800/50 border border-zinc-700/50 rounded-2xl p-5 text-lg text-zinc-300 focus:ring-4 ring-red-600 outline-none"
              />
            </div>

            <div className="flex gap-4 pt-6">
              <button 
                type="submit"
                className="w-full py-5 bg-white text-black font-black rounded-2xl text-xl uppercase tracking-tighter hover:bg-red-600 hover:text-white transition-all shadow-[0_10px_30px_rgba(255,255,255,0.1)] active:scale-95"
              >
                Guardar Episodio
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EventModal;
