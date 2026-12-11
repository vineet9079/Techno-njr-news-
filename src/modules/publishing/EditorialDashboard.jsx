import React from 'react';
import {
  FileText,
  BookOpen,
  GitPullRequest,
  BarChart3,
  Film,
  FileCode2,
  MonitorPlay,
  ArrowRight,
  RotateCcw,
} from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';

export default function EditorialDashboard({ onNavigateTab }) {
  const { articles, magazines, voiceSubmissions, polls, events, resetDemoData } = useAppStore();

  const publishedArticles = articles.filter((a) => a.status === 'Published').length;
  const publishedMags = magazines.filter((m) => m.status === 'Published').length;
  const pendingReview = voiceSubmissions.filter((s) =>
    ['Submitted', 'Screening', 'Under Review', 'Revision Requested'].includes(s.status)
  ).length;
  const totalVotes = polls.reduce(
    (sum, p) => sum + p.options.reduce((s, o) => s + o.votes, 0),
    0
  );

  const stats = [
    { label: 'Published Articles', value: publishedArticles, sub: `${articles.length} total records`, icon: FileText },
    { label: 'Digital Magazines', value: publishedMags, sub: `${magazines.length} studio projects`, icon: BookOpen },
    { label: 'Pending Submissions', value: pendingReview, sub: `${voiceSubmissions.length} Campus Voice entries`, icon: GitPullRequest },
    { label: 'Campus Poll Votes', value: totalVotes, sub: `${polls.length} polls • ${events.length} events`, icon: BarChart3 },
  ];

  const quickLaunches = [
    { id: 'flipbook', title: '3D Flipbook Studio PRO', desc: 'Build 3D magazines, import real PDFs via PDF.js, publish live.', icon: BookOpen },
    { id: 'media', title: 'Media Editing Studio', desc: 'Multi-track timeline, lower thirds, color grading & WebM export.', icon: Film },
    { id: 'documents', title: 'Smart Document Studio', desc: 'Adaptive editor for DOCX, PDF, PPTX, Images & Markdown.', icon: FileCode2 },
    { id: 'display', title: 'Display & Automation', desc: 'Configure ticker, visual carousel, popups & live homepage preview.', icon: MonitorPlay },
  ];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-editorial text-2xl font-bold text-ivory">Editorial Control Room</h1>
          <p className="text-xs text-ivory/65 mt-0.5">
            Manage TECHNO NJR NEWS V9 stories, 3D magazines, media timelines, and live homepage display rules.
          </p>
        </div>
        <button
          type="button"
          onClick={resetDemoData}
          className="inline-flex items-center gap-1.5 text-xs bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded border border-white/10"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Prototype Data
        </button>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((st) => {
          const Icon = st.icon;
          return (
            <div key={st.label} className="bg-navy border border-white/10 rounded p-4">
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-wider text-ivory/60">{st.label}</span>
                <Icon className="w-4 h-4 text-gold" />
              </div>
              <div className="font-editorial text-3xl font-bold text-ivory mt-2">{st.value}</div>
              <div className="text-[11px] text-ivory/55 mt-1">{st.sub}</div>
            </div>
          );
        })}
      </div>

      {/* Quick Launches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {quickLaunches.map((q) => {
          const Icon = q.icon;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onNavigateTab(q.id)}
              className="text-left bg-navy border border-white/10 hover:border-terracotta rounded p-4 transition group flex items-start gap-3"
            >
              <div className="p-2.5 rounded bg-terracotta/20 text-terracotta group-hover:bg-terracotta group-hover:text-ivory transition">
                <Icon className="w-5 h-5" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-editorial text-base font-bold text-ivory flex items-center justify-between">
                  <span>{q.title}</span>
                  <ArrowRight className="w-4 h-4 text-gold group-hover:translate-x-1 transition" />
                </div>
                <p className="text-xs text-ivory/65 mt-1 leading-relaxed">{q.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
