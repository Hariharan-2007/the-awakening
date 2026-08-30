import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { RiTimeLine, RiArrowDownSLine, RiMapPinLine, RiNewspaperLine } from 'react-icons/ri';
import { timelineData } from '../data/timelineData';

const categoryConfig = {
  Crisis: { color: 'text-red-400', bg: 'bg-red-500/15', border: 'border-red-500/30', dot: 'bg-red-500', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.4)]' },
  Discovery: { color: 'text-electric-400', bg: 'bg-electric-500/15', border: 'border-electric-500/30', dot: 'bg-electric-400', glow: 'shadow-[0_0_15px_rgba(59,154,243,0.4)]' },
  Adaptation: { color: 'text-emerald-400', bg: 'bg-emerald-500/15', border: 'border-emerald-500/30', dot: 'bg-emerald-400', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.4)]' },
};

function TimelineEvent({ event, index, isLast }) {
  const [expanded, setExpanded] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  const cfg = categoryConfig[event.category];
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isLeft ? -40 : 40 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className={`relative flex ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} flex-row gap-0 lg:gap-8 items-start group`}
    >
      {/* Mobile/Tablet: left-aligned layout */}
      {/* Content card */}
      <div className={`flex-1 pb-8 ${isLeft ? 'lg:text-right' : 'lg:text-left'} pl-10 lg:pl-0`}>
        <button
          onClick={() => setExpanded(!expanded)}
          className={`w-full text-left glass-card rounded-2xl p-5 lg:p-6 border transition-all duration-400 cursor-pointer ${
            expanded ? `${cfg.border} ${cfg.glow}` : 'border-surface3 hover:border-electric-500/20 hover:shadow-card-hover'
          }`}
          aria-expanded={expanded}
          aria-label={`Toggle ${event.title} details`}
        >
          <div className={`flex items-center gap-2 mb-3 ${isLeft ? 'lg:justify-end' : 'lg:justify-start'} justify-start`}>
            <span className={`category-badge ${cfg.bg} ${cfg.color} ${cfg.border} border`}>
              {event.category}
            </span>
            <span className="text-slate-500 text-xs font-mono">{event.time}</span>
          </div>

          <h3 className="text-white font-display font-bold text-lg lg:text-xl mb-2 leading-tight">
            {event.title}
          </h3>
          <p className="text-slate-400 text-sm leading-relaxed mb-3">{event.summary}</p>

          <div className={`flex items-center gap-1 text-electric-400 text-xs font-medium ${isLeft ? 'lg:justify-end' : ''}`}>
            <span>{expanded ? 'Collapse' : 'Read full report'}</span>
            <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
              <RiArrowDownSLine size={16} />
            </motion.span>
          </div>
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {expanded && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="overflow-hidden"
            >
              <div className={`mt-3 glass-card rounded-2xl border ${cfg.border} overflow-hidden`}>
                {/* Image */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                    loading="lazy"
                    onError={(e) => { e.target.style.display = 'none'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <RiMapPinLine className="text-electric-400" size={14} />
                    <span className="text-slate-300 text-xs font-medium">{event.location}</span>
                  </div>
                </div>

                <div className="p-5 lg:p-6">
                  <p className="text-slate-300 text-sm leading-relaxed mb-4">{event.detail}</p>
                  <div className="border-t border-surface3 pt-4">
                    <div className="flex items-start gap-2 mb-2">
                      <RiNewspaperLine className="text-electric-400 mt-0.5 flex-shrink-0" size={14} />
                      <span className="text-slate-500 text-xs">Sources: {event.sources.join(' · ')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Center timeline node — desktop */}
      <div className="hidden lg:flex flex-col items-center flex-shrink-0 w-16">
        <motion.div
          animate={inView ? { scale: [0, 1.3, 1], opacity: [0, 1, 1] } : {}}
          transition={{ duration: 0.5, delay: index * 0.1 + 0.2 }}
          className={`w-10 h-10 rounded-full ${cfg.dot} ${cfg.glow} flex items-center justify-center text-lg z-10 border-4 border-abyss`}
          aria-hidden="true"
        >
          <span className="text-lg leading-none">{event.icon}</span>
        </motion.div>
        {!isLast && (
          <div className="w-0.5 flex-1 mt-2 timeline-line min-h-16" aria-hidden="true" />
        )}
      </div>

      {/* Mobile timeline node — left side */}
      <div className="lg:hidden absolute left-0 top-5 flex flex-col items-center">
        <div className={`w-7 h-7 rounded-full ${cfg.dot} flex items-center justify-center text-sm z-10 border-2 border-abyss`} aria-hidden="true">
          <span className="text-xs">{event.icon}</span>
        </div>
        {!isLast && <div className="w-0.5 flex-1 mt-1 bg-surface3 min-h-full absolute top-7 left-3.5 bottom-0" aria-hidden="true" />}
      </div>

      {/* Right spacer for desktop alternating */}
      <div className="hidden lg:block flex-1" />
    </motion.div>
  );
}

export default function Timeline() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="timeline" className="py-20 lg:py-28 bg-abyss relative overflow-hidden" aria-labelledby="timeline-heading">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-20" aria-hidden="true" />
      <div
        className="absolute top-0 left-0 right-0 h-1 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,154,243,0.3), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <RiTimeLine className="text-electric-400" size={20} />
            <span className="text-electric-400 font-mono text-sm tracking-widest uppercase">Chronological Record</span>
          </div>
          <h2 id="timeline-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            The First <span className="gradient-text">48 Hours</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A minute-by-minute reconstruction of how humanity discovered it had changed.
          </p>

          {/* Legend */}
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            {Object.entries(categoryConfig).map(([cat, cfg]) => (
              <div key={cat} className="flex items-center gap-2">
                <div className={`w-2.5 h-2.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
                <span className="text-slate-400 text-sm">{cat}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop center line */}
          <div
            className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-1/2 pointer-events-none"
            style={{ background: 'linear-gradient(to bottom, transparent, rgba(59,154,243,0.3), rgba(59,154,243,0.3), transparent)' }}
            aria-hidden="true"
          />

          <div className="flex flex-col gap-6 lg:gap-8">
            {timelineData.map((event, i) => (
              <TimelineEvent
                key={event.id}
                event={event}
                index={i}
                isLast={i === timelineData.length - 1}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
