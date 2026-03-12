'use client';

import { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Stars, MeshDistortMaterial, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ─── Glass Icosahedron — main hero geometry ─── */
function GlassIcosahedron() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
    meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    // Gentle mouse-follow
    const t = state.clock.elapsedTime;
    meshRef.current.position.x = Math.sin(t * 0.3) * 0.3 + state.pointer.x * 0.5;
    meshRef.current.position.y = Math.cos(t * 0.2) * 0.3 + state.pointer.y * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh
        ref={meshRef}
        scale={hovered ? 2.3 : 2.0}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <icosahedronGeometry args={[1, 1]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          thickness={0.3}
          chromaticAberration={0.06}
          anisotropy={0.3}
          distortion={0.2}
          distortionScale={0.3}
          temporalDistortion={0.2}
          iridescence={1}
          iridescenceIOR={1}
          iridescenceThicknessRange={[0, 1400]}
          color="#10b981"
          roughness={0.1}
          transmission={0.98}
          ior={1.5}
        />
      </mesh>
    </Float>
  );
}

/* ─── Wireframe overlay ─── */
function WireframeIcosahedron() {
  const ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.x = state.clock.elapsedTime * 0.15 + 0.5;
    ref.current.rotation.y = state.clock.elapsedTime * 0.2 + 0.5;
    ref.current.position.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.3 + state.pointer.x * 0.5;
    ref.current.position.y = Math.cos(state.clock.elapsedTime * 0.2) * 0.3 + state.pointer.y * 0.3;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={ref} scale={2.15}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.08} />
      </mesh>
    </Float>
  );
}

/* ─── Orbiting polyhedra ─── */
function OrbitingShapes() {
  const groupRef = useRef<THREE.Group>(null);

  const shapes = useMemo(() => {
    return Array.from({ length: 18 }, (_, i) => ({
      position: [
        Math.cos((i / 18) * Math.PI * 2) * (3 + Math.random() * 2),
        (Math.random() - 0.5) * 3,
        Math.sin((i / 18) * Math.PI * 2) * (3 + Math.random() * 2),
      ] as [number, number, number],
      scale: 0.06 + Math.random() * 0.12,
      speed: 0.2 + Math.random() * 0.5,
      color: ['#10b981', '#06b6d4', '#8b5cf6', '#f59e0b'][Math.floor(Math.random() * 4)],
      geometry: Math.floor(Math.random() * 3),
    }));
  }, []);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.05) * 0.1;
    }
  });

  return (
    <group ref={groupRef}>
      {shapes.map((shape, i) => (
        <Float key={i} speed={shape.speed} rotationIntensity={2} floatIntensity={1.5}>
          <mesh position={shape.position} scale={shape.scale}>
            {shape.geometry === 0 && <octahedronGeometry args={[1, 0]} />}
            {shape.geometry === 1 && <tetrahedronGeometry args={[1, 0]} />}
            {shape.geometry === 2 && <dodecahedronGeometry args={[1, 0]} />}
            <meshStandardMaterial
              color={shape.color}
              emissive={shape.color}
              emissiveIntensity={0.5}
              transparent
              opacity={0.6}
              roughness={0.3}
              metalness={0.8}
            />
          </mesh>
        </Float>
      ))}
    </group>
  );
}

/* ─── Floating ring accents ─── */
function FloatingRings() {
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ring1.current) {
      ring1.current.rotation.x = t * 0.3;
      ring1.current.rotation.z = t * 0.1;
    }
    if (ring2.current) {
      ring2.current.rotation.y = t * 0.25;
      ring2.current.rotation.z = t * -0.15;
    }
  });

  return (
    <>
      <mesh ref={ring1} scale={3.2}>
        <torusGeometry args={[1, 0.005, 16, 100]} />
        <meshBasicMaterial color="#10b981" transparent opacity={0.15} />
      </mesh>
      <mesh ref={ring2} scale={3.8} rotation={[Math.PI / 4, 0, Math.PI / 6]}>
        <torusGeometry args={[1, 0.003, 16, 100]} />
        <meshBasicMaterial color="#06b6d4" transparent opacity={0.1} />
      </mesh>
    </>
  );
}

/* ─── Scene lights ─── */
function SceneLights() {
  return (
    <>
      <ambientLight intensity={0.15} />
      <directionalLight position={[5, 5, 5]} intensity={0.5} color="#ffffff" />
      <pointLight position={[-3, 2, -3]} intensity={0.8} color="#10b981" distance={10} />
      <pointLight position={[3, -2, 3]} intensity={0.5} color="#8b5cf6" distance={10} />
      <pointLight position={[0, 3, 0]} intensity={0.3} color="#06b6d4" distance={8} />
    </>
  );
}

/* ─── Main Hero Scene export ─── */
export default function HeroScene() {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 7], fov: 45 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <SceneLights />
        <Stars
          radius={50}
          depth={80}
          count={3000}
          factor={3}
          saturation={0.2}
          fade
          speed={0.5}
        />
        <GlassIcosahedron />
        <WireframeIcosahedron />
        <OrbitingShapes />
        <FloatingRings />
      </Canvas>
    </div>
  );
}
