/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { NavItem } from '../types';

const items: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Work', href: '#work' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-12 py-8 bg-bg-primary/80 backdrop-blur-sm border-b border-border-dim"
    >
      <div className="text-2xl font-light tracking-widest uppercase serif">
        ARYA <span className="text-accent-gold">SUTRA</span>
      </div>
      
      <div className="hidden md:flex items-center gap-12">
        {items.map((item, idx) => (
          <a 
            key={item.label} 
            href={item.href}
            className={`text-[12px] font-medium tracking-[0.2em] uppercase transition-colors ${idx === 0 ? 'text-accent-gold' : 'text-text-muted hover:text-white'}`}
          >
            {item.label}
          </a>
        ))}
      </div>
    </motion.nav>
  );
}
