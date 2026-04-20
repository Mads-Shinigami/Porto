/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

const projects: Project[] = [
  {
    id: '01',
    title: 'Ethereal Cloud',
    description: 'A cloud infrastructure monitoring dashboard built for scale.',
    image: 'https://picsum.photos/seed/cloud/800/600',
    tags: ['React', 'D3.js', 'Go'],
    link: '#',
  },
  {
    id: '02',
    title: 'Nexus OS',
    description: 'An experimental web-based operating system interface.',
    image: 'https://picsum.photos/seed/nexus/800/600',
    tags: ['Next.js', 'Three.js', 'Tailwind'],
    link: '#',
  },
  {
    id: '03',
    title: 'Vertex Analytics',
    description: 'Real-time data visualization platform for e-commerce.',
    image: 'https://picsum.photos/seed/vertex/800/600',
    tags: ['React', 'TypeScript', 'Node'],
    link: '#',
  },
];

export default function Projects() {
  return (
    <section id="work" className="py-32 px-8 sm:px-16 space-y-16">
      <div className="flex items-end justify-between border-b border-white/5 pb-8">
        <h2 className="text-6xl font-light tracking-tighter uppercase">Selected Work</h2>
        <div className="text-[10px] tracking-[0.2em] uppercase text-white/30 hidden sm:block">
          (03) Case Studies
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
        {projects.map((project, idx) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: idx * 0.1 }}
            className="group cursor-pointer project-card bg-bg-secondary border border-border-dim p-8 flex flex-col justify-between h-[320px] transition-all duration-300 hover:border-accent-gold"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-3xl font-light serif text-white group-hover:text-accent-gold transition-colors">{project.title}</h3>
                <ArrowUpRight className="w-5 h-5 text-text-dim group-hover:text-white transition-colors" />
              </div>
              <p className="text-text-dim text-sm leading-relaxed max-w-sm">{project.description}</p>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] tracking-widest uppercase px-3 py-1 border border-border-accent text-text-dim">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
