import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, BookmarkCheck, Clock } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import { formatDate } from '../utils/helpers';

export default function ArticleCard({ article, compact = false }) {
  const { bookmarks, toggleBookmark, language } = useAppStore();
  const isSaved = bookmarks.includes(article.id);
  const title = language === 'hi' && article.titleHi ? article.titleHi : article.title;
  const excerpt = language === 'hi' && article.excerptHi ? article.excerptHi : article.excerpt;

  if (compact) {
    return (
      <div className="flex gap-3 py-3 border-b border-navy/10 last:border-b-0 group">
        <img
          src={article.image}
          alt={title}
          className="w-20 h-16 object-cover rounded border border-navy/10 shrink-0 bg-navy"
        />
        <div className="min-w-0 flex-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-terracotta">
            {article.subCategory || article.category}
          </div>
          <Link
            to={`/article/${article.id}`}
            className="font-editorial text-sm font-bold text-navy group-hover:text-terracotta transition line-clamp-2 leading-snug"
          >
            {title}
          </Link>
          <div className="text-[11px] text-ink/55 mt-0.5">{formatDate(article.date)}</div>
        </div>
      </div>
    );
  }

  return (
    <article className="bg-ivory border border-navy/12 rounded overflow-hidden shadow-editorial flex flex-col hover:border-terracotta/40 transition">
      <div className="relative aspect-[16/10] bg-navy overflow-hidden">
        <img
          src={article.image}
          alt={title}
          className="w-full h-full object-cover hover:scale-[1.02] transition duration-300"
        />
        <span className="absolute top-2.5 left-2.5 bg-navy/90 text-ivory text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
          {article.category}
        </span>
        <button
          type="button"
          onClick={() => toggleBookmark(article.id)}
          className="absolute top-2.5 right-2.5 p-1.5 rounded bg-ivory/90 text-navy hover:text-terracotta transition"
          aria-label={isSaved ? 'Remove bookmark' : 'Bookmark article'}
        >
          {isSaved ? <BookmarkCheck className="w-4 h-4 text-terracotta" /> : <Bookmark className="w-4 h-4" />}
        </button>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-semibold text-gold uppercase tracking-wider mb-1">
            {article.subCategory || article.department}
          </div>
          <Link to={`/article/${article.id}`}>
            <h3 className="font-editorial text-lg font-bold text-navy hover:text-terracotta transition leading-snug mb-2">
              {title}
            </h3>
          </Link>
          <p className="text-xs text-ink/75 leading-relaxed line-clamp-3">{excerpt}</p>
        </div>

        <div className="mt-4 pt-3 border-t border-navy/10 flex items-center justify-between text-[11px] text-ink/60">
          <span className="font-medium text-navy/80">{article.author}</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {article.readTime}
          </span>
        </div>
      </div>
    </article>
  );
}
