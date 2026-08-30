import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { RiArrowDownLine } from 'react-icons/ri';

const PARTICLES = Array.from({ length: 60 }, (_, i) => ({
  id: i,
  x: Math.random() * 100,
  y: Math.random() * 100,
  size: Math.random() * 3 + 1,
  delay: Math.random() * 8,
  duration: Math.random() * 6 + 4,
  opacity: Math.random() * 0.6 + 0.1,
}));

const GLOW_POINTS = [
  { x: '20%', y: '30%', size: 300 },
  { x: '70%', y: '60%', size: 400 },
  { x: '50%', y: '80%', size: 250 },
];

function ParticleField() {
  return (
    <div className="particles-container" aria-hidden="true">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-electric-400"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -40, 0],
            opacity: [p.opacity, p.opacity * 0.3, p.opacity],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </div>
  );
}

function GridBackground() {
  return (
    <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />
  );
}

function GlowOrbs() {
  return (
    <div aria-hidden="true">
      {GLOW_POINTS.map((g, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: g.x,
            top: g.y,
            width: g.size,
            height: g.size,
            transform: 'translate(-50%, -50%)',
            background: `radial-gradient(circle, rgba(59,154,243,0.15) 0%, transparent 70%)`,
          }}
          animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 5 + i * 2, repeat: Infinity, ease: 'easeInOut', delay: i * 1.5 }}
        />
      ))}
    </div>
  );
}

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Hero() {
  const handleScrollDown = () => {
    const el = document.querySelector('#event-intro');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-abyss pt-20 lg:pt-24"
      aria-label="Hero section"
    >
      {/* Background layers */}
      <GridBackground />
      <GlowOrbs />
      <ParticleField />

      {/* Scan line */}
      <div className="scan-line" aria-hidden="true" />

      {/* Radial gradient overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 40%, rgba(59,154,243,0.08) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      {/* Breaking banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative z-10 mb-8 flex items-center gap-2 px-4 py-2 rounded-full glass glow-border flex-shrink-0"
        aria-label="Breaking news indicator"
      >
        <span className="relative flex h-2.5 w-2.5 flex-shrink-0" aria-hidden="true">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
        </span>
        <span className="text-red-400 font-bold text-xs tracking-widest uppercase whitespace-nowrap">Breaking</span>
        <span className="text-slate-400 text-xs">—</span>
        <span className="text-slate-200 text-xs font-medium tracking-wider uppercase whitespace-nowrap">Global Awakening</span>
      </motion.div>

      {/* Main content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 max-w-5xl mx-auto"
      >
        {/* Timestamp */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="font-mono text-electric-400 text-sm tracking-[0.3em] uppercase opacity-80">
            06:00 UTC — DAY ZERO
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          variants={itemVariants}
          className="font-display font-black text-5xl sm:text-7xl lg:text-8xl xl:text-9xl leading-none tracking-tight mb-6"
          style={{ textShadow: '0 0 80px rgba(59,154,243,0.2)' }}
        >
          <span className="block text-white">WHAT</span>
          <span className="block gradient-text">HAPPENED</span>
          <span className="block text-white">AT 6 AM?</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={itemVariants}
          className="text-slate-300 text-lg sm:text-xl lg:text-2xl max-w-3xl mx-auto mb-10 leading-relaxed font-light"
        >
          At <strong className="text-electric-400 font-semibold">6:00 AM UTC</strong>, millions of people reported
          something impossible. They had awakened with abilities no scientist could explain.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
        >
          <button
            onClick={() => handleNav('#news')}
            className="btn-primary text-base px-8 py-4 flex items-center gap-2 group"
            aria-label="Explore stories section"
          >
            Explore Stories
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </button>
          <button
            onClick={() => handleNav('#timeline')}
            className="btn-secondary text-base px-8 py-4"
            aria-label="View timeline section"
          >
            View Timeline
          </button>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          variants={itemVariants}
          className="mt-16 grid grid-cols-3 gap-4 max-w-lg mx-auto"
        >
          {[
            { label: 'Countries', value: '47+' },
            { label: 'Hours Documented', value: '48' },
            { label: 'Lives Changed', value: '~5B' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-electric-400 font-display font-black text-2xl sm:text-3xl">{stat.value}</div>
              <div className="text-slate-500 text-xs tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={handleScrollDown}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-electric-400 transition-colors duration-300 group"
        aria-label="Scroll down"
      >
        <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <RiArrowDownLine size={20} />
        </motion.div>
      </motion.button>

      {/* Bottom fade */}
      <div
        className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
        style={{ background: 'linear-gradient(to top, #050810, transparent)' }}
        aria-hidden="true"
      />
    </section>
  );
}
