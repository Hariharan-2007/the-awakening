import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiFlashlightFill, RiInformationLine } from 'react-icons/ri';

const team = [
  { name: 'Dr. Sarah Chen', role: 'Chief Science Correspondent', initials: 'SC' },
  { name: 'Marcus Webb', role: 'Field Reporter', initials: 'MW' },
  { name: 'Aisha Okonkwo', role: 'Human Interest Editor', initials: 'AO' },
  { name: 'Raj Kapoor', role: 'Data Visualization', initials: 'RK' },
  { name: 'Elena Vasquez', role: 'Government Affairs', initials: 'EV' },
  { name: 'James Thornton', role: 'Creative Director', initials: 'JT' },
];

const updates = [
  { date: 'Day 1 – 06:00', label: 'Initial documentation begins', color: 'bg-red-500' },
  { date: 'Day 1 – 12:00', label: 'Mori Classification integrated', color: 'bg-electric-500' },
  { date: 'Day 1 – 18:00', label: 'News archive expanded to 12 stories', color: 'bg-purple-500' },
  { date: 'Day 2 – 06:00', label: 'Gallery archive published', color: 'bg-emerald-500' },
  { date: 'Day 2 – 12:00', label: 'FAQ database completed', color: 'bg-orange-500' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-20 lg:py-28 bg-surface relative" aria-labelledby="about-heading">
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
          <div className="flex items-center justify-center gap-3 mb-4">
            <RiFlashlightFill className="text-electric-400" size={20} />
            <span className="text-electric-400 font-mono text-sm tracking-widest uppercase">The Project</span>
          </div>
          <h2 id="about-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            About <span className="gradient-text">The Awakening</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 mb-16">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass-card rounded-2xl p-6 lg:p-8 border border-surface3"
          >
            <h3 className="text-white font-display font-bold text-2xl mb-4 flex items-center gap-2">
              <span className="text-electric-400">◆</span> Our Mission
            </h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              The Awakening was created to explore one of the most compelling speculative questions of our time:{' '}
              <em className="text-electric-300">What would actually happen if every human being on Earth suddenly developed a superpower?</em>
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              Rather than a simple superhero story, we approached this as a documentary platform — imagining the
              first 48 hours through the lens of breaking news, scientific discovery, human stories, and global
              political response.
            </p>
            <p className="text-slate-400 leading-relaxed">
              The result is an immersive, cinematic digital experience that tries to capture how chaotic, 
              beautiful, frightening, and ultimately hopeful such an event might be.
            </p>
          </motion.div>

          {/* The Story */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="glass-card rounded-2xl p-6 lg:p-8 border border-surface3"
          >
            <h3 className="text-white font-display font-bold text-2xl mb-4 flex items-center gap-2">
              <span className="text-electric-400">◆</span> The Story
            </h3>
            <p className="text-slate-300 leading-relaxed mb-4">
              On Day Zero, at exactly 6:00 AM UTC, every person on Earth experienced a simultaneous moment
              of biological transformation. The cause remains unknown. The effects were immediate, undeniable, 
              and impossible to ignore.
            </p>
            <p className="text-slate-400 leading-relaxed mb-4">
              The Awakening documents the fictional first 48 hours: from the first panicked hospital reports
              in Tokyo, to the UN's emergency response, to the quiet moments of ordinary people discovering
              they are extraordinary.
            </p>
            <p className="text-slate-400 leading-relaxed">
              This website is the story of that transformation — told as if it were real.
            </p>
          </motion.div>
        </div>

        {/* Team */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-white font-display font-bold text-2xl mb-8 text-center">
            The <span className="gradient-text">Contributors</span>
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.07, duration: 0.4 }}
                className="text-center glass-card rounded-xl p-4 border border-surface3 hover:border-electric-500/30 transition-all duration-300 group"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-electric-600 to-midnight-700 flex items-center justify-center text-white font-bold text-sm mx-auto mb-3 group-hover:shadow-glow transition-shadow duration-300">
                  {member.initials}
                </div>
                <p className="text-white font-semibold text-xs leading-tight mb-1">{member.name}</p>
                <p className="text-slate-500 text-xs">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Content Updates */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="text-white font-display font-bold text-2xl mb-8 text-center">
            Content <span className="gradient-text">Timeline</span>
          </h3>
          <div className="max-w-2xl mx-auto space-y-4">
            {updates.map((update, i) => (
              <div key={i} className="flex items-center gap-4">
                <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${update.color}`} aria-hidden="true" />
                <span className="font-mono text-xs text-slate-500 w-36 flex-shrink-0">{update.date}</span>
                <span className="text-slate-300 text-sm">{update.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="glass-card rounded-2xl p-6 lg:p-8 border border-orange-500/30 bg-orange-500/5">
            <div className="flex items-start gap-3">
              <RiInformationLine className="text-orange-400 flex-shrink-0 mt-0.5" size={22} />
              <div>
                <h4 className="text-orange-300 font-bold text-lg mb-3">Disclaimer</h4>
                <p className="text-slate-300 text-sm leading-relaxed">
                  <strong className="text-white">The Awakening is a fictional interactive experience</strong> created for
                  demonstration and hackathon purposes. All events, reports, organizations, individuals, scientific claims,
                  and stories presented on this website are entirely fictional unless otherwise stated. This website does
                  not represent real-world news, scientific fact, or actual events. It is a work of speculative fiction
                  and creative storytelling. Any resemblance to actual events or persons is coincidental.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
