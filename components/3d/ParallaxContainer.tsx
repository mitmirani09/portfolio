'use client';

import React, { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxContainerProps {
  children: ReactNode;
  offset?: number;
  className?: string;
  intensity?: number;
}

export const ParallaxContainer: React.FC<ParallaxContainerProps> = ({
  children,
  offset = 0,
  className = '',
  intensity = 1,
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  // Transform scroll progress to Y offset
  const y = useTransform(scrollYProgress, [0, 1], [0, -100 * intensity]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
