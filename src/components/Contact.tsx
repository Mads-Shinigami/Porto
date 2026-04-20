/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, Github, Twitter, Linkedin, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-8 sm:px-16 bg-white/[0.03] rounded-t-[4rem]">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-16 h-16 rounded-full bg-white text-black flex items-center justify-center mb-12"
          >
            <Mail className="w-8 h-8" />
          </motion.div>
          
          <h2 className="text-7xl sm:text-8xl font-light tracking-tighter">
            LET'S <br />
            <span className="opacity-40 italic">CONNECT.</span>
          </h2>
          
          <p className="text-luxury text-xl max-w-md">
            Currently open to new roles, collaboration requests, or just a coffee chat.
          </p>

          <div className="flex gap-6">
            {[Github, Twitter, Linkedin].map((Icon, i) => (
              <a key={i} href="#" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-6 bg-black p-12 rounded-3xl border border-white/5 shadow-2xl">
          <div className="space-y-4">
            <label className="text-[10px] tracking-[0.2em] uppercase text-white/30">Email Address</label>
            <input 
              type="email" 
              placeholder="hello@example.com"
              className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-xl font-light"
            />
          </div>
          <div className="space-y-4 pt-6">
            <label className="text-[10px] tracking-[0.2em] uppercase text-white/30">Your Message</label>
            <textarea 
              rows={4}
              placeholder="Tell me about your project..."
              className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-white transition-colors text-xl font-light resize-none"
            />
          </div>
          
          <button className="w-full mt-8 group flex items-center justify-center gap-2 py-6 rounded-sm bg-accent-gold text-black font-semibold uppercase tracking-widest hover:brightness-110 transition-all">
            Send Message <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </section>
  );
}
