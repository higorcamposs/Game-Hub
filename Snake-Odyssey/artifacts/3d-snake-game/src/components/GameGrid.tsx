import * as THREE from 'three';
import { useMemo } from 'react';
import { GRID_SIZE, CELL_SIZE } from '../game/constants';

const HALF_GRID = (GRID_SIZE * CELL_SIZE) / 2;

export function GameGrid() {
  const gridLines = useMemo(() => {
    const points: THREE.Vector3[] = [];
    for (let i = 0; i <= GRID_SIZE; i++) {
      const pos = i * CELL_SIZE - HALF_GRID;
      points.push(new THREE.Vector3(pos, 0.01, -HALF_GRID));
      points.push(new THREE.Vector3(pos, 0.01, HALF_GRID));
      points.push(new THREE.Vector3(-HALF_GRID, 0.01, pos));
      points.push(new THREE.Vector3(HALF_GRID, 0.01, pos));
    }
    return points;
  }, []);

  const lineSegments = useMemo(() => {
    const geometry = new THREE.BufferGeometry();
    const positions: number[] = [];
    for (const p of gridLines) {
      positions.push(p.x, p.y, p.z);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
  }, [gridLines]);

  return (
    <group>
      <mesh receiveShadow position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[GRID_SIZE * CELL_SIZE, GRID_SIZE * CELL_SIZE]} />
        <meshStandardMaterial
          color="#0a1628"
          roughness={0.8}
          metalness={0.1}
        />
      </mesh>

      <lineSegments geometry={lineSegments}>
        <lineBasicMaterial color="#1a3a5c" transparent opacity={0.4} />
      </lineSegments>

      <mesh position={[0, -0.05, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[GRID_SIZE * CELL_SIZE + 2, GRID_SIZE * CELL_SIZE + 2]} />
        <meshStandardMaterial color="#050d1a" roughness={1} />
      </mesh>

      <lineLoop>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[new Float32Array([
              -HALF_GRID, 0.05, -HALF_GRID,
              HALF_GRID, 0.05, -HALF_GRID,
              HALF_GRID, 0.05, HALF_GRID,
              -HALF_GRID, 0.05, HALF_GRID,
            ]), 3]}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#00ff88" transparent opacity={0.6} />
      </lineLoop>
    </group>
  );
}
