import { Game } from '../types';
import { X } from 'lucide-react';

interface GamePlayerProps {
  game: Game;
  onClose: () => void;
}

export default function GamePlayer({ game, onClose }: GamePlayerProps) {
  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-3xl w-full max-w-4xl h-[80vh] flex flex-col overflow-hidden">
        <div className="flex justify-between items-center p-4 border-b">
          <h2 className="text-xl font-bold">{game.title}</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-full">
            <X size={24} />
          </button>
        </div>
        <div className="flex-grow">
          <iframe
            src={game.url}
            title={game.title}
            className="w-full h-full"
            allow="autoplay; fullscreen"
            referrerPolicy="no-referrer"
          />
        </div>
      </div>
    </div>
  );
}
