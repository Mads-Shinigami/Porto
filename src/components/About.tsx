/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-32 px-8 sm:px-16 border-t border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24">
        <div className="space-y-8">
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-5xl font-light tracking-tighter"
          >
            I BUILD TOOLS THAT <br />
            <span className="opacity-40 italic">EMPOWER PEOPLE.</span>
          </motion.h2>
          
          <div className="space-y-6 text-luxury text-xl max-w-xl">
            <p>
              With over 5 years of experience in the digital space, I specialize in 
              building complex web applications that are both beautiful and functional.
            </p>
            <p>
              My approach is user-centric, ensuring every line of code serves a purpose 
              and every interaction feels natural. I believe in software that 
              works invisibly and solves real problems.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-12">
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-white serif">08+</div>
            <div className="text-[10px] tracking-[0.1em] uppercase text-text-muted">Years Exp.</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-white serif">42</div>
            <div className="text-[10px] tracking-[0.1em] uppercase text-text-muted">Projects</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-white serif">12+</div>
            <div className="text-[10px] tracking-[0.1em] uppercase text-text-muted">Archives</div>
          </div>
          <div className="space-y-2">
            <div className="text-4xl font-semibold text-white serif">100%</div>
            <div className="text-[10px] tracking-[0.1em] uppercase text-text-muted">Integrity</div>
          </div>
        </div>
      </div>
    </section>
  );
}
