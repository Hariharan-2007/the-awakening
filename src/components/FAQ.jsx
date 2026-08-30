import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { RiArrowDownSLine, RiSearchLine, RiQuestionLine } from 'react-icons/ri';
import { faqData, faqCategories } from '../data/faqData';

const categoryColors = {
  Timeline: { bg: 'bg-electric-500/15', text: 'text-electric-400', border: 'border-electric-500/30' },
  Science: { bg: 'bg-purple-500/15', text: 'text-purple-400', border: 'border-purple-500/30' },
  Safety: { bg: 'bg-red-500/15', text: 'text-red-400', border: 'border-red-500/30' },
  Society: { bg: 'bg-orange-500/15', text: 'text-orange-400', border: 'border-orange-500/30' },
  Powers: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30' },
};

function FAQItem({ item, index, isOpen, onToggle }) {
  const cfg = categoryColors[item.category] || categoryColors.Timeline;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      layout
      className={`border rounded-xl overflow-hidden transition-all duration-300 ${
        isOpen
          ? 'border-electric-500/30 shadow-[0_0_20px_rgba(59,154,243,0.1)]'
          : 'border-surface3 hover:border-slate-600'
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full text-left px-5 lg:px-6 py-4 lg:py-5 flex items-start gap-4 bg-surface2/50 hover:bg-surface2 transition-colors duration-200"
        aria-expanded={isOpen}
        aria-label={item.question}
      >
        <div className="flex-shrink-0 mt-0.5">
          <span className={`category-badge text-xs ${cfg.bg} ${cfg.text} ${cfg.border} border`}>
            {item.category}
          </span>
        </div>
        <span className="flex-1 text-white font-semibold text-sm lg:text-base leading-snug">
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0 text-electric-400 mt-0.5"
          aria-hidden="true"
        >
          <RiArrowDownSLine size={20} />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-5 lg:px-6 py-4 lg:py-5 border-t border-surface3 bg-surface/50">
              <p className="text-slate-300 text-sm lg:text-base leading-relaxed">
                {item.answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ() {
  const [openId, setOpenId] = useState(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-80px' });

  const filtered = useMemo(() => {
    return faqData.filter((item) => {
      const matchCat = activeCategory === 'All' || item.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || item.question.toLowerCase().includes(q) || item.answer.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleToggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section id="faq" className="py-20 lg:py-28 bg-abyss relative" aria-labelledby="faq-heading">
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,154,243,0.3), transparent)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 grid-bg opacity-15" aria-hidden="true" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <RiQuestionLine className="text-electric-400" size={20} />
            <span className="text-electric-400 font-mono text-sm tracking-widest uppercase">Common Questions</span>
          </div>
          <h2 id="faq-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Questions From A{' '}
            <span className="gradient-text">Changed World</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            The most asked questions about The Awakening, answered by our documentation team.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          {/* Category filters */}
          <div className="flex flex-wrap gap-2 flex-1">
            {faqCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => { setActiveCategory(cat); setOpenId(null); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-300 border ${
                  activeCategory === cat
                    ? 'bg-electric-600 text-white border-electric-600'
                    : 'bg-surface2 text-slate-400 border-surface3 hover:border-slate-600 hover:text-white'
                }`}
                aria-pressed={activeCategory === cat}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search */}
          <div className="relative sm:w-56">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={14} />
            <input
              type="search"
              placeholder="Search FAQs…"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setOpenId(null); }}
              className="w-full pl-9 pr-4 py-2 bg-surface2 border border-surface3 hover:border-slate-600 focus:border-electric-500 text-white placeholder:text-slate-600 rounded-lg text-sm transition-colors focus:outline-none"
              aria-label="Search FAQs"
            />
          </div>
        </motion.div>

        {/* FAQ list */}
        <div className="flex flex-col gap-3" role="list" aria-label="FAQ items">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <FAQItem
                key={item.id}
                item={item}
                index={i}
                isOpen={openId === item.id}
                onToggle={() => handleToggle(item.id)}
              />
            ))}
          </AnimatePresence>

          {filtered.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-16 text-slate-500"
            >
              <RiQuestionLine size={40} className="mx-auto mb-3 opacity-30" />
              <p>No questions found. Try a different search.</p>
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
