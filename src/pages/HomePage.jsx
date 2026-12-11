import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Award,
  MessageSquareText,
  BarChart3,
  Cpu,
  Headphones,
  Lightbulb,
  Megaphone,
} from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import VisualNewsCarousel from '../components/VisualNewsCarousel';
import ArticleCard from '../components/ArticleCard';

export default function HomePage() {
  const {
    articles,
    magazines,
    voiceSubmissions,
    polls,
    votedPolls,
    voteInPoll,
    events,
    displayConfig,
    language,
  } = useAppStore();

  const [highlightIdx, setHighlightIdx] = useState(0);
  const [quickPollChoice, setQuickPollChoice] = useState('');

  const publishedArticles = articles.filter((a) => a.status === 'Published');
  const featured = publishedArticles.filter((a) => a.featured);
  const latest = publishedArticles.slice(0, 4);
  const popular = [...publishedArticles].sort((a, b) => (b.views || 0) - (a.views || 0)).slice(0, 3);
  const techStories = publishedArticles.filter((a) => a.category === 'Tech Radar').slice(0, 3);
  const achievementStories = publishedArticles.filter((a) => a.category === 'Achievements').slice(0, 3);
  const latestMag = magazines.find((m) => m.status === 'Published') || magazines[0];
  const featuredVoices = voiceSubmissions.filter((v) => v.status === 'Published').slice(0, 3);
  const activePoll = polls.find((p) => p.status === 'Active');

  const rotatingHighlights = [
    { quote: 'Dream Bigger, Achieve More — Techno NJR', tag: 'Thought Leadership & Spotlight', img: '/images/campus-gate.png' },
    { quote: '₹45L Autonomous UAV Fleet Grant Awarded to Robotics Wing', tag: 'Research Milestone', img: '/images/campus-building.png' },
    { quote: 'Rangmanch 2026 & TechFest Registrations Live This Week', tag: 'Campus Pulse', img: '/images/campus-building.png' },
  ];

  useEffect(() => {
    if (!displayConfig.showRotatingHighlights) return undefined;
    const t = setInterval(() => setHighlightIdx((i) => (i + 1) % rotatingHighlights.length), 5500);
    return () => clearInterval(t);
  }, [displayConfig.showRotatingHighlights]);

  const currentHighlight = rotatingHighlights[highlightIdx];

  return (
    <div className="space-y-8">
      {/* Campus Reminder Strip */}
      {displayConfig.showAnnouncements && displayConfig.campusReminderText && (
        <div className="bg-sand border border-gold/40 rounded px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 text-navy font-medium">
            <Megaphone className="w-4 h-4 text-terracotta shrink-0" />
            <span>{displayConfig.campusReminderText}</span>
          </div>
          <Link to="/calendar" className="text-terracotta font-semibold hover:underline">
            View Deadlines →
          </Link>
        </div>
      )}

      {/* Hero Editorial Row: Visual News Carousel + Latest News + Spotlight */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-8 space-y-6">
          {displayConfig.showVisualCarousel && (
            <VisualNewsCarousel
              items={featured.length ? featured : latest}
              autoPlay={displayConfig.carouselAutoPlay}
              intervalMs={displayConfig.carouselIntervalMs}
              language={language}
            />
          )}

          {/* Quick Section Navigation Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 text-xs">
            {[
              { to: '/tech-radar', label: 'Tech Radar', icon: Cpu },
              { to: '/magazine', label: '3D Magazine', icon: BookOpen },
              { to: '/audio-news', label: 'Audio News', icon: Headphones },
              { to: '/problem-statements', label: 'Tech Challenges', icon: Lightbulb },
            ].map((q) => {
              const Icon = q.icon;
              return (
                <Link
                  key={q.to}
                  to={q.to}
                  className="bg-sand hover:bg-navy hover:text-ivory border border-navy/12 rounded p-3 flex items-center gap-2.5 font-semibold text-navy transition"
                >
                  <Icon className="w-4 h-4 text-terracotta shrink-0" />
                  <span>{q.label}</span>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Right Editorial Column: Latest Stories + Rotating Spotlight */}
        <div className="xl:col-span-4 space-y-5">
          {displayConfig.showLatestStories && (
            <section className="bg-ivory border border-navy/15 rounded p-4 shadow-editorial">
              <div className="flex items-center justify-between border-b border-navy/15 pb-2 mb-1">
                <h2 className="font-editorial text-lg font-bold text-navy">
                  {language === 'hi' ? 'ताज़ा समाचार' : 'Latest News'}
                </h2>
                <Link to="/campus-news" className="text-xs font-semibold text-terracotta hover:underline">
                  View All →
                </Link>
              </div>
              <div>
                {latest.slice(0, 3).map((art) => (
                  <ArticleCard key={art.id} article={art} compact />
                ))}
              </div>
            </section>
          )}

          {displayConfig.showRotatingHighlights && (
            <section className="relative rounded overflow-hidden border border-navy/15 bg-navy text-ivory shadow-editorial">
              <img
                src={currentHighlight.img}
                alt={currentHighlight.quote}
                className="w-full h-44 object-cover opacity-35"
              />
              <div className="absolute inset-0 p-5 flex flex-col justify-between bg-gradient-to-t from-navy via-navy/75 to-transparent">
                <span className="text-[10px] font-bold uppercase tracking-widest text-gold">
                  {currentHighlight.tag}
                </span>
                <div>
                  <div className="font-editorial text-xl font-bold leading-snug">
                    “{currentHighlight.quote}”
                  </div>
                  <div className="flex gap-1.5 mt-3">
                    {rotatingHighlights.map((_, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setHighlightIdx(i)}
                        className={`h-1.5 rounded-full transition-all ${
                          i === highlightIdx ? 'w-6 bg-gold' : 'w-2 bg-white/30'
                        }`}
                        aria-label={`Highlight ${i + 1}`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Mid-Page Trio: Tech Radar + Campus Voice + Active Poll */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tech Radar */}
        <section className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-navy/12 pb-2 mb-3">
              <h2 className="font-editorial text-xl font-bold text-navy">Tech Radar</h2>
              <Link to="/tech-radar" className="text-xs font-semibold text-terracotta hover:underline">
                View All →
              </Link>
            </div>
            <div className="divide-y divide-navy/10">
              {techStories.map((st) => (
                <ArticleCard key={st.id} article={st} compact />
              ))}
            </div>
          </div>
        </section>

        {/* Campus Voice */}
        {displayConfig.showCampusVoiceHighlight && (
          <section className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-navy/12 pb-2 mb-3">
                <h2 className="font-editorial text-xl font-bold text-navy flex items-center gap-2">
                  <MessageSquareText className="w-4 h-4 text-terracotta" /> Campus Voice
                </h2>
                <Link to="/campus-voice" className="text-xs font-semibold text-terracotta hover:underline">
                  View All →
                </Link>
              </div>
              <div className="space-y-3">
                {featuredVoices.map((v) => (
                  <div key={v.id} className="p-3 rounded bg-sand/70 border border-navy/10">
                    <span className="text-[10px] font-bold uppercase text-terracotta">{v.category}</span>
                    <div className="font-editorial font-bold text-sm text-navy mt-0.5 line-clamp-2">
                      {v.title}
                    </div>
                    <div className="text-[11px] text-ink/60 mt-1">— {v.author}</div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Quick Campus Poll */}
        {activePoll && (
          <section className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-navy/12 pb-2 mb-3">
                <h2 className="font-editorial text-xl font-bold text-navy flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-gold" /> Campus Polls
                </h2>
                <Link to="/polls" className="text-xs font-semibold text-terracotta hover:underline">
                  All Polls →
                </Link>
              </div>
              <p className="font-semibold text-sm text-navy mb-3">{activePoll.question}</p>
              <div className="space-y-2">
                {activePoll.options.map((opt) => {
                  const total = activePoll.options.reduce((s, o) => s + o.votes, 0) || 1;
                  const pct = Math.round((opt.votes / total) * 100);
                  const voted = Boolean(votedPolls[activePoll.id]);
                  return voted ? (
                    <div key={opt.id} className="text-xs space-y-1">
                      <div className="flex justify-between">
                        <span className="font-medium text-navy">{opt.label}</span>
                        <span className="font-mono text-terracotta font-semibold">{pct}%</span>
                      </div>
                      <div className="h-2 rounded bg-sand overflow-hidden">
                        <div className="h-full bg-terracotta" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  ) : (
                    <label key={opt.id} className="flex items-center gap-2 text-xs p-2 rounded bg-sand/60 hover:bg-sand cursor-pointer">
                      <input
                        type="radio"
                        name="home-poll"
                        checked={quickPollChoice === opt.id}
                        onChange={() => setQuickPollChoice(opt.id)}
                        className="accent-terracotta"
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            {!votedPolls[activePoll.id] && (
              <button
                type="button"
                disabled={!quickPollChoice}
                onClick={() => voteInPoll(activePoll.id, quickPollChoice)}
                className="mt-4 w-full bg-terracotta hover:bg-terracotta/90 disabled:opacity-45 text-ivory text-xs font-semibold py-2 rounded"
              >
                Vote Now
              </button>
            )}
          </section>
        )}
      </div>

      {/* Popular Stories & Achievements */}
      {displayConfig.showPopularStories && (
        <section className="space-y-4">
          <div className="flex items-center justify-between border-b border-navy/15 pb-2">
            <h2 className="font-editorial text-2xl font-bold text-navy">Popular & Trending Stories</h2>
            <Link to="/campus-news" className="text-xs font-semibold text-terracotta hover:underline">
              Explore Full Archive →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {popular.map((art) => (
              <ArticleCard key={art.id} article={art} />
            ))}
          </div>
        </section>
      )}

      {/* Lower Editorial Strip: Digital Magazine Highlight + Upcoming Events + Contribute CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {displayConfig.showMagazineHighlight && latestMag && (
          <section className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial flex gap-4">
            <img
              src={latestMag.coverImage}
              alt={latestMag.title}
              className="w-24 h-36 object-cover rounded border border-navy/20 shadow shrink-0"
            />
            <div className="flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gold">
                  Digital Magazine 3D
                </span>
                <h3 className="font-editorial text-lg font-bold text-navy mt-0.5 leading-snug">
                  {latestMag.title}
                </h3>
                <p className="text-xs text-ink/70 mt-1 line-clamp-3">{latestMag.subtitle}</p>
              </div>
              <Link
                to="/magazine"
                className="inline-flex items-center gap-1.5 bg-terracotta text-ivory text-xs font-semibold px-3 py-1.5 rounded w-fit mt-3"
              >
                <span>Open 3D Flipbook</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </section>
        )}

        {displayConfig.showUpcomingEvents && (
          <section className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial">
            <div className="flex items-center justify-between border-b border-navy/12 pb-2 mb-3">
              <h3 className="font-editorial text-lg font-bold text-navy flex items-center gap-2">
                <Calendar className="w-4 h-4 text-terracotta" /> Upcoming Events
              </h3>
              <Link to="/calendar" className="text-xs font-semibold text-terracotta hover:underline">
                Calendar →
              </Link>
            </div>
            <div className="space-y-2.5">
              {events.slice(0, 3).map((ev) => (
                <div key={ev.id} className="flex items-start gap-3 text-xs">
                  <div className="bg-navy text-ivory rounded px-2 py-1 text-center shrink-0 font-mono text-[10px]">
                    {ev.date.slice(5)}
                  </div>
                  <div className="min-w-0">
                    <div className="font-semibold text-navy truncate">{ev.title}</div>
                    <div className="text-ink/60 truncate">{ev.venue}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {displayConfig.showAchievements && (
          <section className="bg-terracotta text-ivory rounded p-5 shadow-editorial flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-ivory/85">
                <Award className="w-4 h-4" /> Be a Part of Something Bigger
              </div>
              <h3 className="font-editorial text-2xl font-bold mt-2 leading-snug">
                Share Your Research, Poetry & Campus Stories
              </h3>
              <p className="text-xs text-ivory/85 mt-2 leading-relaxed">
                Join {achievementStories.length + 120}+ student contributors publishing in Techno Chronicle and earning leaderboard badges.
              </p>
            </div>
            <div className="flex gap-2 mt-4">
              <Link
                to="/campus-voice"
                className="bg-ivory text-navy hover:bg-sand text-xs font-bold px-3.5 py-2 rounded transition"
              >
                Get Started →
              </Link>
              <Link
                to="/achievements"
                className="border border-ivory/40 hover:bg-white/10 text-ivory text-xs font-semibold px-3 py-2 rounded transition"
              >
                Achievements
              </Link>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
