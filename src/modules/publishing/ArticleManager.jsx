import React, { useState } from 'react';
import { Plus, Edit3, Trash2, Save, X } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { WORKFLOW_STATES } from '../../data/seedData';
import { estimateReadTime, generateId } from '../../utils/helpers';

const EMPTY_ARTICLE = {
  id: '',
  title: '',
  titleHi: '',
  excerpt: '',
  excerptHi: '',
  content: '',
  contentHi: '',
  category: 'Campus News',
  subCategory: 'College Announcements',
  department: 'CSE',
  author: 'Editorial Desk',
  date: new Date().toISOString().slice(0, 10),
  image: '/images/campus-building.png',
  isPlaceholderImage: false,
  featured: false,
  breaking: false,
  popular: false,
  status: 'Published',
  tags: ['Campus'],
};

export default function ArticleManager() {
  const { articles, upsertArticle, deleteArticle } = useAppStore();
  const [editing, setEditing] = useState(null);
  const [filterCat, setFilterCat] = useState('All');

  const filtered =
    filterCat === 'All' ? articles : articles.filter((a) => a.category === filterCat);

  const handleSave = (e) => {
    e.preventDefault();
    if (!editing.title.trim()) return;
    upsertArticle({
      ...editing,
      id: editing.id || generateId('art'),
      slug: editing.title.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
      readTime: estimateReadTime(editing.content),
    });
    setEditing(null);
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <h2 className="font-editorial text-xl font-bold text-ivory">Articles & News Manager</h2>
          <select
            value={filterCat}
            onChange={(e) => setFilterCat(e.target.value)}
            className="bg-navy border border-white/15 rounded px-2.5 py-1.5 text-ivory"
          >
            <option value="All">All Categories</option>
            <option value="Campus News">Campus News</option>
            <option value="Tech Radar">Tech Radar</option>
            <option value="Achievements">Achievements</option>
          </select>
        </div>

        <button
          type="button"
          onClick={() => setEditing({ ...EMPTY_ARTICLE })}
          className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory font-semibold px-3 py-2 rounded"
        >
          <Plus className="w-4 h-4" /> Create New Article
        </button>
      </div>

      {editing && (
        <form onSubmit={handleSave} className="bg-navy border border-gold/40 rounded p-4 space-y-3">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="font-bold text-gold uppercase">
              {editing.id ? 'Edit Article' : 'Draft New Article'}
            </span>
            <button type="button" onClick={() => setEditing(null)} className="text-ivory/60 hover:text-ivory">
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              required
              placeholder="Headline (English)"
              value={editing.title}
              onChange={(e) => setEditing({ ...editing, title: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            />
            <input
              placeholder="Headline (Hindi — optional)"
              value={editing.titleHi || ''}
              onChange={(e) => setEditing({ ...editing, titleHi: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            />
            <select
              value={editing.category}
              onChange={(e) => setEditing({ ...editing, category: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            >
              <option value="Campus News">Campus News</option>
              <option value="Tech Radar">Tech Radar</option>
              <option value="Achievements">Achievements</option>
            </select>
            <select
              value={editing.status}
              onChange={(e) => setEditing({ ...editing, status: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            >
              {WORKFLOW_STATES.map((st) => (
                <option key={st} value={st}>{st}</option>
              ))}
            </select>
            <input
              placeholder="Author"
              value={editing.author}
              onChange={(e) => setEditing({ ...editing, author: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            />
            <select
              value={editing.image}
              onChange={(e) =>
                setEditing({
                  ...editing,
                  image: e.target.value,
                  isPlaceholderImage: e.target.value.includes('placeholders'),
                })
              }
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            >
              <option value="/images/campus-building.png">Real Photo: Campus Building</option>
              <option value="/images/campus-gate.png">Real Photo: Campus Gate</option>
              <option value="/images/placeholders/tech-ai.svg">Placeholder: Tech Radar AI</option>
              <option value="/images/placeholders/robotics-lab.svg">Placeholder: Robotics Lab</option>
              <option value="/images/placeholders/hackathon.svg">Placeholder: Hackathon</option>
            </select>
          </div>

          <input
            placeholder="Short Excerpt / Deck"
            value={editing.excerpt}
            onChange={(e) => setEditing({ ...editing, excerpt: e.target.value })}
            className="w-full bg-[#0B1120] border border-white/15 rounded px-3 py-2"
          />

          <textarea
            rows={5}
            required
            placeholder="Full Article Body (English)"
            value={editing.content}
            onChange={(e) => setEditing({ ...editing, content: e.target.value })}
            className="w-full bg-[#0B1120] border border-white/15 rounded p-3"
          />

          <div className="flex flex-wrap items-center gap-4">
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.featured}
                onChange={(e) => setEditing({ ...editing, featured: e.target.checked })}
                className="accent-terracotta"
              />
              Featured in Visual Carousel
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.breaking}
                onChange={(e) => setEditing({ ...editing, breaking: e.target.checked })}
                className="accent-terracotta"
              />
              Breaking News Ticker
            </label>
            <label className="inline-flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={editing.popular}
                onChange={(e) => setEditing({ ...editing, popular: e.target.checked })}
                className="accent-terracotta"
              />
              Popular Stories
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setEditing(null)} className="px-3 py-1.5 rounded bg-white/10">
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded bg-terracotta hover:bg-terracotta/90 font-semibold"
            >
              <Save className="w-3.5 h-3.5" /> Save Article
            </button>
          </div>
        </form>
      )}

      {/* Articles Table */}
      <div className="bg-navy border border-white/10 rounded overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-white/10 text-[11px] uppercase tracking-wider text-gold">
              <th className="p-3">Headline</th>
              <th className="p-3">Category</th>
              <th className="p-3">Author</th>
              <th className="p-3">Status</th>
              <th className="p-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {filtered.map((art) => (
              <tr key={art.id} className="hover:bg-white/5">
                <td className="p-3 max-w-md">
                  <div className="font-semibold text-ivory">{art.title}</div>
                  <div className="text-[10px] text-ivory/50 mt-0.5">
                    {art.date} • {art.views} views {art.breaking ? '• BREAKING' : ''} {art.featured ? '• FEATURED' : ''}
                  </div>
                </td>
                <td className="p-3 text-ivory/80">{art.category}</td>
                <td className="p-3 text-ivory/75">{art.author}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold">
                    {art.status}
                  </span>
                </td>
                <td className="p-3 text-right space-x-1.5 whitespace-nowrap">
                  <button
                    type="button"
                    onClick={() => setEditing(art)}
                    className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-gold"
                    title="Edit"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteArticle(art.id)}
                    className="p-1.5 rounded bg-red-500/15 hover:bg-red-500/30 text-red-400"
                    title="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
