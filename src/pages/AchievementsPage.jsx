import React, { useState } from 'react';
import { Trophy } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import ArticleCard from '../components/ArticleCard';

export default function AchievementsPage() {
  const { articles } = useAppStore();
  const [filter, setFilter] = useState('All');

  const items = articles.filter((a) => a.status === 'Published' && a.category === 'Achievements');
  const filtered = filter === 'All' ? items : items.filter((a) => a.subCategory === filter);

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-gold inline-flex items-center gap-1.5">
          <Trophy className="w-3.5 h-3.5" /> Honour Roll
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Techno Achievements</h1>
        <p className="text-sm text-ink/70 mt-1">
          Academic distinctions, hackathons, sports championships, cultural honours, and national competitions.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', 'Technical Competition', 'Sports', 'Academic', 'Cultural'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            className={`px-3 py-1.5 rounded text-xs font-medium border ${
              filter === c ? 'bg-terracotta text-ivory border-terracotta' : 'bg-ivory border-navy/15 text-ink/75'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((a) => (
          <ArticleCard key={a.id} article={a} />
        ))}
      </div>
    </div>
  );
}
