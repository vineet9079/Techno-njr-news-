import React from 'react';
import { Link } from 'react-router-dom';
import { Zap } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function BreakingTicker({ overrideConfig }) {
  const { articles, displayConfig, language } = useAppStore();
  const cfg = overrideConfig || displayConfig;

  if (!cfg.showBreakingTicker) return null;

  const breakingItems = articles.filter((a) => a.status === 'Published' && (a.breaking || a.featured));
  if (breakingItems.length === 0) return null;

  const tickerList = [...breakingItems, ...breakingItems];

  return (
    <div className="bg-terracotta text-ivory border-b border-navy/20 overflow-hidden">
      <div className="flex items-center">
        <div className="bg-navy px-3 sm:px-4 py-2 text-[11px] font-bold uppercase tracking-widest flex items-center gap-1.5 shrink-0 z-10">
          <Zap className="w-3.5 h-3.5 text-gold" />
          <span>{language === 'hi' ? 'ब्रेकिंग न्यूज़' : 'Breaking News'}</span>
        </div>

        <div className="flex-1 overflow-hidden py-2">
          <div
            className="ticker-track gap-10"
            style={{ '--ticker-duration': `${cfg.tickerSpeedSeconds || 32}s` }}
          >
            {tickerList.map((item, idx) => (
              <Link
                key={`${item.id}-${idx}`}
                to={`/article/${item.id}`}
                className="inline-flex items-center gap-3 text-xs sm:text-sm font-medium whitespace-nowrap hover:underline"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-gold shrink-0" />
                <span>{language === 'hi' && item.titleHi ? item.titleHi : item.title}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
