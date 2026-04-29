
import { useRef, useEffect, useState } from 'react';
import { useGame } from '../hooks/useGame';

export default function GamePage() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { width, height } = useGame(canvasRef);
  const [focused, setFocused] = useState(false);

  // Auto-focus the window on mount so arrow keys work immediately
  useEffect(() => {
    window.focus();
    canvasRef.current?.focus();
    setFocused(true);
  }, []);

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#111',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: 'monospace',
        userSelect: 'none',
      }}
      onClick={() => {
        window.focus();
        canvasRef.current?.focus();
        setFocused(true);
      }}
    >
      <h1 style={{ color: '#FFD700', fontSize: 22, marginBottom: 12, letterSpacing: 6 }}>
        PAC-MAN
      </h1>

      <canvas
        ref={canvasRef}
        width={width}
        height={height}
        tabIndex={0}
        style={{
          display: 'block',
          border: '2px solid #1a1aff',
          boxShadow: '0 0 30px #1a1aff66',
          imageRendering: 'pixelated',
          maxWidth: '100%',
          outline: focused ? '2px solid #FFD700' : 'none',
          cursor: 'pointer',
        }}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />

      {!focused && (
        <div style={{
          marginTop: 10,
          color: '#FFD700',
          fontSize: 13,
          animation: 'pulse 1s infinite',
          fontWeight: 'bold',
        }}>
          Click the game to enable controls
        </div>
      )}

      <div style={{ marginTop: 12, color: '#888', fontSize: 12, textAlign: 'center' }}>
        <span style={{ color: '#FFD700' }}>Arrow Keys / WASD</span> to move&nbsp;&nbsp;
        <span style={{ color: '#FFD700' }}>ENTER / SPACE</span> to start
      </div>

      <div style={{ marginTop: 8, color: '#555', fontSize: 11, textAlign: 'center' }}>
        Collect all dots • Power pellets let you eat ghosts • Avoid ghosts!
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}
