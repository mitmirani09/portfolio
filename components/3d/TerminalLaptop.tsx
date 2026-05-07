'use client';

import { useGLTF, Html, Float } from '@react-three/drei';
import { useEffect, useState } from 'react';

// 1. The Terminal UI (Standard HTML/CSS)
const TerminalScreen = () => {
    const [textIndex, setTextIndex] = useState(0);
    const lines = [
        "guest@portfolio:~$ ./init_profile.sh",
        "> Booting developer environment...",
        "> Loading core modules: React, Next.js, TypeScript",
        "> Initializing backend: Supabase (RLS & Edge Functions: ONLINE)",
        "> Styling engine: Tailwind CSS injected.",
        "> System Status: Full-Stack capabilities fully operational.",
        "guest@portfolio:~$ "
    ];

    useEffect(() => {
        const timer = setInterval(() => {
            setTextIndex((prev) => (prev < lines.length ? prev + 1 : prev));
        }, 800); // Typing speed
        return () => clearInterval(timer);
    }, [lines.length]);

    return (
        <div className="bg-[#0D1117] text-emerald-400 p-8 rounded-lg border-2 border-slate-700 h-full w-full font-mono text-2xl flex flex-col shadow-2xl overflow-hidden">
            <div className="flex gap-2 mb-6">
                <div className="w-4 h-4 rounded-full bg-red-500"></div>
                <div className="w-4 h-4 rounded-full bg-yellow-500"></div>
                <div className="w-4 h-4 rounded-full bg-green-500"></div>
            </div>
            {lines.slice(0, textIndex).map((line, i) => (
                <p key={i} className={`mb-3 ${line.startsWith('>') ? 'text-slate-300' : 'text-emerald-400'}`}>
                    {line}
                </p>
            ))}
            {textIndex >= lines.length && (
                <p className="animate-pulse mt-2">_</p>
            )}
        </div>
    );
};

// 2. The 3D Laptop Wrapper
export default function TerminalLaptop() {
    // Make sure 'laptop.glb' is in your public folder!
    const { scene } = useGLTF('/laptop.glb');

    return (
        <Float rotationIntensity={0.4} floatIntensity={1.5} speed={2}>
            <primitive object={scene} position={[0, -1, 0]} scale={1.2} />

            {/* CRITICAL: You will need to tweak the position and rotation below
              to make the terminal sit perfectly flush against the screen of 
              whatever specific laptop model you downloaded.
            */}
            <Html
                transform
                occlude
                position={[0, 1.45, -1.2]} // [Left/Right, Up/Down, Forward/Backward]
                rotation={[-0.25, 0, 0]}   // Tilt it to match the screen angle
                className="w-[900px] h-[550px]" // Dimensions of the HTML div
                distanceFactor={1.2} // Scales the HTML down to fit the 3D space
            >
                <TerminalScreen />
            </Html>
        </Float>
    );
}