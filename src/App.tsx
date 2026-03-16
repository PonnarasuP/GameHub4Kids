/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { GAMES } from './constants';
import { Game } from './types';
import GameCard from './components/GameCard';
import GamePlayer from './components/GamePlayer';

export default function App() {
  const [selectedGame, setSelectedGame] = useState<Game | null>(null);

  return (
    <div className="min-h-screen bg-stone-50 p-6">
      <header className="max-w-7xl mx-auto mb-12">
        <h1 className="text-4xl font-bold text-emerald-900">GameHub Portal</h1>
        <p className="text-lg text-emerald-700 mt-2">Fun games for mental well-being.</p>
      </header>

      <main className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {GAMES.map((game) => (
          <GameCard key={game.id} game={game} onPlay={(g) => setSelectedGame(g)} />
        ))}
      </main>

      {selectedGame && (
        <GamePlayer game={selectedGame} onClose={() => setSelectedGame(null)} />
      )}
    </div>
  );
}
