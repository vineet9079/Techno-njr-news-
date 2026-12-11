import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from 'lucide-react';
import { formatDate } from '../utils/helpers';

export default function VisualNewsCarousel({
  items = [],
  autoPlay = true,
  intervalMs = 5000,
  language = 'en',
}) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPlaying, setIsPlaying] = useState(autoPlay);

  useEffect(() => {
    setIsPlaying(autoPlay);
  }, [autoPlay]);

  useEffect(() => {
    if (!isPlaying || items.length <= 1) return undefined;
    const timer = setInterval(() => {
      setDirection(1);
      setIndex((prev) => (prev + 1) % items.length);
    }, Math.max(2000, intervalMs));
    return () => clearInterval(timer);
  }, [isPlaying, intervalMs, items.length]);

  if (!items.length) return null;

  const current = items[index % items.length];

  const goNext = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % items.length);
  };

  const goPrev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const title = language === 'hi' && current.titleHi ? current.titleHi : current.title;
  const excerpt = language === 'hi' && current.excerptHi ? current.excerptHi : current.excerpt;

  return (
    <div className="relative overflow-hidden rounded border border-navy/15 bg-sand shadow-editorial">
      <AnimatePresence mode="wait" custom={direction}>
        <motion.article
          key={current.id}
          custom={direction}
          initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
          transition={{ duration: 0.42, ease: 'easeOut' }}
          className="grid grid-cols-1 md:grid-cols-12"
        >
          {/* Full Visual Story Card Image */}
          <div className="md:col-span-7 relative bg-navy min-h-[240px] sm:min-h-[320px]">
            <img
              src={current.image}
              alt={title}
              className="w-full h-full object-cover max-h-[380px]"
            />
            {current.isPlaceholderImage && (
              <span className="absolute bottom-2 left-2 bg-navy/85 text-ivory text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
                Placeholder Visual
              </span>
            )}
            <span className="absolute top-3 left-3 bg-terracotta text-ivory text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-sm">
              {current.category}
            </span>
          </div>

          {/* Full Visual Story Card Editorial Copy */}
          <div className="md:col-span-5 p-5 sm:p-6 flex flex-col justify-between bg-ivory">
            <div>
              <div className="flex items-center gap-2 text-xs text-gold font-semibold uppercase tracking-wider mb-2">
                <span>{current.subCategory || current.department}</span>
                <span>•</span>
                <span>{formatDate(current.date)}</span>
              </div>
              <h2 className="font-editorial text-xl sm:text-2xl font-bold text-navy leading-snug mb-3">
                {title}
              </h2>
              <p className="text-sm text-ink/75 leading-relaxed line-clamp-4">
                {excerpt}
              </p>
            </div>

            <div className="mt-5 pt-4 border-t border-navy/10 flex items-center justify-between gap-3">
              <div className="text-xs text-ink/60">
                By <span className="font-semibold text-navy">{current.author}</span> • {current.readTime}
              </div>
              <Link
                to={`/article/${current.id}`}
                className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory text-xs font-semibold px-3.5 py-2 rounded transition shrink-0"
              >
                <span>{language === 'hi' ? 'पूरी रिपोर्ट पढ़ें' : 'Read Full Report'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </motion.article>
      </AnimatePresence>

      {/* Carousel Controls */}
      <div className="bg-sand/90 border-t border-navy/10 px-4 py-2 flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          {items.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-2 rounded-full transition-all ${
                i === index ? 'w-6 bg-terracotta' : 'w-2 bg-navy/25 hover:bg-navy/50'
              }`}
              aria-label={`Slide ${i + 1}`}
            />
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setIsPlaying((p) => !p)}
            className="p-1.5 rounded border border-navy/15 bg-ivory hover:bg-navy hover:text-ivory transition"
            title={isPlaying ? 'Pause Auto-Rotation' : 'Resume Auto-Rotation'}
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={goPrev}
            className="p-1.5 rounded border border-navy/15 bg-ivory hover:bg-navy hover:text-ivory transition"
            aria-label="Previous visual story"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            className="p-1.5 rounded border border-navy/15 bg-ivory hover:bg-navy hover:text-ivory transition"
            aria-label="Next visual story"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
