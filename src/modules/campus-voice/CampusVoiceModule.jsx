import React, { useState } from 'react';
import { PenSquare, Heart, CheckCircle2, Sparkles } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';

const CATEGORIES = ['All', 'Article', 'Story', 'Poem', 'Quote', 'Creative Writing', 'Opinion', 'Campus Experience'];

export default function CampusVoiceModule() {
  const { voiceSubmissions, setVoiceSubmissions, submitVoiceEntry, currentUser } = useAppStore();
  const [catFilter, setCatFilter] = useState('All');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    title: '',
    category: 'Article',
    content: '',
  });
  const [submittedNotice, setSubmittedNotice] = useState('');

  const published = voiceSubmissions.filter((s) => s.status === 'Published');
  const filtered = catFilter === 'All' ? published : published.filter((s) => s.category === catFilter);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim() || !form.content.trim()) return;
    submitVoiceEntry({
      title: form.title,
      category: form.category,
      content: form.content,
      author: currentUser.name,
      authorEmail: currentUser.email,
      department: currentUser.department,
    });
    setForm({ title: '', category: 'Article', content: '' });
    setShowForm(false);
    setSubmittedNotice(
      'Your Campus Voice entry has been submitted to the Editorial Review Queue (+25 points). Track its status in My Space → My Submissions.'
    );
  };

  const handleLike = (id) => {
    setVoiceSubmissions((prev) =>
      prev.map((item) => (item.id === id ? { ...item, likes: (item.likes || 0) + 1 } : item))
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy/15 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Student Community Desk
          </span>
          <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Campus Voice</h1>
          <p className="text-sm text-ink/70 mt-1">
            Articles, poems, quotes, stories, opinions, and authentic campus experiences written by Techno NJR students.
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowForm((s) => !s)}
          className="inline-flex items-center gap-2 bg-terracotta hover:bg-terracotta/90 text-ivory text-sm font-semibold px-4 py-2.5 rounded transition"
        >
          <PenSquare className="w-4 h-4" />
          <span>{showForm ? 'Close Submission Form' : 'Submit Your Voice'}</span>
        </button>
      </div>

      {submittedNotice && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs px-4 py-3 rounded flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span>{submittedNotice}</span>
        </div>
      )}

      {showForm && (
        <form onSubmit={handleSubmit} className="bg-sand border border-navy/15 rounded p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-editorial text-xl font-bold text-navy">Submit to Campus Voice</h2>
            <span className="text-xs text-ink/60">Submitting as {currentUser.name}</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <input
              required
              placeholder="Title of your article, poem, or reflection..."
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="md:col-span-2 bg-ivory border border-navy/15 rounded px-3 py-2 text-sm"
            />
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="bg-ivory border border-navy/15 rounded px-3 py-2 text-sm"
            >
              {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>
          <textarea
            required
            rows={5}
            placeholder="Write your piece here..."
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className="w-full bg-ivory border border-navy/15 rounded p-3 text-sm"
          />
          <div className="flex items-center justify-between">
            <span className="text-xs text-ink/60">
              All submissions receive human editorial review before publishing.
            </span>
            <button
              type="submit"
              className="bg-navy hover:bg-navy/90 text-ivory text-xs font-semibold px-4 py-2 rounded"
            >
              Submit for Editorial Review
            </button>
          </div>
        </form>
      )}

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setCatFilter(cat)}
            className={`px-3 py-1.5 rounded text-xs font-medium border transition ${
              catFilter === cat
                ? 'bg-navy text-ivory border-navy'
                : 'bg-ivory border-navy/15 text-ink/75 hover:bg-sand'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Published Contributions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filtered.map((item) => (
          <article key={item.id} className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                  {item.category}
                </span>
                {item.featured && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase bg-gold/15 text-gold px-2 py-0.5 rounded">
                    <Sparkles className="w-3 h-3" /> Featured
                  </span>
                )}
              </div>
              <h3 className="font-editorial text-xl font-bold text-navy leading-snug mb-2">
                {item.title}
              </h3>
              <p className="text-sm text-ink/80 whitespace-pre-line leading-relaxed">{item.content}</p>
            </div>

            <div className="mt-4 pt-3 border-t border-navy/10 flex items-center justify-between text-xs text-ink/65">
              <div>
                <span className="font-semibold text-navy">{item.author}</span> • {item.department}
              </div>
              <button
                type="button"
                onClick={() => handleLike(item.id)}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-sand hover:bg-terracotta hover:text-ivory transition"
              >
                <Heart className="w-3.5 h-3.5" /> {item.likes || 0}
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
