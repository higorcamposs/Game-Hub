interface StartScreenProps {
  onStart: () => void;
  highScore: number;
}

export function StartScreen({ onStart, highScore }: StartScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-10">
      <div className="text-center max-w-sm px-6">
        <div className="mb-2">
          <span className="text-6xl font-black tracking-tight" style={{ background: 'linear-gradient(135deg, #00ff88, #00aaff)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            SNAKE
          </span>
        </div>
        <div className="text-green-400/60 text-sm tracking-[0.3em] uppercase mb-8">3D Edition</div>

        {highScore > 0 && (
          <div className="mb-6 bg-yellow-500/10 border border-yellow-500/30 rounded-xl px-4 py-2">
            <span className="text-yellow-400/70 text-xs uppercase tracking-widest">Best Score</span>
            <div className="text-yellow-300 text-2xl font-bold">{highScore}</div>
          </div>
        )}

        <div className="mb-8 text-gray-400 text-sm space-y-1">
          <p>Use <kbd className="bg-white/10 rounded px-1.5 py-0.5 font-mono text-xs text-white">↑ ↓ ← →</kbd> or <kbd className="bg-white/10 rounded px-1.5 py-0.5 font-mono text-xs text-white">W A S D</kbd> to move</p>
          <p>Press <kbd className="bg-white/10 rounded px-1.5 py-0.5 font-mono text-xs text-white">Space</kbd> to pause</p>
          <p className="text-gray-500 text-xs mt-2">Scroll to zoom &bull; Drag to rotate camera</p>
        </div>

        <button
          onClick={onStart}
          className="w-full py-4 rounded-2xl font-bold text-lg tracking-wide transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none"
          style={{
            background: 'linear-gradient(135deg, #00ff88, #00cc66)',
            color: '#050d1a',
            boxShadow: '0 0 30px rgba(0,255,136,0.3)',
          }}
        >
          Start Game
        </button>
      </div>
    </div>
  );
}
