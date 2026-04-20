/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { 
  Code2, 
  Cpu, 
  Figma, 
  Globe, 
  Layers, 
  Layout, 
  Smartphone, 
  Terminal 
} from 'lucide-react';

const skills = [
  { name: 'Frontend Architecture', icon: Layout, description: 'Single-page applications with performant React.' },
  { name: 'Backend Systems', icon: Terminal, description: 'Scalable APIs and real-time data streaming.' },
  { name: 'Full-stack JS', icon: Code2, description: 'Full lifecycle development with Node/TypeScript.' },
  { name: 'Design Systems', icon: Figma, description: 'Component libraries and brand consistency.' },
  { name: 'Cloud Native', icon: Cpu, description: 'Serverless deployments and containerization.' },
  { name: 'Performance', icon: Globe, description: 'Optimizing for Core Web Vitals and SEO.' },
  { name: 'Mobile Ready', icon: Smartphone, description: 'Responsive first development for all screens.' },
  { name: 'Interactions', icon: Layers, description: 'High-end animations and micro-interactions.' },
];

export default function Skills() {
  return (
    <section className="py-32 px-12 bg-bg-secondary border-y border-border-dim">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        <div className="lg:col-span-1 space-y-4">
          <h2 className="text-4xl font-light tracking-tighter serif uppercase text-white">TECHNICAL <br />STACK</h2>
          <p className="text-text-dim text-sm leading-relaxed">
            Building digital environments that balance aesthetic precision with functional integrity.
          </p>
        </div>
        
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {skills.map((skill, idx) => (
            <motion.div 
              key={skill.name}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.05 }}
              className="p-8 border border-border-accent bg-bg-primary rounded-sm hover:border-accent-gold transition-all duration-500 group"
            >
              <skill.icon className="w-8 h-8 mb-6 text-text-muted group-hover:text-accent-gold transition-colors" />
              <h3 className="text-[11px] font-semibold tracking-[0.2em] uppercase mb-2 text-white">{skill.name}</h3>
              <p className="text-text-dim text-xs lowercase leading-relaxed">{skill.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
