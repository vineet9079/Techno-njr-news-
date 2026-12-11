import React, { useRef, useState, useEffect, forwardRef } from 'react';
import HTMLFlipBook from 'react-pageflip';
import {
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Minimize2,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Bookmark,
  BookmarkCheck,
  Repeat,
  RotateCcw,
} from 'lucide-react';
import { playPageTurnSound } from '../../utils/helpers';

const MagazinePageSurface = forwardRef(({ page, pageIndex, totalPages }, ref) => {
  const isCover = page.type === 'cover' || page.type === 'backcover';
  const isEven = pageIndex % 2 === 0;
  const shadowClass =
    page.shadowStyle === 'lg'
      ? 'shadow-xl'
      : page.shadowStyle === 'md'
      ? 'shadow-md'
      : 'shadow-sm';

  // If this page is a rendered PDF page or full-bleed imported image page
  if (page.type === 'pdf-page' || page.type === 'image-page') {
    return (
      <div
        ref={ref}
        data-density={isCover ? 'hard' : 'soft'}
        className={`flipbook-page ${isEven ? 'flipbook-page-right' : 'flipbook-page-left'} h-full w-full flex flex-col`}
        style={{ backgroundColor: page.bgColor || '#FAF8F4' }}
      >
        <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-white">
          <img
            src={page.image}
            alt={page.title || `Page ${pageIndex + 1}`}
            className="w-full h-full object-contain select-none pointer-events-none"
          />
        </div>
        {(page.caption || page.showPageNumber) && (
          <div className="px-4 py-1.5 bg-sand/90 border-t border-navy/10 flex items-center justify-between text-[10px] text-ink/70">
            <span className="truncate">{page.caption || page.section}</span>
            {page.showPageNumber && (
              <span className="font-mono font-semibold shrink-0 ml-2">
                {pageIndex + 1} / {totalPages}
              </span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div
      ref={ref}
      data-density={isCover ? 'hard' : 'soft'}
      className={`flipbook-page ${isCover ? 'flipbook-cover' : ''} ${
        !isCover ? (isEven ? 'flipbook-page-right' : 'flipbook-page-left') : ''
      } h-full w-full flex flex-col justify-between select-none ${shadowClass}`}
      style={{
        backgroundColor: page.bgColor || '#FAF8F4',
        color: page.textColor || '#111827',
        padding: `${page.padding ?? 24}px`,
        fontFamily:
          page.fontFamily === 'Playfair Display'
            ? '"Playfair Display", Georgia, serif'
            : page.fontFamily === 'JetBrains Mono'
            ? '"JetBrains Mono", monospace'
            : '"Inter", system-ui, sans-serif',
        border: page.borderStyle && page.borderStyle !== 'none' ? page.borderStyle : undefined,
      }}
    >
      {/* Top Running Header */}
      {page.headerText && (
        <div
          className="flex items-center justify-between pb-2 mb-3 border-b text-[9px] font-bold uppercase tracking-[0.18em] opacity-75"
          style={{ borderColor: page.accentColor || '#C27829' }}
        >
          <span>{page.headerText}</span>
          <span>{page.section}</span>
        </div>
      )}

      {/* Body Content */}
      <div
        className="flex-1 flex flex-col overflow-hidden"
        style={{ textAlign: page.textAlign || 'left' }}
      >
        {page.subtitle && (
          <div
            className="text-[10px] font-bold uppercase tracking-[0.15em] mb-1.5"
            style={{ color: page.accentColor || '#BD4221' }}
          >
            {page.subtitle}
          </div>
        )}

        <h3
          className="font-editorial font-bold leading-tight mb-2.5"
          style={{
            fontSize: isCover ? '24px' : `${Math.max(16, (page.fontSize || 13) + 6)}px`,
          }}
        >
          {page.title}
        </h3>

        {page.image && (
          <div className="my-2 rounded overflow-hidden border border-black/10 bg-black/10 shrink-0">
            <img
              src={page.image}
              alt={page.title}
              className={`w-full ${isCover ? 'h-48' : 'h-36'} object-cover pointer-events-none`}
            />
          </div>
        )}

        <div
          className="whitespace-pre-line overflow-hidden flex-1 mt-1"
          style={{
            fontSize: `${page.fontSize || 13}px`,
            lineHeight: page.lineHeight || 1.6,
          }}
        >
          {page.body}
        </div>

        {page.caption && (
          <div className="mt-2 pt-1.5 border-t border-current/15 text-[10px] italic opacity-75">
            {page.caption}
          </div>
        )}
      </div>

      {/* Bottom Running Footer */}
      <div className="pt-2 mt-2 border-t border-current/15 flex items-center justify-between text-[9px] uppercase tracking-wider opacity-70">
        <span>{page.footerText || 'TECHNO NJR NEWS'}</span>
        {page.showPageNumber && (
          <span className="font-mono font-bold">
            {pageIndex + 1} / {totalPages}
          </span>
        )}
      </div>
    </div>
  );
});

MagazinePageSurface.displayName = 'MagazinePageSurface';

export default function FlipbookReader3D({
  magazine,
  forceMobile = false,
  initialPage = 0,
  onPageChange,
  bookmarkedPages = [],
  onToggleBookmarkPage,
  compactToolbar = false,
}) {
  const bookRef = useRef(null);
  const containerRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(initialPage);
  const [zoom, setZoom] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [autoIntervalSec, setAutoIntervalSec] = useState(3.5);
  const [flipSpeedMs, setFlipSpeedMs] = useState(850);
  const [direction, setDirection] = useState('forward');
  const [loopPlayback, setLoopPlayback] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [isMobileViewport, setIsMobileViewport] = useState(
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  );

  const pages = magazine?.pages || [];
  const totalPages = pages.length;
  const singlePageMode = forceMobile || isMobileViewport;

  useEffect(() => {
    const onResize = () => setIsMobileViewport(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Automatic 3D page-turn engine
  useEffect(() => {
    if (!isAutoPlaying || totalPages <= 1) return undefined;
    const timer = setInterval(() => {
      const api = bookRef.current?.pageFlip?.();
      if (!api) return;
      const idx = api.getCurrentPageIndex();
      if (direction === 'forward') {
        if (idx >= totalPages - 1) {
          if (loopPlayback) {
            api.turnToPage(0);
          } else {
            setIsAutoPlaying(false);
          }
        } else {
          api.flipNext();
        }
      } else {
        if (idx <= 0) {
          if (loopPlayback) {
            api.turnToPage(totalPages - 1);
          } else {
            setIsAutoPlaying(false);
          }
        } else {
          api.flipPrev();
        }
      }
    }, Math.max(1200, autoIntervalSec * 1000));

    return () => clearInterval(timer);
  }, [isAutoPlaying, autoIntervalSec, direction, loopPlayback, totalPages]);

  const handleFlip = (e) => {
    const nextIdx = e.data;
    setCurrentPage(nextIdx);
    if (soundEnabled) {
      playPageTurnSound();
    }
    if (typeof onPageChange === 'function') {
      onPageChange(nextIdx);
    }
  };

  const flipNext = () => bookRef.current?.pageFlip?.()?.flipNext();
  const flipPrev = () => bookRef.current?.pageFlip?.()?.flipPrev();
  const jumpToPage = (idx) => bookRef.current?.pageFlip?.()?.flip(idx);

  const triggerCoverOpening = () => {
    const api = bookRef.current?.pageFlip?.();
    if (!api) return;
    api.turnToPage(0);
    setTimeout(() => {
      if (totalPages > 1) api.flipNext();
    }, 350);
  };

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Fullscreen unavailable in embedded iframe
    }
  };

  if (!magazine || totalPages === 0) {
    return (
      <div className="p-8 text-center text-sm text-ivory/60 bg-navy/40 rounded border border-white/10">
        No magazine pages available. Add pages or import a PDF to begin.
      </div>
    );
  }

  const pageWidth = singlePageMode ? 320 : magazine.pageSize?.width || 420;
  const pageHeight = singlePageMode ? 460 : magazine.pageSize?.height || 580;
  const progressPct = Math.round(((currentPage + 1) / totalPages) * 100);
  const isCurrentBookmarked = bookmarkedPages.includes(currentPage);

  return (
    <div
      ref={containerRef}
      className={`flex flex-col rounded border border-white/15 bg-[#121B2E] text-ivory overflow-hidden ${
        isFullscreen ? 'h-screen w-screen' : ''
      }`}
    >
      {/* Top Controls Bar */}
      <div className="px-3 py-2 bg-navy border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={flipPrev}
            className="p-1.5 rounded bg-white/10 hover:bg-terracotta transition"
            title="Previous Page"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="font-mono text-xs px-2 py-1 rounded bg-white/5 border border-white/10">
            Page {currentPage + 1} / {totalPages}
          </span>
          <button
            type="button"
            onClick={flipNext}
            className="p-1.5 rounded bg-white/10 hover:bg-terracotta transition"
            title="Next Page"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={triggerCoverOpening}
            className="hidden sm:inline-flex items-center gap-1 px-2 py-1 rounded bg-white/5 hover:bg-white/15 border border-white/10 text-[11px]"
            title="Replay Cover Opening Animation"
          >
            <RotateCcw className="w-3 h-3 text-gold" />
            <span>Open Cover</span>
          </button>
        </div>

        {/* Auto-play & Animation Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setIsAutoPlaying((p) => !p)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-semibold transition ${
              isAutoPlaying
                ? 'bg-terracotta text-ivory'
                : 'bg-white/10 hover:bg-white/20 text-ivory'
            }`}
          >
            {isAutoPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{isAutoPlaying ? 'Stop Auto' : 'Auto Flip'}</span>
          </button>

          {!compactToolbar && (
            <>
              <label className="hidden md:flex items-center gap-1 text-[11px] text-ivory/75">
                <span>Interval:</span>
                <select
                  value={autoIntervalSec}
                  onChange={(e) => setAutoIntervalSec(Number(e.target.value))}
                  className="bg-navy border border-white/15 rounded px-1.5 py-0.5 text-ivory"
                >
                  <option value={2}>2s</option>
                  <option value={3.5}>3.5s</option>
                  <option value={5}>5s</option>
                  <option value={8}>8s</option>
                </select>
              </label>

              <label className="hidden md:flex items-center gap-1 text-[11px] text-ivory/75">
                <span>Speed:</span>
                <select
                  value={flipSpeedMs}
                  onChange={(e) => setFlipSpeedMs(Number(e.target.value))}
                  className="bg-navy border border-white/15 rounded px-1.5 py-0.5 text-ivory"
                >
                  <option value={500}>Fast</option>
                  <option value={850}>Natural</option>
                  <option value={1300}>Slow</option>
                </select>
              </label>

              <select
                value={direction}
                onChange={(e) => setDirection(e.target.value)}
                className="hidden lg:block bg-navy border border-white/15 rounded px-1.5 py-0.5 text-[11px] text-ivory"
                title="Playback Direction"
              >
                <option value="forward">Forward →</option>
                <option value="backward">← Reverse</option>
              </select>

              <button
                type="button"
                onClick={() => setLoopPlayback((l) => !l)}
                className={`p-1.5 rounded border ${
                  loopPlayback
                    ? 'border-gold text-gold bg-gold/10'
                    : 'border-white/10 text-ivory/50'
                }`}
                title="Toggle Loop Playback"
              >
                <Repeat className="w-3.5 h-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setSoundEnabled((s) => !s)}
            className="p-1.5 rounded bg-white/10 hover:bg-white/20"
            title={soundEnabled ? 'Mute Page-Turn Sound' : 'Enable Page-Turn Sound'}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5 text-gold" /> : <VolumeX className="w-3.5 h-3.5" />}
          </button>

          {onToggleBookmarkPage && (
            <button
              type="button"
              onClick={() => onToggleBookmarkPage(currentPage)}
              className={`p-1.5 rounded ${
                isCurrentBookmarked ? 'bg-terracotta text-ivory' : 'bg-white/10 hover:bg-white/20'
              }`}
              title="Bookmark Current Page"
            >
              {isCurrentBookmarked ? (
                <BookmarkCheck className="w-3.5 h-3.5" />
              ) : (
                <Bookmark className="w-3.5 h-3.5" />
              )}
            </button>
          )}

          <div className="flex items-center gap-1 border-l border-white/10 pl-2">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.7, Number((z - 0.1).toFixed(2))))}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20"
              title="Zoom Out"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-[11px] w-10 text-center">{Math.round(zoom * 100)}%</span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.45, Number((z + 0.1).toFixed(2))))}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20"
              title="Zoom In"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={toggleFullscreen}
              className="p-1.5 rounded bg-white/10 hover:bg-white/20"
              title="Toggle Fullscreen"
            >
              {isFullscreen ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Reading Progress Bar */}
      <div className="h-1 bg-white/10 w-full">
        <div
          className="h-full bg-terracotta transition-all duration-300"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      {/* 3D Flipbook Stage */}
      <div className="flipbook-stage flex-1 flex items-center justify-center p-4 sm:p-6 overflow-auto min-h-[520px] bg-gradient-to-b from-[#162038] to-[#0B1120]">
        <div
          style={{
            transform: `scale(${zoom})`,
            transformOrigin: 'center center',
            transition: 'transform 0.2s ease',
          }}
        >
          <HTMLFlipBook
            key={`${magazine.id}-${totalPages}-${singlePageMode ? 'mobile' : 'desktop'}-${flipSpeedMs}`}
            ref={bookRef}
            width={pageWidth}
            height={pageHeight}
            size="fixed"
            minWidth={280}
            maxWidth={560}
            minHeight={400}
            maxHeight={760}
            maxShadowOpacity={0.65}
            showCover={true}
            mobileScrollSupport={true}
            usePortrait={singlePageMode}
            flippingTime={flipSpeedMs}
            drawShadow={true}
            startPage={Math.min(currentPage, totalPages - 1)}
            onFlip={handleFlip}
            className="shadow-magazine mx-auto"
          >
            {pages.map((pg, idx) => (
              <MagazinePageSurface
                key={pg.id}
                page={pg}
                pageIndex={idx}
                totalPages={totalPages}
              />
            ))}
          </HTMLFlipBook>
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      <div className="bg-navy/95 border-t border-white/10 px-3 py-2 flex items-center gap-2 overflow-x-auto studio-scroll">
        <span className="text-[10px] uppercase tracking-wider text-ivory/50 shrink-0 mr-1">
          Drag corner or click thumbnail:
        </span>
        {pages.map((pg, idx) => (
          <button
            key={pg.id}
            type="button"
            onClick={() => jumpToPage(idx)}
            className={`shrink-0 px-2.5 py-1 rounded text-[11px] border transition ${
              currentPage === idx
                ? 'bg-terracotta border-terracotta text-ivory font-semibold'
                : 'bg-white/5 border-white/10 text-ivory/70 hover:bg-white/15'
            }`}
          >
            {idx + 1}. {pg.section || pg.title?.slice(0, 14) || 'Page'}
          </button>
        ))}
      </div>
    </div>
  );
}
