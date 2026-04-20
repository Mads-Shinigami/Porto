/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ArrowDownRight } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen flex flex-col justify-center px-8 sm:px-16 overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120vw] h-[120vh] bg-radial from-white/[0.03] to-transparent pointer-events-none" />
      
      <div className="relative z-10 space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex items-center gap-4 text-xs font-bold tracking-[0.3em] uppercase text-white/40"
        >
          <div className="w-12 h-[1px] bg-white/20" />
          AVAILABLE FOR NEW PROJECTS
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-[12vw] sm:text-[8vw] font-light leading-[0.9] tracking-tight serif"
        >
          Selected <span className="italic text-accent-gold">Artifacts</span> & <br />
          Digital <span className="italic">Environments</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="max-w-md text-luxury text-lg"
        >
          Crafting high-performance digital experiences with precision and passion. 
          Focusing on the intersection of design and technology.
        </motion.p>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-12 right-12 flex flex-col items-end gap-2"
      >
        <div className="text-[10px] tracking-widest uppercase text-white/30">Scroll to explore</div>
        <ArrowDownRight className="w-6 h-6 text-white/50 animate-bounce" />
      </motion.div>
    </section>
  );
}
