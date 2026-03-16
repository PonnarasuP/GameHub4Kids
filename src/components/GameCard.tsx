import React from 'react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  onPlay: (game: Game) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onPlay }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300">
      <img src={game.thumbnail} alt={game.title} className="w-full h-40 object-cover" referrerPolicy="no-referrer" />
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900">{game.title}</h3>
        <p className="text-sm text-gray-600 mt-1">{game.description}</p>
        <span className="inline-block bg-emerald-100 text-emerald-800 text-xs px-2 py-1 rounded-full mt-2">
          {game.category}
        </span>
        <button
          onClick={() => onPlay(game)}
          className="w-full mt-4 bg-emerald-600 text-white py-2 rounded-lg hover:bg-emerald-700 transition"
        >
          Play Game
        </button>
      </div>
    </div>
  );
};

export default GameCard;
