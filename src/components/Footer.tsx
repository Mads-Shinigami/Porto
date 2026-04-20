/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function Footer() {
  return (
    <footer className="py-12 px-12 border-t border-border-dim flex flex-col sm:flex-row justify-between items-center gap-6 bg-bg-primary text-text-muted">
      <div className="text-[11px] tracking-[0.1em] uppercase">
        © 2026 ARYA SUTRA Portfolio Architecture
      </div>
      
      <div className="flex gap-12 text-[11px] tracking-[0.1em] uppercase">
        <div className="hidden lg:block text-text-dim">Based in Jakarta, ID</div>
        <div className="hidden lg:block text-text-dim">Local Time 22:14 GMT+7</div>
        <a href="#" className="hover:text-accent-gold transition-colors">Available for Commissions</a>
      </div>
    </footer>
  );
}
