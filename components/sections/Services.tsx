'use client';

import { motion } from 'framer-motion';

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
                className="group relative p-6 rounded-xl border border-slate-700/50 bg-slate-900/30 hover:bg-slate-900/50 hover:border-blue-500/30 transition-all duration-300"
                variants={itemVariants}
                whileHover={{ y: -5 }}
              >
                {/* Gradient background on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/5 group-hover:to-purple-600/5 rounded-xl transition-all duration-300"></div>

                <div className="relative space-y-3">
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
