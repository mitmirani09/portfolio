'use client';

import { motion } from 'framer-motion';
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Suspense } from 'react';
import { useScrollContext } from '@/hooks/useScrollContext';
import { Mesh } from 'three';


const experiences = [
  {
    title: 'Open to Opportunities',
    company: '',
    period: 'Present',
    description: 'Actively seeking software engineering roles where I can leverage my expertise in scalable architectures, modern frameworks, and fluid user experiences.',
    isCurrent: true,
  },
  {
    title: 'Full Stack Developer',
    company: 'Network Techlab India',
    period: 'Oct 2024 — March 2026',
    description: 'Architecting and developing full-stack web applications, integrating robust RESTful APIs, and optimizing database performance for highly scalable enterprise platforms.',
  },
  {
    title: 'Front End Developer Intern',
    company: 'Network Techlab India',
    period: 'Sep 2024 — Oct 2024',
    description: 'Developed highly responsive user interfaces, implemented modern state management solutions, and optimized runtime performance of complex dashboards.',
  },
];

// 3D Timeline Node Component
const TimelineNode = ({ isCurrent, index }: { isCurrent: boolean; index: number }) => {
  const meshRef = useRef<Mesh>(null);
  const { scrollVelocity } = useScrollContext();

  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.z += scrollVelocity * 0.0001 + 0.002;
      if (isCurrent) {
        meshRef.current.scale.x = 1.2 + Math.sin(Date.now() * 0.003) * 0.2;
        meshRef.current.scale.y = 1.2 + Math.sin(Date.now() * 0.003) * 0.2;
        meshRef.current.position.z = Math.sin(Date.now() * 0.002) * 0.3;
      }
    }
  });

  return (
    <mesh ref={meshRef} scale={isCurrent ? 1.2 : 1}>
      <boxGeometry args={[0.6, 0.6, 0.6]} />
      <meshStandardMaterial
        color={isCurrent ? '#60a5fa' : '#64748b'}
        emissive={isCurrent ? '#0284c7' : '#334155'}
        wireframe={isCurrent}
      />
    </mesh>
  );
};

export function Experience() {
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
      {/* Background effects */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Experience Section */}
        <motion.div
          className="mb-20"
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
              My Journey
            </motion.p>
            <motion.h2
              className="text-4xl md:text-5xl font-bold text-balance"
              variants={itemVariants}
            >
              Professional Experience
            </motion.h2>
          </motion.div>

          <div className="relative max-w-4xl mx-auto py-10">
            {/* The dashed line down the middle */}
            <div className="absolute left-[15px] md:left-1/2 top-0 bottom-0 w-px border-l-2 border-dashed border-slate-700/50 md:transform md:-translate-x-1/2"></div>

            <div className="space-y-20 relative">
              {experiences.map((exp, idx) => {
                const isLeft = idx % 2 === 0;
                
                return (
                  <motion.div 
                    key={idx} 
                    variants={itemVariants}
                    className={`relative flex items-center justify-between w-full ${isLeft ? 'md:flex-row-reverse' : ''}`}
                  >
                    {/* Spacer for opposite side (Desktop only) */}
                    <div className="hidden md:block w-5/12"></div>
                    
                    {/* The Dot with 3D Enhancement */}
                    <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 flex items-center justify-center w-8 h-8">
                      {exp.isCurrent ? (
                        <div className="relative w-4 h-4">
                          <Suspense fallback={null}>
                            <Canvas style={{ height: '100%', width: '100%' }}>
                              <ambientLight intensity={0.6} />
                              <pointLight position={[5, 5, 5]} intensity={0.5} />
                              <TimelineNode isCurrent={true} index={idx} />
                            </Canvas>
                          </Suspense>
                          <motion.div 
                            className="absolute inset-0 rounded-full bg-blue-400 shadow-[0_0_20px_4px_rgba(96,165,250,0.6)]"
                            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
                            transition={{ repeat: Infinity, duration: 2 }}
                          />
                        </div>
                      ) : (
                        <div className="w-3 h-3 rounded-full bg-slate-600 z-10"></div>
                      )}
                    </div>
                    
                    {/* Content */}
                    <div className={`w-full md:w-5/12 pl-12 md:pl-0 ${isLeft ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                      <div className="text-indigo-400 text-sm font-semibold mb-2 tracking-wide">
                        {exp.period}
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-1">
                        {exp.title}
                      </h3>
                      {exp.company && (
                        <h4 className="text-lg text-slate-300 font-medium mb-3">
                          {exp.company}
                        </h4>
                      )}
                      <p className="text-slate-400 text-sm leading-relaxed">
                        {exp.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>


      </div>
    </section>
  );
}
