import React, { useState } from 'react';
import { Search } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import ArticleCard from '../components/ArticleCard';

const SUB_FILTERS = [
  'All',
  'College Announcements',
  'Institutional Developments',
  'Campus Events',
  'Technical Competition',
  'Sports',
];

export default function CampusNewsPage() {
  const { articles, globalSearch, setGlobalSearch } = useAppStore();
  const [subFilter, setSubFilter] = useState('All');

  const published = articles.filter((a) => a.status === 'Published');
  const filtered = published.filter((a) => {
    const matchesSub = subFilter === 'All' || a.subCategory === subFilter;
    const q = globalSearch.trim().toLowerCase();
    const matchesQ =
      !q ||
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.department.toLowerCase().includes(q) ||
      (a.tags || []).some((t) => t.toLowerCase().includes(q));
    return matchesSub && matchesQ;
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy/15 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Campus Reporting
          </span>
          <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Campus News</h1>
          <p className="text-sm text-ink/70 mt-1">
            Official college announcements, department activities, faculty stories, and institutional updates.
          </p>
        </div>

        <div className="flex items-center bg-sand border border-navy/15 rounded px-3 py-2 w-full sm:w-72">
          <Search className="w-4 h-4 text-ink/50 mr-2" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Filter headlines or departments..."
            className="w-full bg-transparent text-xs focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {SUB_FILTERS.map((f) => (
          <button
            key={f}
            type="button"
            onClick={() => setSubFilter(f)}
            className={`px-3 py-1.5 rounded text-xs font-medium border transition ${
              subFilter === f ? 'bg-navy text-ivory border-navy' : 'bg-ivory border-navy/15 text-ink/75 hover:bg-sand'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="p-10 text-center bg-sand rounded border border-navy/15 text-sm text-ink/65">
          No campus news stories match your current search or filter.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((art) => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      )}
    </div>
  );
}
