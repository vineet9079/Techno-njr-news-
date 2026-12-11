import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Bookmark, History, Send, BookOpen } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import ArticleCard from '../components/ArticleCard';

export default function MySpacePage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = searchParams.get('tab') || 'bookmarks';
  const {
    articles,
    bookmarks,
    readingHistory,
    voiceSubmissions,
    magazines,
    magazineProgress,
    currentUser,
  } = useAppStore();

  const savedArticles = articles.filter((a) => bookmarks.includes(a.id));
  const historyItems = readingHistory
    .map((h) => ({ ...h, article: articles.find((a) => a.id === h.articleId) }))
    .filter((h) => h.article);

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Personal Reader Desk
          </span>
          <h1 className="font-editorial text-3xl font-bold text-navy mt-1">My Reading Space</h1>
          <p className="text-sm text-ink/70 mt-1">
            {currentUser.name} • {currentUser.department} • {currentUser.points} contributor points
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-sand p-1 rounded border border-navy/15 text-xs">
          {[
            ['bookmarks', 'Bookmarks', Bookmark],
            ['history', 'Reading History', History],
            ['submissions', 'My Submissions', Send],
          ].map(([id, label, Icon]) => (
            <button
              key={id}
              type="button"
              onClick={() => setSearchParams({ tab: id })}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded font-medium transition ${
                activeTab === id ? 'bg-navy text-ivory' : 'text-ink/75 hover:text-navy'
              }`}
            >
              <Icon className="w-3.5 h-3.5" /> {label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'bookmarks' && (
        <div className="space-y-6">
          {savedArticles.length === 0 ? (
            <div className="p-10 text-center bg-sand rounded border border-navy/15 text-sm text-ink/65">
              No bookmarked articles yet. Click the bookmark icon on any story to save it here.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          )}

          {/* Magazine Reading Progress */}
          <div className="bg-ivory border border-navy/15 rounded p-5 space-y-3">
            <h2 className="font-editorial text-xl font-bold text-navy flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-terracotta" /> Magazine Reading Progress
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {magazines.filter((m) => m.status === 'Published').map((m) => {
                const pg = (magazineProgress[m.id] || 0) + 1;
                const pct = Math.min(100, Math.round((pg / (m.pages.length || 1)) * 100));
                return (
                  <div key={m.id} className="p-3 rounded bg-sand border border-navy/10 text-xs space-y-1.5">
                    <div className="flex justify-between font-semibold text-navy">
                      <span>{m.title}</span>
                      <span>{pct}%</span>
                    </div>
                    <div className="h-1.5 bg-ivory rounded overflow-hidden">
                      <div className="h-full bg-terracotta" style={{ width: `${pct}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'history' && (
        <div className="space-y-3">
          {historyItems.length === 0 ? (
            <div className="p-10 text-center bg-sand rounded border border-navy/15 text-sm text-ink/65">
              Your reading history will appear here as you open articles.
            </div>
          ) : (
            historyItems.map((h) => (
              <div key={h.articleId} className="bg-ivory border border-navy/15 rounded p-4 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-[10px] font-bold uppercase text-terracotta">{h.article.category}</span>
                  <Link to={`/article/${h.article.id}`} className="block font-editorial text-lg font-bold text-navy hover:text-terracotta">
                    {h.article.title}
                  </Link>
                  <div className="text-xs text-ink/55 mt-0.5">
                    Visited {new Date(h.visitedAt).toLocaleString('en-IN')}
                  </div>
                </div>
                <span className="text-xs font-mono bg-sand px-2.5 py-1 rounded text-navy">
                  {h.progress}% read
                </span>
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === 'submissions' && (
        <div className="space-y-3">
          {voiceSubmissions.length === 0 ? (
            <div className="p-10 text-center bg-sand rounded border border-navy/15 text-sm text-ink/65">
              No Campus Voice submissions yet.
            </div>
          ) : (
            voiceSubmissions.map((sub) => (
              <div key={sub.id} className="bg-ivory border border-navy/15 rounded p-4 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold uppercase text-terracotta">{sub.category}</span>
                  <span className="px-2.5 py-0.5 rounded bg-navy text-ivory text-xs font-semibold">
                    {sub.status}
                  </span>
                </div>
                <h3 className="font-editorial text-lg font-bold text-navy">{sub.title}</h3>
                <p className="text-xs text-ink/70 line-clamp-2">{sub.content}</p>
                {sub.revisionMessage && (
                  <div className="p-2.5 rounded bg-amber-50 border border-amber-300 text-xs text-amber-900">
                    <strong>Editorial Feedback:</strong> {sub.revisionMessage}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
