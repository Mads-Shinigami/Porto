/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

const experiences = [
  {
    role: 'Senior Frontend Lead',
    company: 'Visionary Tech UI',
    period: '2022 — Present',
    description: 'Leading design and development for core dashboard products used by 1M+ monthly users.'
  },
  {
    role: 'Full Stack Engineer',
    company: 'Innovate Labs',
    period: '2020 — 2022',
    description: 'Architected high-performance real-time analytics platforms using React and Go.'
  },
  {
    role: 'UI/UX Designer',
    company: 'Creative Pixel',
    period: '2018 — 2020',
    description: 'Bridging the gap between brand identity and digital interfaces for national startups.'
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 px-8 sm:px-16">
      <div className="max-w-4xl mx-auto space-y-16">
        <h2 className="text-[10vw] font-light tracking-tighter opacity-10">LEGACY</h2>
        
        <div className="space-y-0 border-t border-white/10">
          {experiences.map((exp, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-4 py-12 border-b border-white/5 hover:bg-white/[0.01] transition-colors group px-4"
            >
              <div className="text-luxury text-sm font-mono md:col-span-1 mb-4 md:mb-0">
                {exp.period}
              </div>
              <div className="md:col-span-3 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <h3 className="text-3xl font-light serif group-hover:text-accent-gold transition-all duration-300">{exp.role}</h3>
                  <div className="text-sm tracking-widest uppercase text-white/30">{exp.company}</div>
                </div>
                <p className="text-luxury text-lg max-w-2xl">
                  {exp.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
