import { useState, useRef, useMemo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { RiSearchLine, RiNewspaperLine, RiTimeLine, RiExternalLinkLine } from 'react-icons/ri';
import { newsData, newsCategories, categoryColors } from '../data/newsData';

const INITIAL_VISIBLE = 6;

function NewsCard({ story, index }) {
  const cfg = categoryColors[story.category] || categoryColors.Breaking;
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.article
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: (index % 6) * 0.08 }}
      layout
      className="news-card glass-card rounded-2xl overflow-hidden border border-surface3 hover:border-electric-500/25 transition-all duration-400 hover:shadow-card-hover group flex flex-col"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden flex-shrink-0">
        <img
          src={story.image}
          alt={story.headline}
          className="news-card-img w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.parentElement.style.background = 'linear-gradient(135deg, #1e2535, #0d1117)';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className={`category-badge ${cfg.bg} ${cfg.text} border ${cfg.border}`}>
            {story.category}
          </span>
        </div>
        <div className="absolute bottom-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur-sm rounded px-2 py-0.5">
          <RiTimeLine size={11} className="text-slate-400" />
          <span className="text-slate-400 text-xs">{story.readTime}</span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5">
        <h3 className="text-white font-bold text-base leading-snug mb-2 line-clamp-3 group-hover:text-electric-300 transition-colors duration-300">
          {story.headline}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed line-clamp-3 flex-1 mb-4">
          {story.summary}
        </p>

        <div className="flex items-center justify-between mt-auto pt-4 border-t border-surface3">
          <div className="flex items-center gap-2">
            <RiNewspaperLine className="text-slate-500" size={13} />
            <span className="text-slate-500 text-xs">{story.source}</span>
            <span className="text-slate-700 text-xs">·</span>
            <span className="text-slate-600 text-xs font-mono">{story.time}</span>
          </div>
          <button
            className={`text-xs font-semibold flex items-center gap-1 ${cfg.text} hover:opacity-80 transition-opacity`}
            aria-label={`Read story: ${story.headline}`}
          >
            Read Story
            <RiExternalLinkLine size={12} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

export default function NewsSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-80px' });

  const filtered = useMemo(() => {
    return newsData.filter((story) => {
      const matchCat = activeCategory === 'All' || story.category === activeCategory;
      const q = searchQuery.toLowerCase();
      const matchSearch = !q || story.headline.toLowerCase().includes(q) || story.summary.toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const visible = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setVisibleCount(INITIAL_VISIBLE);
  };

  return (
    <section id="news" className="py-20 lg:py-28 bg-surface relative" aria-labelledby="news-heading">
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,154,243,0.3), transparent)' }}
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-red-400 font-mono text-sm tracking-widest uppercase mb-4 block flex items-center justify-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
            </span>
            Live Updates
          </span>
          <h2 id="news-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            Breaking <span className="gradient-text">News</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl mx-auto">
            The latest reports from a world trying to understand what happened.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 mb-8"
        >
          {/* Category pills */}
          <div className="flex flex-wrap gap-2 flex-1">
            {newsCategories.map((cat) => {
              const cfg = categoryColors[cat];
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => handleCategoryChange(cat)}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                    isActive
                      ? cat === 'All'
                        ? 'bg-electric-600 text-white border-electric-600'
                        : `${cfg?.bg} ${cfg?.text} ${cfg?.border}`
                      : 'bg-surface2 text-slate-400 border-surface3 hover:border-slate-600 hover:text-white'
                  }`}
                  aria-pressed={isActive}
                  aria-label={`Filter by ${cat}`}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative sm:w-64">
            <RiSearchLine className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
            <input
              type="search"
              placeholder="Search stories…"
              value={searchQuery}
              onChange={(e) => { setSearchQuery(e.target.value); setVisibleCount(INITIAL_VISIBLE); }}
              className="w-full pl-10 pr-4 py-2.5 bg-surface2 border border-surface3 hover:border-slate-600 focus:border-electric-500 text-white placeholder:text-slate-600 rounded-lg text-sm transition-colors duration-300 focus:outline-none"
              aria-label="Search news stories"
            />
          </div>
        </motion.div>

        {/* Results count */}
        <p className="text-slate-500 text-sm mb-6" aria-live="polite">
          Showing {visible.length} of {filtered.length} stories
        </p>

        {/* News grid */}
        <AnimatePresence mode="popLayout">
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6"
          >
            {visible.map((story, i) => (
              <NewsCard key={story.id} story={story} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20 text-slate-500"
          >
            <RiSearchLine size={48} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">No stories match your search.</p>
          </motion.div>
        )}

        {/* Load More */}
        {hasMore && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center mt-10"
          >
            <button
              onClick={() => setVisibleCount((v) => v + 6)}
              className="btn-secondary px-8 py-3"
              aria-label="Load more news stories"
            >
              Load More Stories
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
