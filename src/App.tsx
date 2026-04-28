/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  const [score, setScore] = useState(0);

  return (
    <div className="min-h-screen bg-black text-cyan-400 p-8 font-mono">
      <header className="max-w-4xl mx-auto mb-8 flex justify-between items-center bg-black border-2 border-magenta-500 p-6 shadow-[0_0_15px_#ff00ff]">
        <h1 className="text-3xl font-bold tracking-tighter uppercase text-white glitch-text">Neon Rhythm Snake</h1>
        <div className="text-xl text-magenta-500 font-sans">Score: <span className="text-cyan-400">{score}</span></div>
      </header>
      
      <main className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 flex justify-center">
            <SnakeGame onScoreUpdate={setScore} />
        </div>
        <aside>
            <MusicPlayer />
        </aside>
      </main>
    </div>
  );
}
