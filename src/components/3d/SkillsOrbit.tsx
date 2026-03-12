'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Text, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

const SKILLS = [
  { name: 'React', color: '#61dafb', radius: 3.2, speed: 0.4, offset: 0 },
  { name: 'Next.js', color: '#ffffff', radius: 3.0, speed: 0.35, offset: 0.8 },
  { name: 'TypeScript', color: '#3178c6', radius: 3.5, speed: 0.3, offset: 1.6 },
  { name: 'Node.js', color: '#68a063', radius: 2.8, speed: 0.45, offset: 2.4 },
  { name: 'MongoDB', color: '#00ed64', radius: 3.3, speed: 0.38, offset: 3.2 },
  { name: 'Docker', color: '#2496ed', radius: 2.9, speed: 0.42, offset: 4.0 },
  { name: 'Git', color: '#f05032', radius: 3.1, speed: 0.36, offset: 4.8 },
  { name: 'Redis', color: '#dc382d', radius: 3.4, speed: 0.33, offset: 5.6 },
  { name: 'Express', color: '#10b981', radius: 2.7, speed: 0.48, offset: 0.4 },
  { name: 'Angular', color: '#dd0031', radius: 3.6, speed: 0.28, offset: 1.2 },
  { name: 'Tailwind', color: '#06b6d4', radius: 3.0, speed: 0.4, offset: 2.0 },
  { name: '.NET', color: '#512bd4', radius: 2.6, speed: 0.5, offset: 2.8 },
];

/* ─── Central glowing core ─── */
function CoreSphere() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const s = 1 + Math.sin(state.clock.elapsedTime * 2) * 0.05;
    ref.current.scale.set(s, s, s);
  });

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.5, 32, 32]} />
      <meshStandardMaterial
        color="#10b981"
        emissive="#10b981"
        emissiveIntensity={0.8}
        transparent
        opacity={0.6}
        roughness={0.2}
        metalness={0.8}
      />
    </mesh>
  );
}

/* ─── Orbiting skill node ─── */
function SkillNode({ name, color, radius, speed, offset }: {
  name: string; color: string; radius: number; speed: number; offset: number;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const sphereRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * speed + offset;
    const inclination = offset * 0.5; // vary orbital plane
    groupRef.current.position.x = Math.cos(t) * radius;
    groupRef.current.position.y = Math.sin(t * 0.7 + inclination) * radius * 0.4;
    groupRef.current.position.z = Math.sin(t) * radius;
  });

  return (
    <group ref={groupRef}>
      <mesh ref={sphereRef} scale={0.15}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          transparent
          opacity={0.9}
          roughness={0.2}
          metalness={0.5}
        />
      </mesh>
      {/* Glow halo */}
      <mesh scale={0.25}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshBasicMaterial color={color} transparent opacity={0.1} />
      </mesh>
      <Text
        position={[0, 0.35, 0]}
        fontSize={0.18}
        color={color}
        anchorX="center"
        anchorY="middle"
        font="/fonts/Inter-Bold.woff"
        outlineWidth={0.01}
        outlineColor="#000000"
      >
        {name}
      </Text>
    </group>
  );
}

/* ─── Connection lines from core ─── */
function ConnectionLines() {
  const ref = useRef<THREE.Group>(null);

  return <group ref={ref} />;
}

/* ─── Main orbit scene ─── */
function OrbitScene() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });

  return (
    <>
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#10b981" distance={15} />
      <pointLight position={[5, 3, 5]} intensity={0.5} color="#06b6d4" distance={10} />
      <pointLight position={[-5, -3, -5]} intensity={0.5} color="#8b5cf6" distance={10} />

      <group ref={groupRef}>
        <CoreSphere />
        {SKILLS.map((skill) => (
          <SkillNode key={skill.name} {...skill} />
        ))}
        <ConnectionLines />
      </group>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.5}
        maxPolarAngle={Math.PI / 1.5}
        minPolarAngle={Math.PI / 3}
      />
    </>
  );
}

export default function SkillsOrbit() {
  return (
    <div className="w-full h-[500px] md:h-[600px]">
      <Canvas
        camera={{ position: [0, 2, 8], fov: 50 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <OrbitScene />
      </Canvas>
    </div>
  );
}
