import * as THREE from 'three';

/**
 * Maps a scroll value (0-1) to a rotation in radians
 * @param scrollProgress Progress from 0 to 1
 * @param maxRotation Maximum rotation in radians (default: 2π)
 */
export const scrollToRotation = (
  scrollProgress: number,
  maxRotation: number = Math.PI * 2
): number => {
  return scrollProgress * maxRotation;
};

/**
 * Calculates parallax offset based on scroll position and depth
 * @param scrollProgress Progress from 0 to 1
 * @param depth Depth value (0 = no parallax, 1 = full parallax)
 * @param maxOffset Maximum offset in units
 */
export const calculateParallaxOffset = (
  scrollProgress: number,
  depth: number,
  maxOffset: number = 10
): number => {
  return scrollProgress * maxOffset * depth;
};

/**
 * Interpolates between two values based on scroll progress
 */
export const lerp = (start: number, end: number, progress: number): number => {
  return start + (end - start) * progress;
};

/**
 * Clamps a value between min and max
 */
export const clamp = (value: number, min: number, max: number): number => {
  return Math.min(Math.max(value, min), max);
};

/**
 * Eases scroll progress using easeInOutCubic
 */
export const easeInOutCubic = (t: number): number => {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
};

/**
 * Maps scroll velocity to a rotation speed multiplier
 * @param velocity Current scroll velocity in pixels/second
 * @param sensitivity How sensitive the rotation is to velocity (default: 0.001)
 * @param maxMultiplier Maximum rotation speed multiplier (default: 3)
 */
export const velocityToRotationSpeed = (
  velocity: number,
  sensitivity: number = 0.001,
  maxMultiplier: number = 3
): number => {
  const multiplier = Math.abs(velocity) * sensitivity;
  return clamp(1 + multiplier, 1, maxMultiplier);
};

/**
 * Converts an RGB color to a THREE.Color
 */
export const rgbToThreeColor = (r: number, g: number, b: number): THREE.Color => {
  return new THREE.Color(r / 255, g / 255, b / 255);
};

/**
 * Gets a point on a spiral curve based on time/progress
 */
export const spiralPoint = (
  progress: number,
  radius: number = 5,
  height: number = 10,
  turns: number = 3
): [number, number, number] => {
  const angle = progress * Math.PI * 2 * turns;
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const y = progress * height - height / 2;
  return [x, y, z];
};

/**
 * Generates a smooth random walk value
 */
export const smoothRandom = (
  seed: number,
  time: number,
  frequency: number = 1,
  amplitude: number = 1
): number => {
  return Math.sin(seed + time * frequency * 0.001) * amplitude;
};
