'use client';

import { motion } from 'framer-motion';
import { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useScrollContext } from '@/hooks/useScrollContext';
import { Mesh } from 'three';

const services = [
  {
    title: 'Web Development',
    description: 'Full-stack development with Next.js, React, and modern backend technologies.',
    icon: '💻',
  },
  {
    title: 'UI/UX Design',
    description: 'Custom interface design with focus on user experience and accessibility.',
    icon: '🎨',
  },
  {
    title: 'Consulting',
    description: 'Technical strategy and architecture planning for scalable applications.',
    icon: '🧠',
  },
  {
    title: 'Performance Optimization',
    description: 'App performance optimization, SEO, and lighthouse improvements.',
    icon: '⚡',
  },
  {
    title: 'API Development',
    description: 'RESTful and GraphQL API design and implementation.',
    icon: '🔌',
  },
  {
    title: 'Training & Mentoring',
    description: 'Code reviews, best practices training, and team mentorship.',
    icon: '📚',
  },
];

// 3D Floating Icon Component
const FloatingIcon = ({ index }: { index: number }) => {
  const meshRef = useRef<Mesh>(null);
  const { scrollVelocity } = useScrollContext();
  const time = useRef(0);

  useFrame(() => {
    if (meshRef.current) {
      time.current += 0.01;

      // Rotating motion
      meshRef.current.rotation.x += 0.005 + scrollVelocity * 0.00005;
      meshRef.current.rotation.y += 0.008 + scrollVelocity * 0.00008;
      meshRef.current.rotation.z += 0.003;

      // Floating motion (sine wave in Z axis)
      const floatZ = Math.sin(time.current + index) * 0.5;
      meshRef.current.position.z = floatZ;
    }
  });

  const colors = ['#60a5fa', '#a78bfa', '#f472b6', '#34d399', '#fbbf24', '#f87171'];
  const color = colors[index % colors.length];

  return (
    <mesh ref={meshRef}>
      <dodecahedronGeometry args={[0.5, 0]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.4} metalness={0.8} roughness={0.2} />
    </mesh>
  );
};

export function Services() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section className="relative py-20 md:py-32 px-4 md:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div className="space-y-4 mb-12" variants={containerVariants}>
            <motion.p
              className="text-blue-400 text-lg font-semibold tracking-widest uppercase"
              variants={itemVariants}
            >
              What I Offer
            </motion.p>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-balance text-white tracking-tight"
              variants={itemVariants}
            >
              Services & Expertise
            </motion.h2>
          </motion.div>

          <motion.div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="group relative p-6 rounded-xl border border-slate-700/50 bg-slate-900/30 hover:bg-slate-900/50 hover:border-blue-500/30 transition-all duration-300 overflow-hidden"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                {/* 3D Floating Icon Background */}
                <div className="absolute -top-8 -right-8 w-32 h-32 pointer-events-none opacity-30 group-hover:opacity-50 transition-opacity duration-300">
                  <Suspense fallback={null}>
                    <Canvas style={{ height: '100%', width: '100%' }}>
                      <ambientLight intensity={0.5} />
                      <pointLight position={[5, 5, 5]} intensity={0.5} />
                      <FloatingIcon index={index} />
                    </Canvas>
                  </Suspense>
                </div>

                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 rounded-xl transition-all duration-300"></div>

                <div className="relative space-y-3 z-10">
                  <p className="text-4xl">{service.icon}</p>
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
