import { useState, useRef, useCallback, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { RiCloseLine, RiArrowLeftLine, RiArrowRightLine, RiImageLine, RiTimeLine, RiMapPinLine } from 'react-icons/ri';
import { galleryData, galleryCategories } from '../data/galleryData';

function Lightbox({ images, currentIndex, onClose, onPrev, onNext }) {
  const image = images[currentIndex];

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    document.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [onClose, onPrev, onNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="lightbox-overlay fixed inset-0 z-[100] flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Image lightbox"
    >
      {/* Inner container */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className="relative w-full max-w-5xl glass-card rounded-2xl overflow-hidden border border-electric-500/20"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image */}
        <div className="relative aspect-video bg-surface">
          <img
            src={image.src}
            alt={image.title}
            className="w-full h-full object-cover"
            onError={(e) => { e.target.style.opacity = '0.3'; }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-surface/80 via-transparent to-transparent" />
        </div>

        {/* Info */}
        <div className="p-5 lg:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <span className="category-badge bg-electric-500/15 text-electric-400 border border-electric-500/30">
                  {image.category}
                </span>
                <div className="flex items-center gap-1 text-slate-500 text-xs">
                  <RiTimeLine size={12} />
                  <span>{image.time}</span>
                </div>
              </div>
              <h3 className="text-white font-bold text-xl mb-1">{image.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{image.description}</p>
            </div>
            <button
              onClick={onClose}
              className="flex-shrink-0 p-2 rounded-lg bg-surface2 hover:bg-surface3 text-slate-400 hover:text-white transition-all"
              aria-label="Close lightbox"
            >
              <RiCloseLine size={20} />
            </button>
          </div>
        </div>

        {/* Nav + Counter */}
        <div className="px-5 pb-5 flex items-center justify-between">
          <button
            onClick={onPrev}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface2 hover:bg-surface3 text-slate-300 hover:text-white transition-all text-sm font-medium"
            aria-label="Previous image"
          >
            <RiArrowLeftLine size={16} /> Prev
          </button>
          <span className="text-slate-500 text-sm font-mono">
            {currentIndex + 1} of {images.length}
          </span>
          <button
            onClick={onNext}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-surface2 hover:bg-surface3 text-slate-300 hover:text-white transition-all text-sm font-medium"
            aria-label="Next image"
          >
            Next <RiArrowRightLine size={16} />
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}

function GalleryCard({ item, index, onClick }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });

  return (
    <motion.button
      ref={ref}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: (index % 8) * 0.05 }}
      layout
      onClick={() => onClick(index)}
      className="group relative overflow-hidden rounded-xl aspect-square block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-electric-500"
      aria-label={`View image: ${item.title}`}
    >
      <img
        src={item.thumb}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        loading="lazy"
        onError={(e) => {
          e.target.style.opacity = '0.3';
          e.target.parentElement.style.background = '#1e2535';
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      <div className="absolute bottom-0 left-0 right-0 p-3 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
        <p className="text-white font-semibold text-sm leading-tight line-clamp-1">{item.title}</p>
        <div className="flex items-center gap-1 mt-1">
          <RiTimeLine size={10} className="text-electric-400" />
          <span className="text-electric-400 text-xs font-mono">{item.time}</span>
        </div>
      </div>
      {/* Category badge */}
      <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="category-badge bg-black/60 backdrop-blur-sm text-white border border-white/20 text-xs">
          {item.category}
        </span>
      </div>
    </motion.button>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const headingRef = useRef(null);
  const inView = useInView(headingRef, { once: true, margin: '-80px' });

  const filtered = activeCategory === 'All'
    ? galleryData
    : galleryData.filter((item) => item.category === activeCategory);

  const openLightbox = useCallback((index) => setLightboxIndex(index), []);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const prevImage = useCallback(() => setLightboxIndex((i) => (i > 0 ? i - 1 : filtered.length - 1)), [filtered.length]);
  const nextImage = useCallback(() => setLightboxIndex((i) => (i < filtered.length - 1 ? i + 1 : 0)), [filtered.length]);

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-abyss relative" aria-labelledby="gallery-heading">
      <div
        className="absolute top-0 left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(59,154,243,0.3), transparent)' }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 grid-bg opacity-15" aria-hidden="true" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          ref={headingRef}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <RiImageLine className="text-electric-400" size={20} />
            <span className="text-electric-400 font-mono text-sm tracking-widest uppercase">Visual Record</span>
          </div>
          <h2 id="gallery-heading" className="section-heading text-4xl sm:text-5xl lg:text-6xl text-white mb-4">
            The World <span className="gradient-text">Awakens</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-xl mx-auto">
            A visual chronicle of humanity's most extraordinary 48 hours.
          </p>
        </motion.div>

        {/* Category filters */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2, duration: 0.5 }}
          className="flex flex-wrap justify-center gap-2 mb-8"
          role="group"
          aria-label="Gallery categories"
        >
          {galleryCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-300 border ${
                activeCategory === cat
                  ? 'bg-electric-600 text-white border-electric-600 shadow-glow'
                  : 'bg-surface2 text-slate-400 border-surface3 hover:border-slate-600 hover:text-white'
              }`}
              aria-pressed={activeCategory === cat}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 lg:gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <GalleryCard key={item.id} item={item} index={i} onClick={openLightbox} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <Lightbox
            images={filtered}
            currentIndex={lightboxIndex}
            onClose={closeLightbox}
            onPrev={prevImage}
            onNext={nextImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
