interface PauseScreenProps {
  onResume: () => void;
}

export function PauseScreen({ onResume }: PauseScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-10">
      <div className="text-center max-w-sm px-6">
        <div className="text-5xl font-black tracking-tight text-white mb-6">PAUSED</div>
        <button
          onClick={onResume}
          className="w-full py-4 rounded-2xl font-bold text-lg tracking-wide transition-all duration-200 hover:scale-105 active:scale-95 focus:outline-none"
          style={{
            background: 'linear-gradient(135deg, #00ff88, #00cc66)',
            color: '#050d1a',
            boxShadow: '0 0 30px rgba(0,255,136,0.3)',
          }}
        >
          Resume
        </button>
        <p className="mt-3 text-gray-500 text-xs">or press Space</p>
      </div>
    </div>
  );
}
