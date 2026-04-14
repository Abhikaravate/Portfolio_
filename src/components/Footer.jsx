import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../data';

export default function Footer() {
  return (
    <footer className="relative py-14 text-center overflow-hidden border-t"
      style={{ backgroundColor: 'var(--bg-alt)', borderColor: 'var(--border)' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px"
        style={{ background: 'linear-gradient(to right, transparent, rgba(74,127,167,0.5), rgba(179,207,229,0.4), transparent)' }} />

      <div className="relative z-10 flex flex-col items-center gap-5">
        <motion.span
          animate={{ backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{ backgroundSize: '200% 200%', backgroundImage: 'linear-gradient(135deg, #0A1931, #4A7FA7, #B3CFE5, #4A7FA7, #0A1931)' }}
          className="text-2xl font-extrabold tracking-tighter text-transparent bg-clip-text inline-block"
        >
          {PERSONAL_INFO.name}.
        </motion.span>

        <p className="text-sm font-medium" style={{ color: 'var(--text-subtle)' }}>
          © {new Date().getFullYear()} — All rights reserved.
        </p>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest">
          <span style={{ color: 'var(--text-subtle)' }}>Built with</span>
          <span className="px-2 py-1 rounded border" style={{ backgroundColor: 'var(--glow-accent)', color: 'var(--accent)', borderColor: 'var(--border)' }}>React</span>
          <span style={{ color: 'var(--text-subtle)' }}>&</span>
          <span className="px-2 py-1 rounded border" style={{ backgroundColor: 'var(--glow-primary)', color: 'var(--primary)', borderColor: 'var(--border)' }}>Tailwind</span>
        </div>
      </div>
    </footer>
  );
}
