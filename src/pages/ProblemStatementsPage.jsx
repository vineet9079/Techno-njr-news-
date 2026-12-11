import React, { useState } from 'react';
import { Lightbulb, Send, CheckCircle2 } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function ProblemStatementsPage() {
  const { problems, submitProblemSolution, currentUser } = useAppStore();
  const [domain, setDomain] = useState('All');
  const [activeId, setActiveId] = useState('');
  const [summary, setSummary] = useState('');
  const [repoUrl, setRepoUrl] = useState('');

  const domains = ['All', 'AI', 'Software', 'Electronics', 'IoT', 'Cybersecurity'];
  const filtered = domain === 'All' ? problems : problems.filter((p) => p.domain === domain);

  const handleSubmit = (e, probId) => {
    e.preventDefault();
    if (!summary.trim()) return;
    submitProblemSolution(probId, { student: currentUser.name, summary, repoUrl });
    setSummary('');
    setRepoUrl('');
    setActiveId('');
  };

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta inline-flex items-center gap-1.5">
          <Lightbulb className="w-4 h-4" /> Campus Innovation Bank
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Technical Problem Statements</h1>
        <p className="text-sm text-ink/70 mt-1">
          Real campus engineering challenges across AI, Software, Electronics, IoT, and Cybersecurity.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        {domains.map((d) => (
          <button
            key={d}
            type="button"
            onClick={() => setDomain(d)}
            className={`px-3 py-1.5 rounded text-xs font-medium border ${
              domain === d ? 'bg-navy text-ivory border-navy' : 'bg-ivory border-navy/15 text-ink/75'
            }`}
          >
            {d}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((ps) => (
          <div key={ps.id} className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold bg-navy text-ivory px-2 py-0.5 rounded">{ps.code}</span>
                <span className="font-bold uppercase text-terracotta">{ps.domain}</span>
                <span className="text-ink/55">• {ps.difficulty}</span>
              </div>
              <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 font-semibold">
                {ps.status}
              </span>
            </div>

            <h2 className="font-editorial text-xl font-bold text-navy">{ps.title}</h2>
            <p className="text-sm text-ink/80 leading-relaxed">{ps.description}</p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs bg-sand/70 p-3.5 rounded border border-navy/10">
              <div>
                <div className="font-bold uppercase text-navy mb-1">Objectives</div>
                <ul className="list-disc ml-4 space-y-1 text-ink/80">
                  {ps.objectives.map((o, i) => <li key={i}>{o}</li>)}
                </ul>
              </div>
              <div>
                <div className="font-bold uppercase text-navy mb-1">Constraints</div>
                <ul className="list-disc ml-4 space-y-1 text-ink/80">
                  {ps.constraints.map((c, i) => <li key={i}>{c}</li>)}
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
              <span className="text-xs text-ink/60">
                {ps.submissions.length} student solution(s) submitted
              </span>
              <button
                type="button"
                onClick={() => setActiveId(activeId === ps.id ? '' : ps.id)}
                className="inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory text-xs font-semibold px-3.5 py-2 rounded"
              >
                <Send className="w-3.5 h-3.5" /> Submit Solution
              </button>
            </div>

            {activeId === ps.id && (
              <form onSubmit={(e) => handleSubmit(e, ps.id)} className="bg-sand p-4 rounded border border-navy/15 space-y-2.5 text-xs">
                <textarea
                  required
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe your proposed architecture, hardware BOM, or algorithm..."
                  className="w-full bg-ivory border border-navy/15 rounded p-2.5"
                />
                <input
                  value={repoUrl}
                  onChange={(e) => setRepoUrl(e.target.value)}
                  placeholder="GitHub / Prototype Link (optional)"
                  className="w-full bg-ivory border border-navy/15 rounded px-2.5 py-1.5"
                />
                <button type="submit" className="bg-navy text-ivory font-semibold px-4 py-2 rounded">
                  Post Solution (+40 pts)
                </button>
              </form>
            )}

            {ps.submissions.length > 0 && (
              <div className="pt-2 border-t border-navy/10 space-y-1.5">
                {ps.submissions.map((s) => (
                  <div key={s.id} className="text-xs bg-sand/50 p-2.5 rounded flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold text-navy">{s.student}</span> ({s.date}): {s.summary}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
