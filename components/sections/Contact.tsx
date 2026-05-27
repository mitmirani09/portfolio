'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Mail, ArrowRight, MapPin, Clock } from 'lucide-react';
import { useState } from 'react';

export function Contact() {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [errors, setErrors] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const MAX_CHARS = 2500;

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
        <section className="relative overflow-hidden px-4 py-16 md:px-6 md:py-24 lg:px-8 lg:py-32">
            {/* Background effects */}
            <div className="absolute inset-0 -z-10">
                <div className="absolute top-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
                <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl"></div>
            </div>

            <div className="mx-auto w-full max-w-7xl">
                <motion.div
                    className="mx-auto mb-12 max-w-3xl space-y-4 text-center md:mb-16"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                >
                    <motion.p
                        className="text-sm font-semibold uppercase tracking-[0.22em] text-blue-400 md:text-base"
                        variants={itemVariants}
                    >
                        Get In Touch
                    </motion.p>
                    <motion.h2
                        className="text-balance text-3xl font-bold sm:text-4xl md:text-5xl"
                        variants={itemVariants}
                    >
                        Let&apos;s Work Together
                    </motion.h2>
                    <motion.p
                        className="mx-auto max-w-2xl text-base text-slate-400 sm:text-lg md:text-xl"
                        variants={itemVariants}
                    >
                        Have a project in mind? I&apos;d love to hear from you. Reach out directly or fill out the form below.
                    </motion.p>
                </motion.div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-10 xl:gap-14">
                    {/* Contact Form */}
                    <motion.div
                        className="flex h-full w-full flex-col rounded-2xl border border-slate-700/50 bg-slate-900/40 p-5 shadow-[0_20px_60px_-35px_rgba(59,130,246,0.55)] backdrop-blur-sm sm:p-6 md:p-8"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="mb-6 space-y-2">
                            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-blue-300/90">Send a Message</p>
                            <h3 className="text-2xl font-semibold text-white md:text-3xl">Let&apos;s build something great</h3>
                        </div>

                        <form onSubmit={handleSubmit} className="flex flex-1 flex-col justify-between space-y-5 md:space-y-6" noValidate>
                            <motion.div variants={itemVariants}>
                                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                                    Name
                                </label>
                                <Input
                                    id="name"
                                    name="name"
                                    type="text"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Your name"
                                    className={`h-12 rounded-xl border-slate-700 bg-slate-950/70 text-white placeholder:text-slate-500 focus:ring-blue-500 ${errors.name ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
                                />
                                {errors.name && <p className="text-red-400 text-xs mt-1.5">{errors.name}</p>}
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                                    Email
                                </label>
                                <Input
                                    id="email"
                                    name="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="your@email.com"
                                    className={`h-12 rounded-xl border-slate-700 bg-slate-950/70 text-white placeholder:text-slate-500 focus:ring-blue-500 ${errors.email ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
                                />
                                {errors.email && <p className="text-red-400 text-xs mt-1.5">{errors.email}</p>}
                            </motion.div>

                            <motion.div variants={itemVariants}>
                                <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                                    Message
                                </label>
                                <Textarea
                                    id="message"
                                    name="message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    placeholder="Tell me about your project..."
                                    rows={5}
                                    className={`min-h-32 rounded-xl border-slate-700 bg-slate-950/70 text-white placeholder:text-slate-500 focus:ring-blue-500 resize-none ${errors.message ? 'border-red-500 focus:border-red-500' : 'focus:border-blue-500'}`}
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
                                    className="group h-12 w-full rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 text-white shadow-[0_10px_30px_-15px_rgba(59,130,246,0.75)] transition-all hover:cursor-pointer hover:from-blue-700 hover:to-purple-700 disabled:opacity-70"
                                >
                                    {isSubmitting ? 'Sending...' : submitStatus === 'success' ? 'Message Sent!' : 'Send Message'}
                                    {!isSubmitting && submitStatus !== 'success' && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                                </Button>
                                {submitStatus === 'error' && <p className="text-red-400 text-sm text-center mt-3">Failed to send message. Please try again.</p>}
                                {submitStatus === 'success' && <p className="text-emerald-400 text-sm text-center mt-3">Message sent successfully! I'll get back to you soon.</p>}
                            </motion.div>
                        </form>
                    </motion.div>

                    {/* Contact Info & Social Links */}
                    <motion.div
                        className="flex h-full w-full flex-col justify-between rounded-2xl border border-slate-700/50 bg-slate-900/30 p-5 backdrop-blur-sm sm:p-6 md:p-8"
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                    >
                        <div className="space-y-6 md:space-y-7">
                            {/* Email */}
                            <motion.div variants={itemVariants} className="rounded-xl border border-slate-700/60 bg-slate-900/50 p-4 sm:p-5">
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-blue-500/30 bg-blue-600/20">
                                        <Mail className="w-5 h-5 text-blue-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">Email</h3>
                                </div>
                                <p className="text-sm text-slate-300">
                                    miranimit.mm@gmail.com
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    I&apos;ll respond within 24 hours
                                </p>
                            </motion.div>

                            {/* Location */}
                            <motion.div variants={itemVariants} className="rounded-xl border border-slate-700/60 bg-slate-900/50 p-4 sm:p-5">
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-purple-500/30 bg-purple-600/20">
                                        <MapPin className="w-5 h-5 text-purple-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">Location</h3>
                                </div>
                                <p className="text-sm text-slate-300">
                                    Mumbai, India
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Available for remote projects worldwide
                                </p>
                            </motion.div>

                            {/* Response Time */}
                            <motion.div variants={itemVariants} className="rounded-xl border border-slate-700/60 bg-slate-900/50 p-4 sm:p-5">
                                <div className="mb-3 flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-emerald-500/30 bg-emerald-600/20">
                                        <Clock className="w-5 h-5 text-emerald-400" />
                                    </div>
                                    <h3 className="text-lg font-semibold text-white">Availability</h3>
                                </div>
                                <p className="text-sm text-slate-300">
                                    Open to new opportunities
                                </p>
                                <p className="mt-1 text-sm text-slate-500">
                                    Currently accepting projects
                                </p>
                            </motion.div>
                        </div>

                        {/* Social Links */}
                        <motion.div
                            className="mt-8 space-y-4 border-t border-slate-700/50 pt-6 md:pt-8"
                            variants={containerVariants}
                        >
                            <p className="text-sm font-semibold text-slate-300">Connect With Me</p>
                            <div className="flex flex-wrap gap-3">
                                <motion.a
                                    href="https://github.com/mitmirani09"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -4 }}
                                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 transition-all hover:border-blue-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-github"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                                </motion.a>

                                <motion.a
                                    href="https://www.linkedin.com/in/mit-mirani/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    whileHover={{ scale: 1.1, y: -4 }}
                                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 transition-all hover:border-blue-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-linkedin"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" /><rect width="4" height="12" x="2" y="9" /><circle cx="4" cy="4" r="2" /></svg>
                                </motion.a>

                                <motion.a
                                    href="mailto:miranimit.mm@gmail.com"
                                    whileHover={{ scale: 1.1, y: -4 }}
                                    className="flex h-12 w-12 items-center justify-center rounded-lg border border-slate-700 bg-slate-800/50 text-slate-300 transition-all hover:border-blue-500/50 hover:text-white hover:shadow-[0_0_15px_rgba(59,130,246,0.3)]"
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
