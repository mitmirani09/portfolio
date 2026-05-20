'use client';

import { useScroll, useMotionValueEvent } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useMotionValue } from 'framer-motion';

export function useScrollContext() {
  const { scrollY, scrollYProgress } = useScroll();
  const [scrollVelocity, setScrollVelocity] = useState(0);
  const [isScrolling, setIsScrolling] = useState(false);
  const lastScrollY = useRef(0);
  const lastTime = useRef(Date.now());
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    const now = Date.now();
    const deltaTime = Math.max(1, now - lastTime.current) / 1000; // Convert to seconds
    const deltaScroll = latest - lastScrollY.current;
    const velocity = deltaScroll / deltaTime;

    setScrollVelocity(velocity);
    setIsScrolling(true);

    // Clear existing timeout
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    // Set timeout to mark as not scrolling after 150ms of inactivity
    scrollTimeoutRef.current = setTimeout(() => {
      setIsScrolling(false);
      setScrollVelocity(0);
    }, 150);

    lastScrollY.current = latest;
    lastTime.current = now;
  });

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  return {
    scrollY,
    scrollYProgress,
    scrollVelocity,
    isScrolling,
  };
}
