import React, { useState } from 'react';
import { Search, HelpCircle } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function FaqsHelpPage() {
  const { faqs } = useAppStore();
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState('All');

  const categories = ['All', 'Portal Use', 'Magazine Reading', 'Submissions', 'Publishing', 'Accounts'];

  const filtered = faqs.filter((f) => {
    const matchCat = cat === 'All' || f.category === cat;
    const q = query.trim().toLowerCase();
    const matchQ = !q || f.question.toLowerCase().includes(q) || f.answer.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta inline-flex items-center gap-1.5">
          <HelpCircle className="w-4 h-4" /> Help Centre
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">FAQs & Portal Guide</h1>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="flex items-center bg-sand border border-navy/15 rounded px-3 py-2 flex-1 min-w-[240px]">
          <Search className="w-4 h-4 text-ink/50 mr-2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search help articles, flipbook tips, submissions..."
            className="w-full bg-transparent text-sm focus:outline-none"
          />
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            className={`px-3 py-1 rounded text-xs font-medium border ${
              cat === c ? 'bg-navy text-ivory border-navy' : 'bg-ivory border-navy/15 text-ink/75'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((f) => (
          <div key={f.id} className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial">
            <span className="text-[10px] font-bold uppercase tracking-wider text-gold">{f.category}</span>
            <h2 className="font-editorial text-lg font-bold text-navy mt-1">{f.question}</h2>
            <p className="text-sm text-ink/80 mt-2 leading-relaxed">{f.answer}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
