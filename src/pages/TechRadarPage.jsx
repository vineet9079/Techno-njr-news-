import React, { useState } from 'react';
import { useAppStore } from '../hooks/useAppStore';
import ArticleCard from '../components/ArticleCard';

const TOPICS = ['All', 'Artificial Intelligence', 'IoT & Cybersecurity', 'Electronics & Engineering', 'Software & Development'];

export default function TechRadarPage() {
  const { articles } = useAppStore();
  const [topic, setTopic] = useState('All');

  const tech = articles.filter((a) => a.status === 'Published' && a.category === 'Tech Radar');
  const filtered = topic === 'All' ? tech : tech.filter((a) => a.subCategory === topic);

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
          Research & Engineering Desk
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Tech Radar</h1>
        <p className="text-sm text-ink/70 mt-1">
          Artificial intelligence, software engineering, electronics, IoT, cybersecurity, and student technology explainers.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {TOPICS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTopic(t)}
            className={`px-3 py-1.5 rounded text-xs font-medium border ${
              topic === t ? 'bg-navy text-ivory border-navy' : 'bg-ivory border-navy/15 text-ink/75'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="p-8 bg-sand rounded border border-navy/15 text-sm text-ink/65 text-center">
          No Tech Radar explainers published in this sub-topic yet. Editors can publish new explainers in Publishing Studio.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((a) => (
            <ArticleCard key={a.id} article={a} />
          ))}
        </div>
      )}
    </div>
  );
}
