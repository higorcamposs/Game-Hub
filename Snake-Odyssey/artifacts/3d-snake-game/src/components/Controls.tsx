interface ControlsProps {
  onDirectionChange: (dir: 'UP' | 'DOWN' | 'LEFT' | 'RIGHT') => void;
}

export function MobileControls({ onDirectionChange }: ControlsProps) {
  const btnClass = "w-14 h-14 rounded-2xl bg-black/60 border border-white/20 flex items-center justify-center text-white text-2xl active:bg-white/10 transition-colors select-none touch-none";

  return (
    <div className="absolute bottom-6 right-6 z-10 flex flex-col items-center gap-1">
      <button
        className={btnClass}
        onPointerDown={(e) => { e.preventDefault(); onDirectionChange('UP'); }}
        aria-label="Up"
      >
        ▲
      </button>
      <div className="flex gap-1">
        <button
          className={btnClass}
          onPointerDown={(e) => { e.preventDefault(); onDirectionChange('LEFT'); }}
          aria-label="Left"
        >
          ◀
        </button>
        <button
          className={btnClass}
          onPointerDown={(e) => { e.preventDefault(); onDirectionChange('DOWN'); }}
          aria-label="Down"
        >
          ▼
        </button>
        <button
          className={btnClass}
          onPointerDown={(e) => { e.preventDefault(); onDirectionChange('RIGHT'); }}
          aria-label="Right"
        >
          ▶
        </button>
      </div>
    </div>
  );
}
