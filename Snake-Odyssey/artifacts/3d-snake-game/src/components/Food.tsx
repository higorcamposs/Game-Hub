import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GRID_SIZE, CELL_SIZE, type Position } from '../game/constants';

interface FoodProps {
  position: Position;
}

const HALF_GRID = (GRID_SIZE * CELL_SIZE) / 2;

export function Food({ position }: FoodProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 2;
      meshRef.current.rotation.x = t * 1.3;
      meshRef.current.position.y = 0.5 + Math.sin(t * 3) * 0.12;
    }
    if (glowRef.current) {
      const s = 1 + Math.sin(t * 4) * 0.15;
      glowRef.current.scale.setScalar(s);
      glowRef.current.position.y = 0.5 + Math.sin(t * 3) * 0.12;
    }
  });

  const x = position.x * CELL_SIZE - HALF_GRID + CELL_SIZE / 2;
  const z = position.z * CELL_SIZE - HALF_GRID + CELL_SIZE / 2;

  return (
    <group position={[x, 0, z]}>
      <mesh ref={glowRef} scale={0.7}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshStandardMaterial
          color="#ff4444"
          transparent
          opacity={0.15}
          emissive="#ff0000"
          emissiveIntensity={0.5}
        />
      </mesh>
      <mesh ref={meshRef} castShadow>
        <dodecahedronGeometry args={[0.4, 0]} />
        <meshStandardMaterial
          color="#ff3333"
          roughness={0.1}
          metalness={0.6}
          emissive="#ff1111"
          emissiveIntensity={0.4}
        />
      </mesh>
      <pointLight position={[0, 0.5, 0]} color="#ff4444" intensity={1.2} distance={3} />
    </group>
  );
}
