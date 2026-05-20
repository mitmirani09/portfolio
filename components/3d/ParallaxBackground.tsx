'use client';

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useScrollContext } from '@/hooks/useScrollContext';
import { Mesh } from 'three';
import { smoothRandom, velocityToRotationSpeed } from '@/lib/3d-utils';

interface ParallaxBackgroundProps {
  intensity?: number;
  speed?: number;
  color1?: string;
  color2?: string;
  particleCount?: number;
}

const ParticleField = ({
  intensity = 1,
  speed = 0.5,
  particleCount = 50,
}: ParallaxBackgroundProps) => {
  const groupRef = useRef<Mesh>(null);
  const { scrollVelocity, scrollYProgress } = useScrollContext();
  const particlesRef = useRef<Mesh[]>([]);

  useFrame(() => {
    if (groupRef.current) {
      // Rotate entire field based on scroll velocity
      const rotationSpeed = velocityToRotationSpeed(scrollVelocity, 0.0001, 1.5);
      groupRef.current.rotation.x += 0.0001 * speed * rotationSpeed;
      groupRef.current.rotation.y += 0.0002 * speed * rotationSpeed;
      groupRef.current.rotation.z += 0.00015 * speed * rotationSpeed;

      // Move field based on scroll progress
      const yOffset = scrollYProgress.get() * 10;
      groupRef.current.position.y = yOffset;
    }
  });

  return (
    <group ref={groupRef as any}>
      {Array.from({ length: particleCount }).map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
          ]}
          ref={(el) => {
            if (el) particlesRef.current[i] = el;
          }}
        >
          <sphereGeometry args={[0.1, 8, 8]} />
          <meshStandardMaterial
            color={`hsl(${Math.random() * 360}, 70%, 60%)`}
            emissive={`hsl(${Math.random() * 360}, 70%, 50%)`}
            emissiveIntensity={0.5}
          />
        </mesh>
      ))}
    </group>
  );
};

export function ParallaxBackground({
  intensity = 1,
  speed = 0.5,
  color1 = '#0284c7',
  color2 = '#6d28d9',
  particleCount = 50,
}: ParallaxBackgroundProps) {
  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        opacity: 0.15,
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      <Canvas
        style={{ height: '100%', width: '100%' }}
        camera={{ position: [0, 0, 10], fov: 75 }}
      >
        <ambientLight intensity={0.3} />
        <pointLight position={[10, 10, 10]} intensity={0.5} color={color1} />
        <pointLight position={[-10, -10, 10]} intensity={0.5} color={color2} />
        <ParticleField
          intensity={intensity}
          speed={speed}
          particleCount={particleCount}
        />
      </Canvas>
    </div>
  );
}
