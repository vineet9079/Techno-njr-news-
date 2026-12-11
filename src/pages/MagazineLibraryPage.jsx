import React, { useState } from 'react';
import { BookOpen, Download, X, Bookmark } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import FlipbookReader3D from '../modules/flipbook/FlipbookReader3D';
import { downloadTextFile } from '../utils/helpers';

export default function MagazineLibraryPage() {
  const {
    magazines,
    magazineProgress,
    setMagazineProgress,
    magazineBookmarks,
    setMagazineBookmarks,
  } = useAppStore();

  const publishedMags = magazines.filter((m) => m.status === 'Published');
  const [activeMagId, setActiveMagId] = useState(publishedMags[0]?.id || '');
  const activeMag = publishedMags.find((m) => m.id === activeMagId);

  const toggleMagPageBookmark = (magId, pageIdx) => {
    setMagazineBookmarks((prev) => {
      const curr = prev[magId] || [];
      const next = curr.includes(pageIdx) ? curr.filter((p) => p !== pageIdx) : [...curr, pageIdx];
      return { ...prev, [magId]: next };
    });
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
          Digital Publications Archive
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">
          Digital Magazine Library (3D Flipbook)
        </h1>
        <p className="text-sm text-ink/70 mt-1">
          Read official Techno Chronicle editions with genuine 3D page turning, double-page spreads, zoom, fullscreen, and reading progress.
        </p>
      </div>

      {/* Live 3D Reader Stage */}
      {activeMag && (
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 bg-sand border border-navy/15 rounded px-4 py-2.5 text-xs">
            <div>
              <span className="font-editorial text-base font-bold text-navy">{activeMag.title}</span>
              <span className="text-ink/60 ml-2">({activeMag.issueNumber})</span>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    `${activeMag.id}.json`,
                    JSON.stringify(activeMag, null, 2),
                    'application/json'
                  )
                }
                className="inline-flex items-center gap-1 bg-ivory border border-navy/15 px-2.5 py-1.5 rounded font-medium hover:bg-navy hover:text-ivory transition"
              >
                <Download className="w-3.5 h-3.5" /> Download Edition Data
              </button>
              <button
                type="button"
                onClick={() => setActiveMagId('')}
                className="p-1.5 rounded bg-ivory border border-navy/15 hover:bg-terracotta hover:text-ivory"
                title="Close Reader"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <FlipbookReader3D
            magazine={activeMag}
            initialPage={magazineProgress[activeMag.id] || 0}
            onPageChange={(idx) =>
              setMagazineProgress((prev) => ({ ...prev, [activeMag.id]: idx }))
            }
            bookmarkedPages={magazineBookmarks[activeMag.id] || []}
            onToggleBookmarkPage={(idx) => toggleMagPageBookmark(activeMag.id, idx)}
          />
        </div>
      )}

      {/* Magazine Archive Shelf */}
      <div className="space-y-3">
        <h2 className="font-editorial text-2xl font-bold text-navy">Published Editions Archive</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {publishedMags.map((mag) => {
            const lastPage = (magazineProgress[mag.id] || 0) + 1;
            const total = mag.pages.length || 1;
            const pct = Math.min(100, Math.round((lastPage / total) * 100));
            const bmCount = (magazineBookmarks[mag.id] || []).length;

            return (
              <div key={mag.id} className="bg-ivory border border-navy/15 rounded overflow-hidden shadow-editorial flex flex-col">
                <div className="aspect-[16/10] bg-navy relative">
                  <img src={mag.coverImage} alt={mag.title} className="w-full h-full object-cover" />
                  <span className="absolute top-2.5 left-2.5 bg-terracotta text-ivory text-[10px] font-bold px-2 py-0.5 rounded-sm uppercase">
                    {mag.issueNumber}
                  </span>
                </div>
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div>
                    <h3 className="font-editorial text-lg font-bold text-navy">{mag.title}</h3>
                    <p className="text-xs text-ink/70 mt-1">{mag.subtitle}</p>
                    <div className="mt-3 space-y-1">
                      <div className="flex justify-between text-[11px] text-ink/60">
                        <span>Reading progress ({lastPage}/{total} pages)</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-sand rounded overflow-hidden">
                        <div className="h-full bg-terracotta" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-navy/10">
                    <span className="text-[11px] text-ink/60 inline-flex items-center gap-1">
                      <Bookmark className="w-3 h-3 text-gold" /> {bmCount} bookmarked
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveMagId(mag.id)}
                      className="inline-flex items-center gap-1.5 bg-navy hover:bg-terracotta text-ivory text-xs font-semibold px-3 py-1.5 rounded transition"
                    >
                      <BookOpen className="w-3.5 h-3.5" /> Open 3D Reader
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
