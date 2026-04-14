import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Mail, Briefcase, Code2, Send, CheckCircle, AlertCircle, Loader } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { PERSONAL_INFO } from '../data';

// ─── EmailJS credentials (optional — form works via mailto: without these) ────
// To enable direct sending without opening email client:
// 1. Go to https://www.emailjs.com/ → free account
// 2. Add Gmail service → copy Service ID
// 3. Create template with {{from_name}}, {{from_email}}, {{message}}
// 4. Account → copy Public Key
const EMAILJS_SERVICE_ID = 'service_9ize7mh';
const EMAILJS_TEMPLATE_ID = 'template_n1pt2ce';
const EMAILJS_PUBLIC_KEY = 'VuL5FHYDY1rmvdx6-';
// ─────────────────────────────────────────────────────────────────────────────

export default function Contact() {
  const formRef = useRef(null);
  const [focused, setFocused] = useState(null);
  const [status, setStatus] = useState('idle'); // 'idle' | 'loading' | 'success' | 'error'
  const [formData, setFormData] = useState({ from_name: '', from_email: '', message: '' });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.from_name || !formData.from_email || !formData.message) return;

    const emailjsConfigured =
      EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID' &&
      EMAILJS_TEMPLATE_ID !== 'YOUR_TEMPLATE_ID' &&
      EMAILJS_PUBLIC_KEY !== 'YOUR_PUBLIC_KEY';

    if (!emailjsConfigured) {
      // ── mailto: fallback — opens pre-filled email in user's email app ───────
      const subject = encodeURIComponent(`Portfolio message from ${formData.from_name}`);
      const body = encodeURIComponent(
        `Name: ${formData.from_name}\nEmail: ${formData.from_email}\n\nMessage:\n${formData.message}`
      );
      window.open(`mailto:abhikaravate4000@gmail.com?subject=${subject}&body=${body}`);
      setStatus('success');
      setFormData({ from_name: '', from_email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
      return;
    }

    // ── EmailJS send ──────────────────────────────────────────────────────────
    setStatus('loading');
    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: formData.from_name,
          from_email: formData.from_email,
          message: formData.message,
          reply_to: formData.from_email,
        },
        EMAILJS_PUBLIC_KEY
      );
      setStatus('success');
      setFormData({ from_name: '', from_email: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setStatus('error');
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const inputStyle = (field) => ({
    width: '100%',
    borderRadius: '1rem',
    padding: '1rem 1.25rem',
    fontSize: '0.875rem',
    fontWeight: '300',
    backgroundColor: focused === field ? 'var(--surface)' : 'var(--surface-2)',
    border: `1.5px solid ${focused === field ? '#4A7FA7' : 'var(--border)'}`,
    boxShadow: focused === field ? '0 0 0 4px rgba(74,127,167,0.12)' : 'none',
    color: 'var(--text)',
    outline: 'none',
    transition: 'all 0.3s',
  });

  return (
    <section id="contact" className="py-32 relative overflow-hidden" style={{ backgroundColor: 'var(--bg)' }}>
      <div className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse 50% 50% at 10% 80%, var(--glow-primary) 0%, transparent 60%)' }} />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center relative z-10">

        {/* Left */}
        <div>
          <motion.h2 initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight" style={{ color: 'var(--text)' }}>
            Let's Build<br /><span className="text-gradient">Something Great.</span>
          </motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }}
            className="text-lg mb-12 font-light leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Have a startup idea, freelance project, or just want to connect? I'm always open.
          </motion.p>

          <div className="space-y-4">
            {/* Email */}
            <motion.a href={`mailto:${PERSONAL_INFO.email}`}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}
              whileHover={{ y: -4 }}
              className="flex items-center gap-5 p-5 rounded-2xl border transition-all duration-300"
              style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 2px 12px var(--shadow)' }}
              onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.boxShadow = '0 8px 30px var(--shadow-md)'; }}
              onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.boxShadow = '0 2px 12px var(--shadow)'; }}>
              <div className="w-12 h-12 rounded-xl flex items-center justify-center border"
                style={{ color: 'var(--accent)', backgroundColor: 'var(--glow-accent)', borderColor: 'var(--border)' }}>
                <Mail size={22} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-widest mb-0.5" style={{ color: 'var(--text-subtle)' }}>Email</p>
                <p className="font-semibold" style={{ color: 'var(--text)' }}>{PERSONAL_INFO.email}</p>
              </div>
            </motion.a>

            {/* Social links */}
            <div className="flex flex-wrap gap-3 pt-2">
              {[
                { href: PERSONAL_INFO.linkedin, icon: <Briefcase size={20} />, label: 'LinkedIn' },
                { href: PERSONAL_INFO.github, icon: <Code2 size={20} />, label: 'GitHub' },
              ].map(({ href, icon, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer" whileHover={{ y: -4 }}
                  className="flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm border transition-all duration-300"
                  style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', color: 'var(--text-muted)' }}
                  onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'var(--border-hover)'; e.currentTarget.style.color = 'var(--accent)'; e.currentTarget.style.backgroundColor = 'var(--glow-accent)'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.backgroundColor = 'var(--surface)'; }}>
                  {icon} {label}
                </motion.a>
              ))}

              <motion.a href={PERSONAL_INFO.fiverr} target="_blank" rel="noopener noreferrer" whileHover={{ y: -4 }}
                className="flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm border transition-all duration-300 text-white"
                style={{ background: 'linear-gradient(135deg, #1A3D63, #4A7FA7)', borderColor: 'transparent', boxShadow: '0 4px 14px rgba(74,127,167,0.3)' }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 6px 24px rgba(74,127,167,0.5)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 14px rgba(74,127,167,0.3)'}>
                Hire on Fiverr ↗
              </motion.a>
            </div>
          </div>
        </div>

        {/* Right: Form */}
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="p-10 md:p-12 rounded-[2.5rem] relative overflow-hidden border"
          style={{ backgroundColor: 'var(--surface)', borderColor: 'var(--border)', boxShadow: '0 8px 40px var(--shadow-md)' }}>
          <div className="absolute top-0 right-0 w-52 h-52 rounded-full blur-[90px] opacity-60"
            style={{ background: 'linear-gradient(135deg, var(--glow-accent), var(--glow-primary))' }} />

          <h3 className="text-2xl font-bold mb-8 relative z-10" style={{ color: 'var(--text)' }}>Send a Message</h3>

          {/* Success / Error banners */}
          {status === 'success' && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-2xl mb-6 border text-sm font-semibold relative z-10"
              style={{ backgroundColor: 'rgba(5,150,105,0.1)', borderColor: 'rgba(5,150,105,0.25)', color: '#059669' }}>
              <CheckCircle size={20} /> Message sent! I'll get back to you soon.
            </motion.div>
          )}
          {status === 'error' && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-3 p-4 rounded-2xl mb-6 border text-sm font-semibold relative z-10"
              style={{ backgroundColor: 'rgba(220,38,38,0.08)', borderColor: 'rgba(220,38,38,0.2)', color: '#dc2626' }}>
              <AlertCircle size={20} /> Something went wrong. Please try emailing directly.
            </motion.div>
          )}

          <form ref={formRef} onSubmit={handleSubmit} className="space-y-5 relative z-10">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest pl-1" style={{ color: 'var(--text-subtle)' }}>Name</label>
              <input
                type="text"
                name="from_name"
                value={formData.from_name}
                onChange={handleChange}
                placeholder="Your Name"
                required
                style={inputStyle('from_name')}
                onFocus={() => setFocused('from_name')}
                onBlur={() => setFocused(null)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest pl-1" style={{ color: 'var(--text-subtle)' }}>Email</label>
              <input
                type="email"
                name="from_email"
                value={formData.from_email}
                onChange={handleChange}
                placeholder="your@email.com"
                required
                style={inputStyle('from_email')}
                onFocus={() => setFocused('from_email')}
                onBlur={() => setFocused(null)}
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-widest pl-1" style={{ color: 'var(--text-subtle)' }}>Message</label>
              <textarea
                name="message"
                rows={5}
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                required
                style={{ ...inputStyle('message'), resize: 'none' }}
                onFocus={() => setFocused('message')}
                onBlur={() => setFocused(null)}
              />
            </div>

            <button
              type="submit"
              disabled={status === 'loading'}
              className="w-full py-4 rounded-2xl text-white font-bold text-base flex items-center justify-center gap-3 transition-all duration-300 hover:-translate-y-1 group mt-2 disabled:opacity-70 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              style={{ background: 'linear-gradient(135deg, #1A3D63, #4A7FA7)', boxShadow: '0 4px 18px rgba(74,127,167,0.3)' }}
              onMouseEnter={(e) => { if (status !== 'loading') e.currentTarget.style.boxShadow = '0 8px 32px rgba(74,127,167,0.5)'; }}
              onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 18px rgba(74,127,167,0.3)'}
            >
              {status === 'loading' ? (
                <>
                  <Loader size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  Send Message
                  <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300" />
                </>
              )}
            </button>
          </form>
        </motion.div>
      </div>
    </section>
  );
}
