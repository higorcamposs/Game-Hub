interface GameOverScreenProps {
  score: number;
  highScore: number;
  onRestart: () => void;
  isNewHighScore: boolean;
}

export function GameOverScreen({ score, highScore, onRestart, isNewHighScore }: GameOverScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/75 backdrop-blur-sm z-10">
      <div className="text-center max-w-sm px-6">
        <div className="mb-2">
          <span className="text-5xl font-black tracking-tight text-red-400">
            GAME OVER
          </span>
        </div>

        {isNewHighScore && (
          <div className="mb-4 text-yellow-300 font-bold text-lg animate-pulse">
            New High Score!
          </div>
        )}

        <div className="mb-6 space-y-3">
          <div className="bg-black/60 border border-white/10 rounded-xl px-6 py-3">
            <div className="text-white/50 text-xs uppercase tracking-widest mb-1">Final Score</div>
            <div className="text-white text-3xl font-bold tabular-nums">{score}</div>
          </div>
          <div className="bg-black/60 border border-yellow-500/20 rounded-xl px-6 py-3">
            <div className="text-yellow-400/60 text-xs uppercase tracking-widest mb-1">Best</div>
            <div className="text-yellow-300 text-2xl font-bold tabular-nums">{highScore}</div>
          </div>
        </div>

        <button
          onClick={onRestart}
          className="w-full py-4 rounded-2xl font-bold text-lg tracking-wide transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none"
          style={{
            background: 'linear-gradient(135deg, #00ff88, #00cc66)',
            color: '#050d1a',
            boxShadow: '0 0 30px rgba(0,255,136,0.3)',
          }}
        >
          Play Again
        </button>
        <p className="mt-3 text-gray-500 text-xs">or press Space</p>
      </div>
    </div>
  );
}
