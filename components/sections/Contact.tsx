'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, ArrowRight, MapPin, Clock } from 'lucide-react';
import { useState, useRef } from 'react';

export function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const MAX_CHARS = 2500;
    
    // 3D perspective effect for contact cards
    const cardRef = useRef<HTMLDivElement>(null);
    const x = useMotionValue(0);
    const y = useMotionValue(0);
    const rotateX = useTransform(y, [-100, 100], [10, -10]);
    const rotateY = useTransform(x, [-100, 100], [-10, 10]);

    const handleCardMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        x.set(e.clientX - centerX);
        y.set(e.clientY - centerY);
    };

    const handleCardMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: {
            opacity: 1, y: 0, transition: { duration: 0.6 },
        },
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        if (name === 'message' && value.length > MAX_CHARS) return;
        setFormData((prev) => ({ ...prev, [name]: value }));
        setErrors((prev) => ({ ...prev, [name]: '' })); // clear error on type
    };

    const validateForm = () => {
        const newErrors = { name: '', email: '', message: '' };
        let isValid = true;

        if (!formData.name.trim()) {
            newErrors.name = 'Name is required';
            isValid = false;
        }

        if (!formData.email.trim()) {
            newErrors.email = 'Email is required';
            isValid = false;
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = 'Please enter a valid email address';
            isValid = false;
        }

        if (!formData.message.trim()) {
            newErrors.message = 'Message is required';
            isValid = false;
        }

        setErrors(newErrors);
        return isValid;
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!validateForm()) return;

        setIsSubmitting(true);
        setSubmitStatus('idle');

        try {
            // Inside Contact.tsx handleSubmit
            console.log(process.env.NEXT_PUBLIC_WEB_FORM_ACCESS_KEY);  // 👈 THIS FIX
            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
                body: JSON.stringify({
                    access_key: process.env.NEXT_PUBLIC_WEB_FORM_ACCESS_KEY, // Use the key directly or a public env var
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                }),
            });

            const result = await response.json();
            if (result.success) {
                setSubmitStatus('success');
                setFormData({ name: '', email: '', message: '' });
                setTimeout(() => setSubmitStatus('idle'), 5000);
            } else {
                setSubmitStatus('error');
            }
        } catch (error) {
            setSubmitStatus('error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="relative py-20 md:py-32 px-4 md:px-6 lg:px-8 overflow-hidden">
            {/* Background effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-4xl mx-auto">
                <motion.div
                    className="space-y-4 text-center mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.p
                        className="text-blue-400 text-lg font-semibold tracking-widest uppercase"
                        variants={itemVariants}
                    >
                        Get In Touch
                    </motion.p>
                    <motion.h2
                        className="text-4xl md:text-5xl font-bold text-balance"
                        variants={itemVariants}
                    >
                        Let&apos;s Work Together
                    </motion.h2>
                    <motion.p
                        className="text-xl text-slate-400 max-w-2xl mx-auto"
                        variants={itemVariants}
                    >
                        Have a project in mind? I&apos;d love to hear from you. Reach out directly or fill out the form below.
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div
                        className="space-y-6"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                            <motion.div variants={itemVariants}>
                                <label htmlFor="name" className="block text-sm font-medium text-slate-300 mb-2">
                                    Name
                                </label>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className={`bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:ring-blue-500 ${errors.name ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
                                />
                                {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                                    Email
                                </label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    className={`bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:ring-blue-500 ${errors.email ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
                                />
                                {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <label htmlFor="message" className="block text-sm font-medium text-slate-300 mb-2">
                                    Message
                                </label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about your project..."
                                    rows={5}
                                    className={`bg-slate-900/50 border-slate-700 text-white placeholder:text-slate-500 focus:ring-blue-500 resize-none ${errors.message ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
                                />
                                <div className="flex justify-between items-center mt-1.5">
                                    <p className="text-red-400 text-xs">{errors.message}</p>
                                    <p className="text-slate-500 text-xs text-right ml-auto">
                                        {formData.message.length}/{MAX_CHARS}
                                    </p>
                                </div>
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <Button
                                    type="submit"
                                    size="lg"
                                    disabled={isSubmitting}
                                    className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white gap-2 group disabled:opacity-70"
                                >
                                    {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                                    {!isSubmitting && submitStatus !== 'success' && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                                </Button>
                                {submitStatus === 'error' && <p className="text-red-400 text-sm text-center mt-3">Failed to send message. Please try again.</p>}
                                {submitStatus === 'success' && <p className="text-emerald-400 text-sm text-center mt-3">Message sent successfully! I'll get back to you soon.</p>}
                            </motion.div>
                        </form>
                    </motion.div>

                    {/* Contact Info & Social Links - With 3D Effect */}
                    <motion.div
                        ref={cardRef}
                        onMouseMove={handleCardMouseMove}
                        onMouseLeave={handleCardMouseLeave}
                        style={{
                            rotateX,
                            rotateY,
                            perspective: 1200,
                        }}
                        className="flex flex-col justify-between rounded-2xl p-8 bg-gradient-to-br from-slate-900/50 to-slate-950/50 border border-slate-700/30 backdrop-blur-sm transition-all duration-300"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="space-y-8">
                            {/* Email */}
                            <motion.div variants={itemVariants} className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center">
                                        <Mail className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">Email</h3>
                                </div>
                                <p className="text-slate-400 text-sm">
                                    miranimit.mm@gmail.com
                                </p>
                                <p className="text-slate-500 text-sm">
                                    I&apos;ll respond within 24 hours
                                </p>
                            </motion.div>

                            {/* Location */}
                            <motion.div variants={itemVariants} className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-purple-600/20 border border-purple-500/30 flex items-center justify-center">
                                        <MapPin className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">Location</h3>
                                </div>
                                <p className="text-slate-400 text-sm">
                                    Mumbai, India
                                </p>
                                <p className="text-slate-500 text-sm">
                                    Available for remote projects worldwide
                                </p>
                            </motion.div>

                            {/* Response Time */}
                            <motion.div variants={itemVariants} className="space-y-3">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
                                        <Clock className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">Availability</h3>
                                </div>
                                <p className="text-slate-400 text-sm">
                                    Open to new opportunities
                                </p>
                                <p className="text-slate-500 text-sm">
                                    Currently accepting projects
                                </p>
                            </motion.div>
                        </div>

                        {/* Social Links */}
                        <motion.div
                            className="pt-8 border-t border-slate-700/50 space-y-4"
                            variants={containerVariants}
                        >
                            <p className="text-sm font-semibold text-slate-300">Connect With Me</p>
                            <div className="flex gap-3">
                                <motion.a
                                    href="https://github.com/mitmirani09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -4 }}
                                    className="w-12 h-12 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                                </motion.a>

                                <motion.a
                                    href="https://www.linkedin.com/in/mit-mirani/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -4 }}
                                    className="w-12 h-12 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                                </motion.a>

                                <motion.a
                                    href="mailto:miranimit.mm@gmail.com"
                                    whileHover={{ scale: 1.1, y: -4 }}
                                    className="w-12 h-12 rounded-lg bg-slate-800/50 border border-slate-700 flex items-center justify-center text-slate-300 hover:text-white hover:border-blue-500/50 hover:shadow-[0_0_15px_rgba(59,130,246,0.3)] transition-all"
                                >
                                    <Mail className="w-5 h-5" />
                                </motion.a>
                            </div>
                        </motion.div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
