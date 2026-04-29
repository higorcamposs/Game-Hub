interface HUDProps {
  score: number;
  highScore: number;
  level: number;
  speed: number;
}

export function HUD({ score, highScore, level }: HUDProps) {
  return (
    <div className="absolute top-0 left-0 right-0 flex items-start justify-between p-4 pointer-events-none">
      <div className="flex gap-4">
        <div className="bg-black/60 backdrop-blur-sm border border-green-500/30 rounded-xl px-4 py-2 text-center">
          <div className="text-green-400/70 text-xs font-semibold uppercase tracking-widest mb-0.5">Score</div>
          <div className="text-green-300 text-2xl font-bold tabular-nums">{score}</div>
        </div>
        <div className="bg-black/60 backdrop-blur-sm border border-yellow-500/30 rounded-xl px-4 py-2 text-center">
          <div className="text-yellow-400/70 text-xs font-semibold uppercase tracking-widest mb-0.5">Best</div>
          <div className="text-yellow-300 text-2xl font-bold tabular-nums">{highScore}</div>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="bg-black/60 backdrop-blur-sm border border-blue-500/30 rounded-xl px-4 py-2 text-center">
          <div className="text-blue-400/70 text-xs font-semibold uppercase tracking-widest mb-0.5">Level</div>
          <div className="text-blue-300 text-2xl font-bold tabular-nums">{level}</div>
        </div>
      </div>
    </div>
  );
}
