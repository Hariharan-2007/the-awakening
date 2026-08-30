import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { powerData } from '../data/powerData';

function PowerCard({ power, index }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: 'easeOut' }}
      className={`relative glass-card rounded-2xl p-6 lg:p-8 border ${power.borderColor} overflow-hidden group hover:shadow-card-hover transition-all duration-500`}
      style={{ '--glow': power.glowColor }}
    >
      {/* Background gradient glow */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
        style={{ background: `radial-gradient(circle at 50% 0%, ${power.glowColor} 0%, transparent 60%)` }}
        aria-hidden="true"
      />

      {/* Energy rings */}
      <div className="absolute top-6 right-6 w-24 h-24 opacity-0 group-hover:opacity-30 transition-opacity duration-500" aria-hidden="true">
        <div
          className="absolute inset-0 rounded-full border-2 energy-ring"
          style={{ borderColor: power.glowColor }}
        />
        <div
          className="absolute inset-3 rounded-full border energy-ring-reverse"
          style={{ borderColor: power.glowColor, opacity: 0.6 }}
        />
        <div
          className="absolute inset-6 rounded-full border energy-ring"
          style={{ borderColor: power.glowColor, opacity: 0.3 }}
        />
      </div>

      {/* Classification badge */}
      <div className="flex items-center gap-3 mb-6">
        <div
          className={`w-12 h-12 rounded-xl bg-gradient-to-br ${power.color} flex items-center justify-center text-2xl flex-shrink-0 shadow-lg`}
          aria-hidden="true"
        >
          {power.icon}
        </div>
        <div>
          <span className={`text-xs font-bold tracking-widest uppercase opacity-70 bg-gradient-to-r ${power.color} bg-clip-text text-transparent`}>
            {power.classification}
          </span>
          <p className="text-slate-400 text-xs">{power.subtitle}</p>
        </div>
      </div>

      {/* Power name */}
      <h3 className={`font-display font-black text-xl lg:text-2xl mb-3 bg-gradient-to-r ${power.color} bg-clip-text text-transparent leading-tight`}>
        {power.type}
      </h3>

      <p className="text-slate-400 text-sm leading-relaxed mb-6">
        {power.description}
      </p>

      {/* Ability list */}
      <ul className="space-y-2 mb-6" aria-label={`${power.type} abilities`}>
        {power.details.map((detail, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
            <span
              className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-br ${power.color}`}
              aria-hidden="true"
            />
            {detail}
          </li>
        ))}
      </ul>

      {/* Stats grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        {Object.entries(power.stats).map(([key, value]) => (
          <div key={key} className="bg-surface/60 rounded-lg p-3 border border-surface3">
            <div className={`font-bold text-sm bg-gradient-to-r ${power.color} bg-clip-text text-transparent`}>
              {value}
            </div>
            <div className="text-slate-600 text-xs mt-0.5">{key}</div>
          </div>
        ))}
      </div>

      {/* Notable case */}
      <div className="border-t border-surface3 pt-4">
        <p className="text-slate-600 text-xs uppercase tracking-wider mb-1">Notable Case</p>
        <p className="text-slate-400 text-sm italic">{power.notableCase}</p>
      </div>
    </motion.div>
  );
}

export default function PowerTypes() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="powers" className="py-20 lg:py-28 bg-surface relative" aria-labelledby="powers-heading">
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,154,243,0.3), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-electric-400 font-mono text-sm tracking-widest uppercase mb-4 block">
            Mori Classification System · v1.0
          </span>
          <h2 id="powers-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Power <span className="gradient-text">Discovery</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto leading-relaxed">
            The Mori Classification System — developed in the first 6 hours — categorizes humanity's
            newly discovered abilities into four primary types.{' '}
            <span className="text-slate-500 text-base italic">
              All classifications below are part of the fictional world of The Awakening.
            </span>
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
          {powerData.map((power, i) => (
            <PowerCard key={power.id} power={power} index={i} />
          ))}
        </div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-10 text-center"
        >
          <p className="text-slate-600 text-sm italic max-w-2xl mx-auto">
            ⚠ The above classifications are fictional and presented as in-world documentation from 
            The Awakening narrative. No scientific authority is claimed or implied.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
