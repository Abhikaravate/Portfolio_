import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

const TypewriterText = ({ texts }) => {
  const [displayText, setDisplayText] = useState('');
  const [index, setIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  useEffect(() => {
    let t;
    const cur = texts[index];
    if (isDeleting) {
      if (displayText === '') { setIsDeleting(false); setIndex((p) => (p + 1) % texts.length); }
      else t = setTimeout(() => setDisplayText(cur.substring(0, displayText.length - 1)), 35);
    } else {
      if (displayText === cur) t = setTimeout(() => setIsDeleting(true), 2200);
      else t = setTimeout(() => setDisplayText(cur.substring(0, displayText.length + 1)), 80);
    }
    return () => clearTimeout(t);
  }, [displayText, isDeleting, index, texts]);

  return (
    <div className="h-10 flex justify-center items-center gap-1 mt-4">
      <p className="text-xl md:text-2xl font-semibold" style={{ color: 'var(--accent)' }}>{displayText}</p>
      <motion.span animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.75, ease: 'linear' }}
        className="w-[3px] h-6 rounded-full inline-block" style={{ backgroundColor: 'var(--primary)' }} />
    </div>
  );
};

export default function Hero() {
  const roles = ['Developer', 'Freelancer', 'Startup Builder', 'Problem Solver'];

  return (
    <section id="hero" className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden pt-28 pb-16 w-full"
      style={{ background: 'linear-gradient(160deg, var(--bg) 0%, var(--bg-alt) 60%, var(--bg) 100%)' }}>

      {/* Soft blobs */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div animate={{ scale: [1, 1.3, 1], x: [0, 30, 0] }} transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[130px]"
          style={{ backgroundColor: 'rgba(74,127,167,0.15)' }} />
        <motion.div animate={{ scale: [1, 1.4, 1], x: [0, -30, 0] }} transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[600px] h-[600px] rounded-full blur-[150px]"
          style={{ backgroundColor: 'rgba(26,61,99,0.18)' }} />
        <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-2/3 left-1/2 -translate-x-1/2 w-[350px] h-[350px] rounded-full blur-[110px]"
          style={{ backgroundColor: 'rgba(179,207,229,0.07)' }} />
      </div>

      <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col items-center text-center relative z-10 w-full">

        {/* Badge */}
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="mb-10">
          <div className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold border"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-muted)', backdropFilter: 'blur(12px)', boxShadow: '0 2px 12px var(--shadow)' }}>
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ backgroundColor: '#4A7FA7' }} />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5" style={{ backgroundColor: '#4A7FA7' }} />
            </span>
            🚀 Available for Freelance
          </div>
        </motion.div>

        {/* Profile */}
        <motion.div initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.9, type: 'spring', stiffness: 90 }}
          whileHover={{ y: -8, scale: 1.03 }} className="relative cursor-pointer mb-12">
          <div className="w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4"
            style={{ borderColor: 'var(--border-hover)', boxShadow: '0 4px 24px var(--shadow-md)' }}>
            <img src="src/components/profile.jpg" alt={PERSONAL_INFO.name}
              className="w-full h-full object-cover rounded-full"
              onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1623428187969-5da2dcea5ebf?q=80&w=600'; }} />
          </div>
        </motion.div>

        {/* Heading */}
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="space-y-6 max-w-4xl">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]" style={{ color: 'var(--text)' }}>
            Turning Ideas Into{' '}
            <br className="hidden md:block" />
            <span className="text-gradient">Scalable Products</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed font-light" style={{ color: 'var(--text-muted)' }}>
            I craft high-performance full-stack apps with{' '}
            <span className="font-semibold" style={{ color: 'var(--text)' }}>React</span>,{' '}
            <span className="font-semibold" style={{ color: 'var(--text)' }}>Spring Boot</span>, and{' '}
            <span className="font-semibold" style={{ color: 'var(--text)' }}>AI integrations</span>.
          </p>
          <TypewriterText texts={roles} />
        </motion.div>

        {/* CTAs */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center gap-5 mt-14">
          <a href="#projects"
            className="px-10 py-4 rounded-full text-white font-bold text-base flex items-center gap-2 transition-all duration-300 hover:-translate-y-1"
            style={{ background: 'linear-gradient(135deg, #1A3D63, #4A7FA7)', boxShadow: '0 4px 18px rgba(74,127,167,0.35)' }}
            onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 8px 30px rgba(74,127,167,0.5)'}
            onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 18px rgba(74,127,167,0.35)'}>
            Explore My Work <Sparkles size={18} />
          </a>
          <a href="#contact"
            className="px-10 py-4 rounded-full font-bold text-base border transition-all duration-300 hover:-translate-y-1"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border-hover)', color: 'var(--text)', boxShadow: '0 2px 12px var(--shadow)' }}>
            Hire Me
          </a>
          <a href={PERSONAL_INFO.resume} download target="_blank" rel="noopener noreferrer"
            className="px-10 py-4 rounded-full font-bold text-base border transition-all duration-300 hover:-translate-y-1 flex items-center gap-2.5"
            style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text)', boxShadow: '0 2px 12px var(--shadow)' }}>
            <Download size={18} /> Download
          </a>
        </motion.div>
      </div>


    </section>
  );
}
