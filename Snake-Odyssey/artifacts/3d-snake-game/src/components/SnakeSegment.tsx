import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { GRID_SIZE, CELL_SIZE, type Position } from '../game/constants';

interface SnakeSegmentProps {
  position: Position;
  index: number;
  isHead: boolean;
  totalLength: number;
}

const HALF_GRID = (GRID_SIZE * CELL_SIZE) / 2;

export function SnakeSegment({ position, index, isHead, totalLength }: SnakeSegmentProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    if (isHead) {
      meshRef.current.rotation.y += delta * 2;
    }
  });

  const x = position.x * CELL_SIZE - HALF_GRID + CELL_SIZE / 2;
  const z = position.z * CELL_SIZE - HALF_GRID + CELL_SIZE / 2;

  const t = index / Math.max(totalLength - 1, 1);
  const headColor = new THREE.Color(0x00ff88);
  const tailColor = new THREE.Color(0x006633);
  const color = headColor.clone().lerp(tailColor, t);

  const scale = isHead ? 0.92 : 0.82;
  const height = isHead ? 0.88 : 0.75;

  return (
    <group position={[x, height / 2, z]}>
      <mesh ref={isHead ? meshRef : undefined} castShadow receiveShadow scale={[scale, height, scale]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.4}
          emissive={color}
          emissiveIntensity={isHead ? 0.3 : 0.05}
        />
      </mesh>
      {isHead && (
        <>
          <mesh position={[-0.2, 0.3, 0.4]} scale={0.12}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
          <mesh position={[0.2, 0.3, 0.4]} scale={0.12}>
            <sphereGeometry args={[1, 8, 8]} />
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={1} />
          </mesh>
        </>
      )}
    </group>
  );
}
