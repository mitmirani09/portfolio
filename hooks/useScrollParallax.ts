'use client';

import { useScroll, useTransform, MotionValue } from 'framer-motion';
import { useRef } from 'react';

interface UseScrollParallaxOptions {
  offset?: Array<string>; // Offset for scroll tracking
  range?: [number, number]; // Range to map output
  outputRange?: [number, number]; // Output values
}

/**
 * Advanced parallax hook that maps scroll progress to any value
 * Useful for creating depth-based parallax effects
 */
export function useScrollParallax(
  options: UseScrollParallaxOptions = {}
): { parallaxValue: MotionValue<number>; scrollYProgress: MotionValue<number> } {
  const {
    offset = ['start end', 'end start'] as any,
    range = [0, 1],
    outputRange = [0, 100],
  } = options;

  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: offset as any,
  });

  const parallaxValue = useTransform(scrollYProgress, range, outputRange);

  return { parallaxValue, scrollYProgress };
}

/**
 * Hook for detecting when an element is in viewport with scroll context
 */
export function useInViewportScroll() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start center', 'center start'],
  });

  return { ref, scrollYProgress };
}
