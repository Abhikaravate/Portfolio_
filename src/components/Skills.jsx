import { motion } from 'framer-motion';
import { SKILLS } from '../data';
import { Code2, MonitorPlay, Server, Database, Wrench } from 'lucide-react';

const CATS = {
  Languages: { icon: <Code2 size={22} />,      colorKey: 'primary'       },
  Frontend:  { icon: <MonitorPlay size={22} />, colorKey: 'accent'        },
  Backend:   { icon: <Server size={22} />,      colorKey: 'primary'       },
  Databases: { icon: <Database size={22} />,    colorKey: 'accent'        },
  Tools:     { icon: <Wrench size={22} />,      colorKey: 'accent-light'  },
};

export default function Skills() {
  const container = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.07 } } };
  const item = { hidden: { opacity: 0, scale: 0.85 }, show: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 130 } } };

  return (
    <section id="skills" className="py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg-alt)' }}>
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)', backgroundSize: '50px 50px', maskImage: 'radial-gradient(ellipse 60% 60% at 50% 50%, black 20%, transparent 100%)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <h2 className="text-5xl font-extrabold mb-4 tracking-tight" style={{ color: 'var(--text)' }}>
            Core <span className="text-gradient">Competencies</span>
          </h2>
          <p className="text-lg font-light max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
            Technologies I use to build scalable, high-impact products.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {Object.entries(SKILLS).map(([category, skills]) => (
            <motion.div key={category}
              initial="hidden" whileInView="show" viewport={{ once: true, margin: '-40px' }} variants={container}
              whileHover={{ y: -8 }} transition={{ type: 'spring', stiffness: 200 }}
              className="rounded-[2rem] p-8 relative overflow-hidden border group transition-all duration-400 cursor-default"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 4px 20px var(--shadow)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.boxShadow = '0 12px 40px var(--shadow-md)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = '0 4px 20px var(--shadow)'; }}
            >
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full blur-[80px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{ backgroundColor: 'var(--glow-accent)' }} />

              <div className="flex items-center gap-4 mb-8 relative z-10">
                <div className="p-3 rounded-xl" style={{ color: 'var(--accent)', backgroundColor: 'var(--glow-accent)', border: '1px solid var(--border)' }}>
                  {CATS[category]?.icon || <Code2 size={22} />}
                </div>
                <h3 className="text-xl font-bold" style={{ color: 'var(--text)' }}>{category}</h3>
              </div>

              <div className="flex flex-wrap gap-2.5 relative z-10">
                {skills.map((skill, sIdx) => (
                  <motion.div key={skill} variants={item}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ repeat: Infinity, duration: 3 + sIdx * 0.3, ease: 'easeInOut', delay: sIdx * 0.15 }}
                    className="px-4 py-2 rounded-xl text-sm font-semibold cursor-default transition-all duration-300 border"
                    style={{ backgroundColor: 'var(--surface-2)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'var(--glow-accent)'; e.currentTarget.style.color = 'var(--primary)'; e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.transform = 'translateY(-3px)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.transform = ''; }}>
                    {skill}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
