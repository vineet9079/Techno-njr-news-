import React from 'react';
import { Link } from 'react-router-dom';
import { Printer, Award, Calendar, Newspaper } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function WeeklyDigestPage() {
  const { articles, events, voiceSubmissions } = useAppStore();
  const topStories = articles.filter((a) => a.status === 'Published').slice(0, 4);
  const achievements = articles.filter((a) => a.category === 'Achievements').slice(0, 2);
  const quote = voiceSubmissions.find((v) => v.category === 'Quote');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-navy text-ivory rounded p-6 border-b-4 border-terracotta flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-gold">
            Weekly Editorial Briefing • Issue #49
          </div>
          <h1 className="font-editorial text-3xl font-bold mt-1">Weekly Campus Digest</h1>
          <p className="text-xs text-ivory/75 mt-1">
            Curated top stories, student achievements, Campus Voice quote, and upcoming dates.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory text-xs font-semibold px-3.5 py-2 rounded"
        >
          <Printer className="w-3.5 h-3.5" /> Print Digest
        </button>
      </div>

      {quote && (
        <blockquote className="bg-sand border-l-4 border-gold p-5 rounded font-editorial text-lg italic text-navy">
          {quote.content}
          <footer className="text-xs not-italic font-sans font-semibold text-terracotta mt-2">
            — {quote.author}, {quote.department}
          </footer>
        </blockquote>
      )}

      <section className="bg-ivory border border-navy/15 rounded p-6 space-y-4">
        <h2 className="font-editorial text-xl font-bold text-navy flex items-center gap-2 border-b border-navy/10 pb-2">
          <Newspaper className="w-4 h-4 text-terracotta" /> Top Stories This Week
        </h2>
        <div className="divide-y divide-navy/10">
          {topStories.map((st) => (
            <div key={st.id} className="py-3 first:pt-0 last:pb-0">
              <Link to={`/article/${st.id}`} className="font-editorial text-lg font-bold text-navy hover:text-terracotta">
                {st.title}
              </Link>
              <p className="text-xs text-ink/75 mt-1">{st.excerpt}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-ivory border border-navy/15 rounded p-5 space-y-3">
          <h2 className="font-editorial text-lg font-bold text-navy flex items-center gap-2 border-b border-navy/10 pb-2">
            <Award className="w-4 h-4 text-gold" /> Key Achievements
          </h2>
          {achievements.map((a) => (
            <div key={a.id} className="text-xs">
              <div className="font-semibold text-navy">{a.title}</div>
              <p className="text-ink/70 mt-0.5">{a.excerpt}</p>
            </div>
          ))}
        </section>

        <section className="bg-ivory border border-navy/15 rounded p-5 space-y-3">
          <h2 className="font-editorial text-lg font-bold text-navy flex items-center gap-2 border-b border-navy/10 pb-2">
            <Calendar className="w-4 h-4 text-terracotta" /> Next 14 Days on Campus
          </h2>
          {events.slice(0, 4).map((ev) => (
            <div key={ev.id} className="text-xs flex justify-between gap-2">
              <span className="font-medium text-navy">{ev.title}</span>
              <span className="font-mono text-terracotta shrink-0">{ev.date}</span>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
