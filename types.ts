
export type EventType = 
  | 'WWE RAW' 
  | 'WWE SmackDown' 
  | 'AEW Dynamite' 
  | 'AEW Collision' 
  | 'NJPW' 
  | 'Indie' 
  | 'PPV';

export interface WrestlingEvent {
  id: string;
  name: string;
  type: EventType;
  date: string; // ISO format YYYY-MM-DD
  url: string;
  watched: boolean;
  coverUrl?: string;
}

export const EVENT_COLORS: Record<EventType, string> = {
  'WWE RAW': 'bg-red-600',
  'WWE SmackDown': 'bg-blue-600',
  'AEW Dynamite': 'bg-orange-500',
  'AEW Collision': 'bg-zinc-700',
  'NJPW': 'bg-yellow-600',
  'Indie': 'bg-purple-600',
  'PPV': 'bg-emerald-600'
};

export const DEFAULT_COVERS: Record<EventType, string> = {
  'WWE RAW': 'https://tse3.mm.bing.net/th/id/OIP.G6wWf7I3iX_9l0L0_jA3vQHaLH?rs=1&pid=ImgDetMain', // Kurt Angle Style
  'WWE SmackDown': 'https://tse1.mm.bing.net/th/id/OIP.wB6_Tf7YlQn6_R7W_wK4fgHaLH?rs=1&pid=ImgDetMain', // The Rock Style
  'AEW Dynamite': 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1000&auto=format&fit=crop',
  'AEW Collision': 'https://images.unsplash.com/photo-1544320296-6b8696ad4f42?q=80&w=1000&auto=format&fit=crop',
  'NJPW': 'https://upload.wikimedia.org/wikipedia/en/thumb/8/8e/New_Japan_Pro-Wrestling_logo.svg/1200px-New_Japan_Pro-Wrestling_logo.svg.png',
  'Indie': 'https://images.unsplash.com/photo-1599305090598-fe179d501227?q=80&w=1000&auto=format&fit=crop',
  'PPV': 'https://images.unsplash.com/photo-1544320296-6b8696ad4f42?q=80&w=1000&auto=format&fit=crop'
};
