'use client';

import React, { useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Mesh } from 'three';
import { useScrollContext } from '@/hooks/useScrollContext';
import { velocityToRotationSpeed, smoothRandom } from '@/lib/3d-utils';

interface ScrollResponsiveGeometryProps {
  type?: 'box' | 'sphere' | 'torus' | 'cone';
  position?: [number, number, number];
  scale?: number | [number, number, number];
  color?: string;
  emissive?: string;
  intensity?: number;
  rotationAxis?: 'x' | 'y' | 'z' | 'all';
  scrollSensitivity?: number;
  wireframe?: boolean;
}

const GeometryObject: React.FC<ScrollResponsiveGeometryProps> = ({
  type = 'box',
  position = [0, 0, 0],
  scale = 1,
  color = '#ffffff',
  emissive = '#000000',
  intensity = 0.5,
  rotationAxis = 'y',
  scrollSensitivity = 0.01,
  wireframe = false,
}) => {
  const meshRef = useRef<Mesh>(null);
  const { scrollY, scrollVelocity } = useScrollContext();
  const rotationSpeedRef = useRef(0.005);
  const time = useRef(0);

  useFrame(() => {
    if (!meshRef.current) return;

    time.current += 0.01;
    const speedMultiplier = velocityToRotationSpeed(scrollVelocity, scrollSensitivity, 2);

    // Apply rotation based on scroll
    const rotationAmount = rotationSpeedRef.current * speedMultiplier;

    switch (rotationAxis) {
      case 'x':
        meshRef.current.rotation.x += rotationAmount;
        break;
      case 'y':
        meshRef.current.rotation.y += rotationAmount;
        break;
      case 'z':
        meshRef.current.rotation.z += rotationAmount;
        break;
      case 'all':
        meshRef.current.rotation.x += rotationAmount * 0.7;
        meshRef.current.rotation.y += rotationAmount;
        meshRef.current.rotation.z += rotationAmount * 0.5;
        break;
    }

    // Add subtle floating motion
    const floatY = smoothRandom(position[1] as number, time.current, 2, 0.1);
    meshRef.current.position.y = (position[1] as number) + floatY;
  });

  const geometryProps = {
    position,
    scale,
  };

  const materialProps = {
    color,
    emissive,
    wireframe,
  };

  return (
    <>
      {type === 'box' && (
        <mesh ref={meshRef} {...geometryProps}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
      )}
      {type === 'sphere' && (
        <mesh ref={meshRef} {...geometryProps}>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
      )}
      {type === 'torus' && (
        <mesh ref={meshRef} {...geometryProps}>
          <torusGeometry args={[1, 0.4, 16, 100]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
      )}
      {type === 'cone' && (
        <mesh ref={meshRef} {...geometryProps}>
          <coneGeometry args={[1, 2, 32]} />
          <meshStandardMaterial {...materialProps} />
        </mesh>
      )}
      <pointLight position={[5, 5, 5]} intensity={intensity} color={color} />
    </>
  );
};

export const ScrollResponsiveGeometry: React.FC<
  ScrollResponsiveGeometryProps & { canvasProps?: any }
> = (props) => {
  const { canvasProps, ...geometryProps } = props;

  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      style={{ pointerEvents: 'none' }}
      {...canvasProps}
    >
      <ambientLight intensity={0.5} />
      <GeometryObject {...geometryProps} />
    </Canvas>
  );
};
