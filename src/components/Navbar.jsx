import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Sparkles, Sun, Moon } from 'lucide-react';

const NAV_LINKS = [
  { name: 'About',      href: '#about',      id: 'about' },
  { name: 'Skills',     href: '#skills',     id: 'skills' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Projects',   href: '#projects',   id: 'projects' },
];

export default function Navbar({ theme, toggleTheme }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
      for (const { id } of NAV_LINKS) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 200) setActive(id);
      }
    };
    window.addEventListener('scroll', onScroll);
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}
    >
      {/* Frosted backdrop */}
      <div className={`absolute inset-0 transition-all duration-500 ${scrolled ? 'opacity-100' : 'opacity-0'}`}
        style={{ backgroundColor: 'var(--bg)', opacity: scrolled ? 0.88 : 0, backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)', borderBottom: '1px solid var(--border)', boxShadow: '0 2px 20px var(--shadow)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center relative z-10">

        {/* Logo */}
        <a href="#" className="flex items-center gap-2 text-xl font-extrabold tracking-tight shrink-0 group"
          style={{ color: 'var(--text)' }}>
          <div className="p-1.5 rounded-lg transition-colors duration-300"
            style={{ backgroundColor: 'var(--glow-accent)' }}>
            <Sparkles size={18} style={{ color: 'var(--accent)' }} />
          </div>
          Abhijeet<span style={{ color: 'var(--accent)' }}>.</span>
        </a>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center space-x-1 rounded-full px-2 py-1.5 border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 2px 12px var(--shadow)' }}>
          {NAV_LINKS.map(({ name, href, id }) => {
            const isActive = active === id;
            return (
              <a key={name} href={href}
                className="relative px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300"
                style={{ color: isActive ? 'var(--primary)' : 'var(--text-muted)' }}>
                {isActive && (
                  <motion.div layoutId="nav-pill" className="absolute inset-0 rounded-full"
                    style={{ backgroundColor: 'var(--glow-accent)', border: '1px solid var(--border-hover)' }}
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }} />
                )}
                <span className="relative z-10">{name}</span>
              </a>
            );
          })}
        </div>

        {/* Right controls */}
        <div className="hidden md:flex items-center gap-3">
          {/* Theme Toggle */}
          <button onClick={toggleTheme}
            className="p-2.5 rounded-full border transition-all duration-300 hover:scale-110"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--accent)', boxShadow: '0 2px 8px var(--shadow)' }}
            aria-label="Toggle theme">
            <motion.div
              key={theme}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}>
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </motion.div>
          </button>

          {/* Hire Me */}
          <a href="#contact"
            className="px-6 py-2.5 rounded-full text-white font-bold text-sm transition-all duration-300 hover:-translate-y-0.5"
            style={{ backgroundColor: 'var(--surface-2)', background: 'linear-gradient(135deg, var(--primary), var(--accent))', boxShadow: '0 4px 14px var(--glow-primary)' }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 6px 24px var(--glow-accent)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 14px var(--glow-primary)'}>
            Hire Me
          </a>
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <button onClick={toggleTheme}
            className="p-2 rounded-xl border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--accent)' }}>
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-xl border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)' }}>
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
            className="md:hidden absolute top-full left-0 w-full overflow-hidden border-b"
            style={{ backgroundColor: 'var(--bg)', backdropFilter: 'blur(20px)', borderColor: 'var(--border)' }}>
            <div className="flex flex-col py-6 px-8 space-y-4">
              {NAV_LINKS.map(({ name, href, id }) => (
                <a key={name} href={href} onClick={() => setMobileOpen(false)}
                  className="py-2.5 text-base font-bold border-b transition-colors"
                  style={{ color: active === id ? 'var(--primary)' : 'var(--text-muted)', borderColor: 'var(--border)' }}>
                  {name}
                </a>
              ))}
              <a href="#contact" onClick={() => setMobileOpen(false)}
                className="py-4 mt-2 text-center rounded-xl text-white font-bold text-base"
                style={{ background: 'linear-gradient(135deg, #1A3D63, #4A7FA7)' }}>
                Hire Me
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
