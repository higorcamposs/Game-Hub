import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { Suspense, useState } from 'react';
import { GameGrid } from './GameGrid';
import { SnakeSegment } from './SnakeSegment';
import { Food } from './Food';
import type { Position } from '../game/constants';

interface SceneProps {
  snake: Position[];
  food: Position;
  isPlaying: boolean;
}

function WebGLError() {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-gray-950 z-50">
      <div className="text-center px-6 max-w-sm">
        <div className="text-4xl mb-4">🎮</div>
        <div className="text-white font-bold text-xl mb-2">WebGL Not Available</div>
        <div className="text-gray-400 text-sm">
          Your browser or environment doesn't support WebGL, which is required for the 3D graphics.
          Try opening this game in a modern browser like Chrome or Firefox.
        </div>
      </div>
    </div>
  );
}

export function Scene({ snake, food, isPlaying }: SceneProps) {
  const [webglError, setWebglError] = useState(false);

  if (webglError) return <WebGLError />;

  return (
    <Canvas
      shadows
      camera={{
        position: [0, 22, 18],
        fov: 50,
        near: 0.1,
        far: 200,
      }}
      gl={{
        antialias: true,
        failIfMajorPerformanceCaveat: false,
      }}
      onCreated={({ gl }) => {
        if (!gl || !gl.getContext()) {
          setWebglError(true);
        }
      }}
      style={{ background: 'linear-gradient(180deg, #050d1a 0%, #0a1628 100%)' }}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} color="#1a2a4a" />
        <directionalLight
          position={[10, 20, 10]}
          intensity={1.2}
          castShadow
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={0.5}
          shadow-camera-far={100}
          shadow-camera-left={-20}
          shadow-camera-right={20}
          shadow-camera-top={20}
          shadow-camera-bottom={-20}
          color="#ffffff"
        />
        <pointLight position={[0, 15, 0]} intensity={0.5} color="#00aaff" distance={40} />
        <hemisphereLight args={['#1a3a5c', '#050d1a', 0.4]} />

        <GameGrid />

        {snake.map((seg, i) => (
          <SnakeSegment
            key={i}
            position={seg}
            index={i}
            isHead={i === 0}
            totalLength={snake.length}
          />
        ))}

        {isPlaying && <Food position={food} />}

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={10}
          maxDistance={40}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.2}
          target={[0, 0, 0]}
        />

        <fog attach="fog" args={['#050d1a', 30, 80]} />
      </Suspense>
    </Canvas>
  );
}
