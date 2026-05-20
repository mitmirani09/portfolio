'use client';

import { useState, Suspense } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { ArrowRight, Settings, Sliders, Sparkles, Terminal } from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import dynamic from 'next/dynamic';
import { useScrollContext } from '@/hooks/useScrollContext';

const ScrollResponsiveGeometry = dynamic(
  () => import('@/components/3d/ScrollResponsiveGeometry').then((mod) => ({ default: mod.ScrollResponsiveGeometry })),
  { ssr: false }
);

type Theme = 'default' | 'cyberpunk' | 'minimal';

export function Hero() {
    // --- STATE MANAGEMENT FOR THE SANDBOX ---
    const [theme, setTheme] = useState<Theme>('default');
    const [radius, setRadius] = useState(8); // Controls border-radius
    const [glowEnabled, setGlowEnabled] = useState(true);
    const { scrollY, scrollVelocity } = useScrollContext();

    // Dynamic Theme Dictionaries
    const themes = {
        default: {
            bgGlow: 'bg-blue-500/40',
            textGradient: 'from-blue-400 via-purple-400 to-pink-400',
            primaryBtn: 'bg-blue-600 hover:bg-blue-700 text-white',
            panelBg: 'bg-slate-900/50 border-slate-700/30',
        },
        cyberpunk: {
            bgGlow: 'bg-yellow-500/40',
            textGradient: 'from-yellow-400 via-red-500 to-fuchsia-500',
            primaryBtn: 'bg-yellow-500 hover:bg-yellow-600 text-slate-950 font-bold',
            panelBg: 'bg-slate-950 border-yellow-500/50',
        },
        minimal: {
            bgGlow: 'bg-slate-400/20',
            textGradient: 'from-slate-200 via-slate-400 to-slate-200',
            primaryBtn: 'bg-white hover:bg-slate-200 text-slate-900',
            panelBg: 'bg-black border-slate-800',
        }
    };

    const currentTheme = themes[theme];

    const scrollTo = (id: string) => {
        const element = document.getElementById(id);
        if (element) {
            const yOffset = -80;
            const y = element.getBoundingClientRect().top + window.scrollY + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    // Framer Motion Variants
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' as const } },
    };

    return (
        <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center transition-colors duration-500">
            {/* 3D Background Elements */}
            <div className="absolute inset-0 z-0 pointer-events-none opacity-40">
                <Suspense fallback={null}>
                    <Canvas style={{ height: '100%', width: '100%' }}>
                        <ambientLight intensity={0.3} />
                        <pointLight position={[10, 10, 10]} intensity={0.5} />
                        {/* Floating 3D Shapes */}
                        <group position={[-4, 2, -5]}>
                          <mesh>
                            <boxGeometry args={[1.5, 1.5, 1.5]} />
                            <meshStandardMaterial color="#60a5fa" emissive="#0284c7" wireframe />
                          </mesh>
                        </group>
                        <group position={[4, -2, -4]}>
                          <mesh rotation={[0.5, 0.5, 0]}>
                            <sphereGeometry args={[1.2, 32, 32]} />
                            <meshStandardMaterial color="#a78bfa" emissive="#6d28d9" wireframe />
                          </mesh>
                        </group>
                        <group position={[0, -3, -3]}>
                          <mesh rotation={[0, 0.3, 0]}>
                            <torusGeometry args={[1.5, 0.4, 16, 100]} />
                            <meshStandardMaterial color="#f472b6" emissive="#be185d" wireframe />
                          </mesh>
                        </group>
                      </Canvas>
                </Suspense>
            </div>

            {/* Dynamic Background Glow */}
            {glowEnabled && (
                <div className="absolute inset-0 z-0 pointer-events-none transition-opacity duration-500 overflow-hidden">
                    {/* Orbiting outer circles */}
                    <motion.div 
                        className="absolute inset-0 origin-center"
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 25, ease: "linear" }}
                    >
                        <div className={`absolute -top-20 -left-20 w-[30rem] h-[30rem] ${currentTheme.bgGlow} rounded-full blur-[100px] opacity-80`}></div>
                        <div className={`absolute -bottom-20 -right-20 w-[30rem] h-[30rem] ${currentTheme.bgGlow} rounded-full blur-[100px] opacity-80`}></div>
                    </motion.div>
                    
                    {/* Center gradient circle fading outwards */}
                    <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[25rem] h-[25rem] md:w-[35rem] md:h-[35rem] ${currentTheme.bgGlow} rounded-full blur-[100px] md:blur-[120px]`}></div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 relative z-10">
                <motion.div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center" variants={containerVariants} initial="hidden" animate="visible">

                    {/* LEFT COLUMN: The Target (Reacts to state) */}
                    <motion.div className="space-y-8 lg:col-span-7 xl:col-span-8" variants={containerVariants}>
                        <motion.div variants={itemVariants} className="space-y-4">
                            <motion.div className="flex items-center gap-2 text-slate-400 text-sm font-mono tracking-widest uppercase">
                                <Terminal className="w-4 h-4" />
                                <span>Welcome to my digital space</span>
                            </motion.div>

                            <motion.h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight text-white transition-all duration-500">
                                <span className={`bg-gradient-to-r ${currentTheme.textGradient} bg-clip-text text-transparent transition-all duration-500`}>
                                    Full-Stack Developer
                                </span>
                                <span className="block mt-2">& Creative Technologist</span>
                            </motion.h1>
                        </motion.div>

                        <motion.p className="text-lg md:text-xl text-slate-300 max-w-lg leading-relaxed" variants={itemVariants}>
                            High-end full-stack development that balances technical rigor with aesthetic precision. Crafting scalable architectures and fluid user experiences.
                        </motion.p>

                        <motion.div className="flex flex-wrap gap-4 pt-6" variants={itemVariants}>
                            {/* Buttons react to border-radius and theme state */}
                            <Button
                                onClick={() => scrollTo('projects')}
                                size="lg"
                                className={`${currentTheme.primaryBtn} hover:cursor-pointer gap-2 group transition-all duration-300`}
                                style={{ borderRadius: `${radius}px` }}
                            >
                                View My Work
                                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </Button>
                            <Button
                                onClick={() => scrollTo('contact')}
                                size="lg"
                                variant="outline"
                                className="border-slate-600 hover:cursor-pointer text-slate-600 hover:bg-slate-800 hover:text-white transition-all duration-300"
                                style={{ borderRadius: `${radius}px` }}
                            >
                                Hire Me
                            </Button>
                        </motion.div>
                    </motion.div>

                    {/* RIGHT COLUMN: The Control Panel (Drives the state) */}
                    <motion.div variants={itemVariants} className="relative w-full max-w-md mx-auto lg:ml-auto lg:col-span-5 xl:col-span-4">
                        <div
                            className={`${currentTheme.panelBg} backdrop-blur-xl border p-6 shadow-2xl transition-all duration-500`}
                            style={{ borderRadius: `${radius + 4}px` }}
                        >
                            {/* Fake Window Header */}
                            <div className="flex items-center justify-between mb-8 border-b border-slate-700/50 pb-4">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/80"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/80"></div>
                                </div>
                                <div className="flex items-center gap-2 text-slate-400 text-xs font-mono">
                                    <Settings className="w-3 h-3" />
                                    <span>sandbox_config.json</span>
                                </div>
                            </div>

                            {/* Controls */}
                            <div className="space-y-8 font-mono text-sm">

                                {/* Theme Selector */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-slate-300">
                                        <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-purple-400" /> theme_preset</span>
                                        <span className="text-slate-500 text-xs">string</span>
                                    </div>
                                    <div className="grid grid-cols-3 gap-2">
                                        {(['default', 'cyberpunk', 'minimal'] as Theme[]).map((t) => (
                                            <button
                                                key={t}
                                                onClick={() => setTheme(t)}
                                                style={{ borderRadius: `${radius}px` }}
                                                className={`py-2 text-xs transition-all border ${theme === t ? 'bg-slate-800 border-blue-500 text-white' : 'border-slate-700/50 text-slate-400 hover:bg-slate-800/50'}`}
                                            >
                                                {t}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Border Radius Slider */}
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between text-slate-300">
                                        <span className="flex items-center gap-2"><Sliders className="w-4 h-4 text-blue-400" /> border_radius</span>
                                        <span className="text-blue-400 font-bold">{radius}px</span>
                                    </div>
                                    <input
                                        type="range"
                                        min="0"
                                        max="32"
                                        value={radius}
                                        onChange={(e) => setRadius(Number(e.target.value))}
                                        className="w-full h-1 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-blue-500"
                                    />
                                </div>

                                {/* Glow Toggle */}
                                <div className="space-y-3 pt-2">
                                    <div className="flex items-center justify-between text-slate-300">
                                        <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-yellow-400" /> ambient_glow</span>
                                        <button
                                            onClick={() => setGlowEnabled(!glowEnabled)}
                                            className={`relative inline-flex h-5 w-9 items-center rounded-full transition-colors ${glowEnabled ? 'bg-blue-500' : 'bg-slate-700'}`}
                                        >
                                            <span className={`inline-block h-3 w-3 transform rounded-full bg-white transition-transform ${glowEnabled ? 'translate-x-5' : 'translate-x-1'}`} />
                                        </button>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </motion.div>

                </motion.div>
            </div>
        </section>
    );
}
