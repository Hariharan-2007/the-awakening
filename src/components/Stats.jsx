import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

const STATS = [
  { value: 47, suffix: '+', label: 'Countries Reporting Incidents', description: 'Confirmed by international agencies' },
  { value: 600, suffix: '', label: 'UTC — First Reports', description: '06:00 — The minute everything changed', isTime: true },
  { value: 5, suffix: 'B+', label: 'People Potentially Affected', description: 'Preliminary global estimates', isApprox: true },
  { value: 48, suffix: ' HRS', label: 'That Changed Humanity', description: 'The most documented 48 hours in history' },
];

function useCounter(target, duration = 2000, start = false) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;
    const startTime = Date.now();
    const timer = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * ease));
      if (progress >= 1) clearInterval(timer);
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, start]);

  return count;
}

function StatCard({ stat, index, inView }) {
  const count = useCounter(stat.value, 2000, inView);

  const displayValue = stat.isTime
    ? `${String(Math.floor(count / 100)).padStart(2, '0')}:${String(count % 100).padStart(2, '0')}`
    : `${stat.isApprox ? '~' : ''}${count}${stat.suffix}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className="glass-card rounded-2xl p-6 lg:p-8 text-center group hover:border-electric-500/30 transition-all duration-500 hover:shadow-card-hover"
    >
      <div className="relative mb-3">
        <div
          className="absolute inset-0 rounded-full pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{ background: 'radial-gradient(circle, rgba(59,154,243,0.1) 0%, transparent 70%)' }}
          aria-hidden="true"
        />
        <span className="counter-number font-display font-black text-4xl lg:text-5xl xl:text-6xl gradient-text leading-none">
          {inView ? displayValue : stat.isTime ? '00:00' : `0${stat.suffix}`}
        </span>
      </div>
      <p className="text-white font-bold text-base lg:text-lg mb-1">{stat.label}</p>
      <p className="text-slate-500 text-sm">{stat.description}</p>
    </motion.div>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="event-intro" className="py-20 lg:py-28 bg-surface relative overflow-hidden" aria-labelledby="event-heading">
      {/* Background glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,154,243,0.4), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
          ref={ref}
        >
          <span className="text-electric-400 font-mono text-sm tracking-widest uppercase mb-4 block">
            Day Zero — Global Event
          </span>
          <h2 id="event-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-6">
            The Morning{' '}
            <span className="gradient-text">Everything Changed</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            At 06:00 AM UTC, unexplained abilities began appearing simultaneously around the world.
            No warning. No explanation. Just a new reality.
          </p>
        </motion.div>

        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {STATS.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} inView={inView} />
          ))}
        </div>

        {/* Divider quote */}
        <motion.blockquote
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-16 text-center max-w-3xl mx-auto"
        >
          <p className="text-slate-300 text-xl italic leading-relaxed border-l-2 border-electric-500 pl-6 text-left">
            &ldquo;We had prepared for pandemics, for natural disasters, for economic collapse. We had never prepared for the 
            possibility that human beings might simply… transcend.&rdquo;
          </p>
          <footer className="mt-4 text-slate-500 text-sm pl-6 text-left">
            — Dr. Eleanor Vasquez, Former WHO Director
          </footer>
        </motion.blockquote>
      </div>
    </section>
  );
}
