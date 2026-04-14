import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { PERSONAL_INFO } from '../data';

const AnimatedCounter = ({ from, to, duration = 2, suffix = '' }) => {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  useEffect(() => {
    if (!isInView) return;
    let startTs = null;
    const step = (ts) => {
      if (!startTs) startTs = ts;
      const p = Math.min((ts - startTs) / (duration * 1000), 1);
      setCount(Math.floor(p * (to - from) + from));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [isInView, from, to, duration]);
  return <span ref={ref}>{count}{suffix}</span>;
};

const stats = [
  { label: 'Years of Edge',  value: 3,   suffix: '+' },
  { label: 'Projects Built', value: 10,  suffix: '+' },
  { label: 'Degrees',        value: 2,   suffix: ''  },
  { label: 'Satisfaction',   value: 100, suffix: '%' },
];

export default function About() {
  return (
    <section id="about" className="py-28 relative overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
        style={{ backgroundColor: 'var(--glow-accent)' }} />
      <div className="max-w-5xl mx-auto px-6 md:px-12 relative z-10">
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ duration: 0.8 }}
          className="relative overflow-hidden rounded-[2.5rem] p-10 md:p-16 border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 8px 48px var(--shadow-md)' }}>
          <div className="absolute top-0 right-0 w-56 h-56 rounded-full blur-[90px] opacity-50"
            style={{ background: 'linear-gradient(135deg, var(--glow-accent), var(--glow-primary))' }} />

          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 tracking-tight leading-tight">
            <span className="text-gradient">The Story</span>{' '}
            <span style={{ color: 'var(--text)' }}>Behind the Code</span>
          </h2>
          <p className="text-lg leading-relaxed mb-14 max-w-3xl font-light" style={{ color: 'var(--text-muted)' }}>
            {PERSONAL_INFO.about}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <motion.div key={s.label} whileHover={{ y: -6, scale: 1.04 }} transition={{ type: 'spring', stiffness: 200 }} className="space-y-2">
                <p className="text-4xl md:text-5xl font-extrabold"
                  style={{ color: i % 2 === 0 ? 'var(--primary)' : 'var(--accent)' }}>
                  <AnimatedCounter from={0} to={s.value} suffix={s.suffix} />
                </p>
                <p className="text-xs font-bold uppercase tracking-widest" style={{ color: 'var(--text-subtle)' }}>{s.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
