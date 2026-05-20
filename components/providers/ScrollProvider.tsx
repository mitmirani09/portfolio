'use client';

import React, { ReactNode } from 'react';
import { MotionConfig } from 'framer-motion';

interface ScrollProviderProps {
  children: ReactNode;
}

/**
 * Provides global motion configuration for smooth scroll animations
 * and 3D parallax effects throughout the application
 */
export function ScrollProvider({ children }: ScrollProviderProps) {
  return (
    <MotionConfig
      reducedMotion="user"
      transition={{
        type: 'spring',
        damping: 25,
        stiffness: 120,
        mass: 1,
      }}
    >
      {children}
    </MotionConfig>
  );
}
