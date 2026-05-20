'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { ExternalLink, MousePointerIcon } from 'lucide-react';
import { useRef } from 'react';

type Project = {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    image: string;
    span: string;
    featured?: boolean;
    sourceUrl?: string;
    liveUrl?: string;
};

const projects: Project[] = [
    {
        id: 1,
        title: 'NexusWizard',
        description: 'Scalable SaaS healthcare platform featuring a secure Role-Based Access Control (RBAC) system, automated appointment scheduling via React Big Calendar, and dynamic clinical intake forms.',
        technologies: ['Next.js 14', 'Supabase', 'Zustand', 'TypeScript'],
        image: '/nexus.jpg',
        span: 'md:col-span-1 md:row-span-1',
        liveUrl: 'https://app.nexuswizard.com/',
    },
    {
        id: 2,
        title: 'NetlabPortal',
        description: 'Internal operational portal that digitized OPF/CIF workflows. Integrated automated PDF generation logic to eliminate manual formatting, achieving 100% error-free data validation.',
        technologies: ['React', 'Node.js', 'Workflow Automation'],
        image: '/portal.jpg',
        span: 'md:col-span-1 md:row-span-1',
        liveUrl: 'https://netlab-portal.netlify.app/',
    },
    {
        id: 3,
        title: 'SyncBoard',
        description: 'A real-time collaborative whiteboard environment supporting concurrent users. Architected with bi-directional WebSocket communication for zero-latency drawing synchronization and a custom multi-layer rendering engine.',
        technologies: ['Next.js', 'Socket.io', 'Konva.js', 'MongoDB', 'TypeScript'],
        image: '/syncboard.jpg',
        span: 'md:col-span-1 md:row-span-1',
        featured: true,
        sourceUrl: 'https://github.com/mitmirani09/syncboard',
        liveUrl: '#',
    },
];

interface ProjectCardProps {
    project: Project;
}

function ProjectCard({ project }: ProjectCardProps) {
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={cardRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            whileHover={{ scale: 1.05 }}
            style={{
                rotateX,
                rotateY,
                perspective: 1200,
            }}
            className="group relative flex flex-col h-full w-full overflow-hidden rounded-2xl border border-slate-700/50 bg-slate-900/50 backdrop-blur-sm transition-all duration-300"
        >
            {/* Neon glow on hover */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-blue-600/10 to-purple-600/10 pointer-events-none z-0"></div>

            {/* 1. Image Section with Parallax */}
            <motion.div 
                className="relative w-full h-48 md:h-64 shrink-0 overflow-hidden border-b border-slate-700/50 z-10 bg-slate-800/50"
                style={{ y: useTransform(x, [-100, 100], [5, -5]) }}
            >
                <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </motion.div>

            {/* 2 & 3. Content Section */}
            <div className="relative flex flex-col flex-1 p-6 z-10">
                {/* 2. Title & Description */}
                <div className="mb-6">
                    <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                        {project.title}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed">
                        {project.description}
                    </p>
                </div>

                {/* 3. Stack and Buttons */}
                <div className="mt-auto space-y-6">
                    {/* Technology tags */}
                    <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                            <span
                                key={tech}
                                className="px-3 py-1 bg-slate-800/80 border border-slate-700/50 rounded-full text-xs text-slate-300 group-hover:border-blue-500/30 group-hover:text-blue-300 transition-all duration-300"
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-4 pt-2">
                        {project.liveUrl && (
                            <motion.a
                                href={project.liveUrl}
                                target={project.liveUrl.startsWith('http') ? "_blank" : undefined}
                                rel={project.liveUrl.startsWith('http') ? "noopener noreferrer" : undefined}
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-2 text-sm font-medium text-white hover:text-blue-400 transition-colors cursor-pointer"
                            >
                                <ExternalLink className="w-4 h-4" />
                                <span>Live Demo</span>
                            </motion.a>
                        )}
                        {project.sourceUrl && (
                            <motion.a
                                href={project.sourceUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                whileHover={{ scale: 1.05 }}
                                className="flex items-center gap-2 text-sm font-medium text-white hover:text-purple-400 transition-colors cursor-pointer"
                            >
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                                <span>Source Code</span>
                            </motion.a>
                        )}
                    </div>
                </div>
            </div>
        </motion.div>
    );
}

export function Projects() {
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.15, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
    };

    return (
        <section className="relative py-20 md:py-32 px-4 md:px-6 lg:px-8 overflow-hidden bg-slate-950">
            {/* Background effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-3xl"></div>
                <div className="absolute bottom-1/3 right-0 w-96 h-96 bg-purple-600/5 rounded-full blur-3xl"></div>
            </div>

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
                            Deployed Systems
                        </p>
                    </motion.div>

                    <motion.h2
                        className="text-4xl md:text-5xl font-bold text-white tracking-tight"
                        variants={itemVariants}
                    >
                        Featured Architecture
                    </motion.h2>
                    <motion.p
                        className="text-lg text-slate-400 max-w-2xl font-light"
                        variants={itemVariants}
                    >
                        A selection of production-grade applications showcasing my ability to build complex, scalable web infrastructure from the ground up.
                    </motion.p>
                </motion.div>

                {/* The grid is set up for 3 items to fit perfectly */}
                <motion.div
                    className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(300px,_auto)]"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-50px" }}
                >
                    {projects.map((project) => (
                        <motion.div key={project.id} variants={itemVariants} className={`${project.span} h-full`}>
                            <ProjectCard project={project} />
                        </motion.div>
                    ))}
                </motion.div>

                {/* View More Projects Button */}
                <motion.div 
                    className="mt-16 flex justify-center"
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.a 
                        href="https://github.com/mitmirani09"
                        target="_blank"
                        rel="noopener noreferrer"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="group relative inline-flex items-center justify-center gap-3 rounded-full bg-slate-900 border border-slate-700 px-8 py-4 text-sm font-semibold text-white shadow-xl transition-all hover:bg-slate-800 hover:border-blue-500/50 hover:shadow-blue-500/20"
                    >
                        <span>View More Projects on GitHub</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github transition-transform group-hover:scale-110"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    </motion.a>
                </motion.div>
            </div>
        </section >
    );
}
