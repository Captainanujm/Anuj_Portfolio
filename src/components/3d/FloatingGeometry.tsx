'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';

function FloatingShape({ position, scale, color, speed, geometry }: {
  position: [number, number, number];
  scale: number;
  color: string;
  speed: number;
  geometry: number;
}) {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
    ref.current.rotation.y = state.clock.elapsedTime * speed * 0.3;
  });

  return (
    <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={ref} position={position} scale={scale}>
        {geometry === 0 && <torusGeometry args={[1, 0.3, 16, 32]} />}
        {geometry === 1 && <octahedronGeometry args={[1, 0]} />}
        {geometry === 2 && <torusKnotGeometry args={[0.8, 0.25, 64, 8]} />}
        {geometry === 3 && <dodecahedronGeometry args={[1, 0]} />}
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.3}
          transparent
          opacity={0.15}
          roughness={0.4}
          metalness={0.6}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function ScatteredShapes() {
  const shapes = useMemo(() => {
    return [
      { position: [-8, 3, -5] as [number, number, number], scale: 0.6, color: '#10b981', speed: 0.8, geometry: 0 },
      { position: [7, -4, -8] as [number, number, number], scale: 0.5, color: '#06b6d4', speed: 0.6, geometry: 1 },
      { position: [-6, -5, -3] as [number, number, number], scale: 0.4, color: '#8b5cf6', speed: 1.0, geometry: 2 },
      { position: [9, 5, -10] as [number, number, number], scale: 0.7, color: '#10b981', speed: 0.5, geometry: 3 },
      { position: [-10, 0, -6] as [number, number, number], scale: 0.3, color: '#06b6d4', speed: 0.9, geometry: 0 },
      { position: [5, 7, -12] as [number, number, number], scale: 0.5, color: '#8b5cf6', speed: 0.7, geometry: 1 },
      { position: [0, -7, -4] as [number, number, number], scale: 0.4, color: '#10b981', speed: 0.8, geometry: 2 },
      { position: [-4, 6, -9] as [number, number, number], scale: 0.35, color: '#06b6d4', speed: 1.1, geometry: 3 },
    ];
  }, []);

  return (
    <>
      {shapes.map((shape, i) => (
        <FloatingShape key={i} {...shape} />
      ))}
    </>
  );
}

export default function FloatingGeometry() {
  return (
    <div className="fixed inset-0 z-[1] pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 10], fov: 60 }}
        dpr={[1, 1.5]}
        gl={{ antialias: false, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.1} />
        <pointLight position={[5, 5, 5]} intensity={0.3} color="#10b981" />
        <ScatteredShapes />
      </Canvas>
    </div>
  );
}
