import { motion } from 'framer-motion';
import { EXPERIENCE, EDUCATION } from '../data';
import { Briefcase, GraduationCap, Calendar } from 'lucide-react';

const TimelineCard = ({ item, colorA, colorB, side }) => (
  <motion.div
    initial={{ opacity: 0, x: side === 'left' ? -30 : 30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className="relative group"
  >
    <div className="absolute -left-[31px] top-3 w-4 h-4 rounded-full border-4 transition-all duration-300 group-hover:scale-125"
      style={{ borderColor: colorA, backgroundColor: 'var(--bg)', boxShadow: `0 0 0 4px ${colorA}22` }} />
    <div className="p-7 rounded-2xl border transition-all duration-300 group-hover:-translate-y-2 relative overflow-hidden"
      style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 4px 20px var(--shadow)' }}
      onMouseEnter={(e) => { e.currentTarget.style.borderColor = colorB; e.currentTarget.style.boxShadow = `0 12px 40px var(--shadow-md)`; }}
      onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = '0 4px 20px var(--shadow)'; }}>
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
        style={{ background: `linear-gradient(135deg, ${colorA}08, transparent)` }} />
      <h4 className="text-xl font-bold mb-1 leading-snug" style={{ color: 'var(--text)' }}>{item.role || item.degree}</h4>
      <p className="font-semibold mb-3" style={{ color: colorA }}>{item.company || item.institution}</p>
      <div className="inline-flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-full mb-4 border"
        style={{ color: colorA, borderColor: `${colorA}30`, backgroundColor: `${colorA}10` }}>
        <Calendar size={13} /> {item.duration}
      </div>
      {item.score && (
        <span className="ml-2 text-xs font-bold px-3 py-1.5 rounded-full text-white"
          style={{ background: 'linear-gradient(135deg, #1A3D63, #4A7FA7)' }}>{item.score}</span>
      )}
      {item.description && <p className="text-sm leading-relaxed font-light relative z-10" style={{ color: 'var(--text-muted)' }}>{item.description}</p>}
    </div>
  </motion.div>
);

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse 50% 40% at 80% 50%, var(--glow-primary) 0%, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-20">
          <h2 className="text-5xl font-extrabold mb-4 tracking-tight" style={{ color: 'var(--text)' }}>
            Journey & <span className="text-gradient">Experience</span>
          </h2>
          <p className="text-lg font-light" style={{ color: 'var(--text-muted)' }}>My academic path and professional trajectory.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Work */}
          <div>
            <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="text-2xl font-bold flex items-center gap-3 mb-10" style={{ color: 'var(--text)' }}>
              <span className="p-2 rounded-xl border" style={{ color: 'var(--accent)', backgroundColor: 'var(--glow-accent)', borderColor: 'var(--border)' }}>
                <Briefcase size={22} />
              </span>
              Work
            </motion.h3>
            <div className="relative pl-7">
              <motion.div initial={{ height: 0 }} whileInView={{ height: '100%' }} viewport={{ once: true }} transition={{ duration: 1.4 }}
                className="absolute left-0 top-2 bottom-0 w-[2px] rounded-full"
                style={{ background: 'linear-gradient(to bottom, #4A7FA7, rgba(74,127,167,0.05))' }} />
              <div className="space-y-10">
                {EXPERIENCE.map((exp, idx) => (
                  <TimelineCard key={idx} item={exp} colorA="#4A7FA7" colorB="rgba(74,127,167,0.35)" side="left" />
                ))}
              </div>
            </div>
          </div>

          {/* Education */}
          <div>
            <motion.h3 initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              className="text-2xl font-bold flex items-center gap-3 mb-10" style={{ color: 'var(--text)' }}>
              <span className="p-2 rounded-xl border" style={{ color: 'var(--primary)', backgroundColor: 'var(--glow-primary)', borderColor: 'var(--border)' }}>
                <GraduationCap size={22} />
              </span>
              Education
            </motion.h3>
            <div className="relative pl-7">
              <motion.div initial={{ height: 0 }} whileInView={{ height: '100%' }} viewport={{ once: true }} transition={{ duration: 1.4 }}
                className="absolute left-0 top-2 bottom-0 w-[2px] rounded-full"
                style={{ background: 'linear-gradient(to bottom, #1A3D63, rgba(26,61,99,0.05))' }} />
              <div className="space-y-10">
                {EDUCATION.map((edu, idx) => (
                  <TimelineCard key={idx} item={edu} colorA="#1A3D63" colorB="rgba(26,61,99,0.35)" side="right" />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
