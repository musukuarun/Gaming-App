/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import MusicPlayer from './components/MusicPlayer';
import SnakeGame from './components/SnakeGame';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-neon-cyan p-6 font-sans">
      <header className="mb-12 text-center">
        <h1 className="text-2xl md:text-4xl font-bold animate-glitch text-neon-magenta">
          NEON_SNAKE_BEATS
        </h1>
        <p className="text-neon-cyan mt-4 text-xs font-mono">SYSTEM_READY</p>
      </header>
      
      <main className="flex flex-col items-center gap-10">
        <SnakeGame onScoreUpdate={() => {}} />
        <MusicPlayer />
      </main>
    </div>
  );
}
