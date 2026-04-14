import { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { PROJECTS } from '../data';
import { ExternalLink, Code2 } from 'lucide-react';

const TiltCard = ({ children }) => {
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(useSpring(y, { stiffness: 300, damping: 25 }), [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(useSpring(x, { stiffness: 300, damping: 25 }), [-0.5, 0.5], ['-8deg', '8deg']);
  const onMove = (e) => {
    if (!ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const onLeave = () => { x.set(0); y.set(0); };
  return (
    <motion.div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }} className="h-full">
      <div style={{ transform: 'translateZ(20px)' }} className="h-full">{children}</div>
    </motion.div>
  );
};

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const cats = ['All', 'AI', 'Backend', 'Frontend', 'Full Stack'];
  const filtered = filter === 'All' ? PROJECTS : PROJECTS.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-32 relative" style={{ backgroundColor: 'var(--bg-alt)' }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div>
            <h2 className="text-5xl font-extrabold mb-3 tracking-tight" style={{ color: 'var(--text)' }}>
              Featured <span className="text-gradient">Projects</span>
            </h2>
            <p className="text-lg font-light" style={{ color: 'var(--text-muted)' }}>A showcase of my highest-impact work.</p>
          </div>

          <div className="flex gap-2.5 overflow-x-auto pb-2 w-full md:w-auto">
            {cats.map(cat => {
              const active = filter === cat;
              return (
                <button key={cat} onClick={() => setFilter(cat)}
                  className="px-5 py-2.5 rounded-full text-sm font-bold whitespace-nowrap border transition-all"
                  style={active
                    ? { background: 'linear-gradient(135deg, #1A3D63, #4A7FA7)', color: '#fff', borderColor: 'transparent', boxShadow: '0 4px 14px rgba(74,127,167,0.35)' }
                    : { backgroundColor: 'var(--surface)', color: 'var(--text-muted)', borderColor: 'var(--border)', boxShadow: '0 1px 6px var(--shadow)' }
                  }>
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-9">
          <AnimatePresence mode="popLayout">
            {filtered.map((project) => (
              <motion.div layout key={project.id}
                initial={{ opacity: 0, scale: 0.88, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.88 }}
                transition={{ duration: 0.35 }} className="h-full">
                <TiltCard>
                  <div className="h-full rounded-[2rem] overflow-hidden border flex flex-col group transition-all duration-400"
                    style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 4px 20px var(--shadow)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.boxShadow = '0 16px 48px var(--shadow-md)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = '0 4px 20px var(--shadow)'; }}
                  >
                    {/* Image */}
                    <div className="relative h-52 overflow-hidden" style={{ backgroundColor: 'var(--surface-2)' }}>
                      <div className="absolute inset-0 z-10"
                        style={{ background: 'linear-gradient(to top, var(--surface) 0%, transparent 50%)' }} />
                      <img src={project.image} alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute top-4 left-4 z-20">
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold border backdrop-blur-sm"
                          style={{ color: 'var(--accent)', borderColor: 'var(--border-hover)', backgroundColor: 'var(--glow-accent)' }}>
                          {project.category}
                        </span>
                      </div>
                    </div>

                    {/* Body */}
                    <div className="p-7 flex flex-col flex-grow">
                      <h3 className="text-xl font-bold mb-1 transition-colors duration-300" style={{ color: 'var(--text)' }}
                        onMouseEnter={(e) => e.currentTarget.style.color = 'var(--accent)'}
                        onMouseLeave={(e) => e.currentTarget.style.color = 'var(--text)'}>
                        {project.title}
                      </h3>
                      <p className="text-sm font-semibold mb-4" style={{ color: 'var(--accent)' }}>{project.subtitle}</p>
                      <p className="text-sm font-light leading-relaxed mb-5 line-clamp-3 flex-grow" style={{ color: 'var(--text-muted)' }}>
                        {project.description}
                      </p>

                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((t, i) => (
                          <span key={i} className="text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded-md border"
                            style={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}>
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex justify-start items-center pt-5 border-t mt-auto" style={{ borderColor: 'var(--border)' }}>
                        <a href={project.github} target="_blank" rel="noopener noreferrer"
                          className="p-2 rounded-full border transition-all hover:scale-110"
                          style={{ borderColor: 'var(--border)', color: 'var(--text-subtle)', backgroundColor: 'var(--surface-2)' }}
                          onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.backgroundColor = 'var(--glow-accent)'; }}
                          onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-subtle)'; e.currentTarget.style.backgroundColor = 'var(--surface-2)'; }}>
                          <Code2 size={18} />
                        </a>
                      </div>
                    </div>
                  </div>
                </TiltCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
