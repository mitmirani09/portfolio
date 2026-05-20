'use client';

import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { MouseEvent, Suspense, useRef } from 'react';
import { Blocks, Braces, Code2, Database, Palette, Sparkles, Leaf, Cloud } from 'lucide-react';
import { Canvas, useFrame } from '@react-three/fiber';
import { useScrollContext } from '@/hooks/useScrollContext';
import { Mesh } from 'three';

// Refined, highly technical descriptions and sleek icons
const techs = [
    {
        name: 'Next.js',
        color: 'rgba(255, 255, 255, 0.15)', // Subtle white/grey glow
        icon: Blocks,
        description: 'App Router architecture, SSR, and API route optimization.',
    },
    {
        name: 'React',
        color: 'rgba(56, 189, 248, 0.15)', // React Blue glow
        icon: Code2,
        description: 'Complex state management, custom hooks, and memoization.',
    },
    {
        name: 'TypeScript',
        color: 'rgba(59, 130, 246, 0.15)', // TS Blue glow
        icon: Braces,
        description: 'Strict type safety, generic interfaces, and scalable patterns.',
    },
    {
        name: 'PostgreSQL',
        color: 'rgba(56, 189, 248, 0.15)', // Blue glow
        icon: Database,
        description: 'Advanced open-source relational database with robust ACID compliance.',
    },
    {
        name: 'MongoDB',
        color: 'rgba(16, 185, 129, 0.15)', // Green glow
        icon: Leaf,
        description: 'NoSQL document database for flexible, highly scalable data storage.',
    },
    {
        name: 'Supabase',
        color: 'rgba(16, 185, 129, 0.15)', // Emerald glow
        icon: Cloud,
        description: 'Backend-as-a-service, RLS policies, and Edge Functions.',
    },
    {
        name: 'Tailwind CSS',
        color: 'rgba(6, 182, 212, 0.15)', // Cyan glow
        icon: Palette,
        description: 'Utility-first responsive design and custom design systems.',
    },
    {
        name: 'Framer Motion',
        color: 'rgba(217, 70, 239, 0.15)', // Fuchsia glow
        icon: Sparkles,
        description: 'Physics-based UI animations and complex gesture tracking.',
    },
];

// 3D Rotating Cube Component
const TechCube = ({ color, index }: { color: string; index: number }) => {
    const meshRef = useRef<Mesh>(null);
    const { scrollVelocity } = useScrollContext();

    useFrame(() => {
        if (meshRef.current) {
            meshRef.current.rotation.x += 0.01;
            meshRef.current.rotation.y += 0.015 + scrollVelocity * 0.0001;
            meshRef.current.rotation.z += 0.005;
        }
    });

    const hexColor = color.match(/rgba\(([0-9, .]+)\)/)?.[1];
    const [r, g, b] = hexColor?.split(',').map(Number) || [255, 255, 255];

    return (
        <mesh ref={meshRef} position={[0, 0, 0]}>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshPhongMaterial
                color={`rgb(${r}, ${g}, ${b})`}
                emissive={`rgb(${Math.round(r * 0.5)}, ${Math.round(g * 0.5)}, ${Math.round(b * 0.5)})`}
                shininess={100}
            />
        </mesh>
    );
};

interface TechCardProps {
    tech: typeof techs[0];
    index: number;
}

function TechCard({ tech, index }: TechCardProps) {
    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    function handleMouseMove({ currentTarget, clientX, clientY }: MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const Icon = tech.icon;

    return (
        <div
            // Added h-full and flex column layout here
            className="group relative flex h-full w-full flex-col overflow-hidden rounded-xl border border-slate-800 bg-slate-950 px-8 py-10 shadow-2xl transition-all hover:border-slate-700"
            onMouseMove={handleMouseMove}
        >
            {/* 3D Cube background */}
            <div className="absolute -top-4 -right-4 w-32 h-32 pointer-events-none opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                <Suspense fallback={null}>
                    <Canvas style={{ height: '100%', width: '100%' }}>
                        <ambientLight intensity={0.5} />
                        <pointLight position={[5, 5, 5]} intensity={0.5} />
                        <TechCube color={tech.color} index={index} />
                    </Canvas>
                </Suspense>
            </div>
            {/* The Mouse-Tracking Spotlight */}
            <motion.div
                className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition duration-300 group-hover:opacity-100"
                style={{
                    background: useMotionTemplate`
                        radial-gradient(
                            400px circle at ${mouseX}px ${mouseY}px,
                            ${tech.color},
                            transparent 80%
                        )
                    `,
                }}
            />

            {/* Card Content */}
            {/* Added h-full here too */}
            <div className="relative z-10 flex h-full flex-col gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition-colors group-hover:border-slate-700 group-hover:text-white">
                    <Icon className="h-6 w-6" />
                </div>

                {/* Added flex-1 to allow this section to push the border down */}
                <div className="flex-1">
                    <h3 className="mb-2 text-xl font-semibold text-slate-100 tracking-tight">
                        {tech.name}
                    </h3>
                    <p className="text-sm leading-relaxed text-slate-400">
                        {tech.description}
                    </p>
                </div>

                {/* Added mt-auto to always pin this to the bottom */}
                <div className="mt-auto h-[2px] w-12 bg-slate-800 transition-all duration-300 group-hover:w-full group-hover:bg-slate-600 rounded-full" />
            </div>
        </div>
    );
}

export function TechStack() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section className="relative py-20 md:py-32 px-4 md:px-6 lg:px-8 overflow-hidden bg-slate-950/50">
            {/* Subtle background mesh gradient */}
            <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-slate-950"></div>

            <div className="max-w-7xl mx-auto">
                <motion.div
                    className="space-y-4 mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                >
                    <motion.div className="flex items-center gap-2" variants={itemVariants}>
                        <div className="h-[1px] w-8 bg-blue-500"></div>
                        <p className="text-blue-400 text-sm font-mono tracking-widest uppercase">
                            Architecture
                        </p>
                    </motion.div>

                    <motion.h2
                        className="text-4xl md:text-5xl font-bold text-white tracking-tight"
                        variants={itemVariants}
                    >
                        Core Technologies
                    </motion.h2>
                    <motion.p
                        className="text-lg text-slate-400 max-w-2xl font-light"
                        variants={itemVariants}
                    >
                        My primary arsenal for building secure backends and highly interactive, performant user interfaces.
                    </motion.p>
                </motion.div>

                <motion.div
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {techs.map((tech, index) => (
                        <motion.div key={tech.name} variants={itemVariants}>
                            <TechCard tech={tech} index={index} />
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
