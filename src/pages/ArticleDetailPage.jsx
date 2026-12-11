import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Bookmark, BookmarkCheck, Volume2, Square, Globe } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import { formatDate } from '../utils/helpers';
import ArticleCard from '../components/ArticleCard';

export default function ArticleDetailPage() {
  const { id } = useParams();
  const {
    articles,
    bookmarks,
    toggleBookmark,
    recordReadingHistory,
    language,
    setLanguage,
  } = useAppStore();
  const [speaking, setSpeaking] = useState(false);

  const article = articles.find((a) => a.id === id);

  useEffect(() => {
    if (article) {
      recordReadingHistory(article.id);
    }
    return () => {
      if (typeof window !== 'undefined' && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, [article?.id]);

  if (!article) {
    return (
      <div className="p-10 text-center bg-sand rounded border border-navy/15 space-y-3">
        <h2 className="font-editorial text-2xl font-bold text-navy">Article Not Found</h2>
        <Link to="/campus-news" className="text-sm text-terracotta font-semibold hover:underline">
          ← Return to Campus News
        </Link>
      </div>
    );
  }

  const isSaved = bookmarks.includes(article.id);
  const title = language === 'hi' && article.titleHi ? article.titleHi : article.title;
  const excerpt = language === 'hi' && article.excerptHi ? article.excerptHi : article.excerpt;
  const body = language === 'hi' && article.contentHi ? article.contentHi : article.content;

  const toggleSpeak = () => {
    if (!window.speechSynthesis) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(`${title}. ${body}`);
    utter.lang = language === 'hi' ? 'hi-IN' : 'en-IN';
    utter.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const related = articles.filter((a) => a.id !== article.id && a.status === 'Published').slice(0, 3);

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link to="/campus-news" className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-terracotta">
          <ArrowLeft className="w-4 h-4" /> Back to Campus News
        </Link>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-navy/15 bg-sand text-xs font-medium"
          >
            <Globe className="w-3.5 h-3.5" />
            {language === 'en' ? 'Read in हिंदी' : 'Read in English'}
          </button>
          <button
            type="button"
            onClick={toggleSpeak}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded text-xs font-semibold ${
              speaking ? 'bg-terracotta text-ivory' : 'bg-navy text-ivory'
            }`}
          >
            {speaking ? <Square className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-gold" />}
            {speaking ? 'Stop Audio' : 'Listen'}
          </button>
          <button
            type="button"
            onClick={() => toggleBookmark(article.id)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded border border-navy/15 bg-ivory text-xs font-medium"
          >
            {isSaved ? <BookmarkCheck className="w-3.5 h-3.5 text-terracotta" /> : <Bookmark className="w-3.5 h-3.5" />}
            {isSaved ? 'Saved' : 'Save'}
          </button>
        </div>
      </div>

      <article className="bg-ivory border border-navy/15 rounded p-6 sm:p-8 shadow-editorial space-y-5">
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold uppercase tracking-wider text-terracotta">
          <span>{article.category}</span>
          <span>•</span>
          <span className="text-gold">{article.subCategory || article.department}</span>
        </div>

        <h1 className="font-editorial text-3xl sm:text-4xl font-bold text-navy leading-tight">
          {title}
        </h1>

        <p className="text-base text-ink/75 leading-relaxed border-l-4 border-terracotta pl-4">
          {excerpt}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-ink/60 border-y border-navy/10 py-3">
          <span>By <strong className="text-navy">{article.author}</strong></span>
          <span>{formatDate(article.date)}</span>
          <span>{article.readTime}</span>
          <span>{article.department}</span>
        </div>

        <div className="rounded overflow-hidden border border-navy/15 bg-navy">
          <img src={article.image} alt={title} className="w-full max-h-[440px] object-cover" />
        </div>

        <div className="space-y-4 text-base text-ink/90 leading-8 whitespace-pre-line">
          {body}
        </div>
      </article>

      <section className="space-y-4">
        <h2 className="font-editorial text-2xl font-bold text-navy">More From TECHNO NJR NEWS</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {related.map((r) => (
            <ArticleCard key={r.id} article={r} />
          ))}
        </div>
      </section>
    </div>
  );
}
