import React from 'react';
import { Award, Medal } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function LeaderboardPage() {
  const { leaderboard, currentUser } = useAppStore();
  const sorted = [...leaderboard].sort((a, b) => b.points - a.points);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-gold inline-flex items-center gap-1.5">
          <Award className="w-4 h-4" /> Contributor Rankings
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Student Leaderboard</h1>
        <p className="text-sm text-ink/70 mt-1">
          Earn points by publishing Campus Voice entries, voting in polls, solving technical problem statements, and completing news quizzes.
        </p>
      </div>

      <div className="bg-navy text-ivory rounded p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div>
          <span className="text-gold font-bold uppercase">Your Active Profile:</span> {currentUser.name} ({currentUser.department})
        </div>
        <div className="font-mono text-base font-bold text-gold">{currentUser.points} pts</div>
      </div>

      <div className="space-y-3">
        {sorted.map((row, idx) => (
          <div key={row.id} className="bg-ivory border border-navy/15 rounded p-4 shadow-editorial flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-editorial font-bold text-lg ${
                idx === 0 ? 'bg-gold text-navy' : idx === 1 ? 'bg-navy text-ivory' : 'bg-sand text-navy'
              }`}>
                #{idx + 1}
              </div>
              <div>
                <h2 className="font-editorial text-lg font-bold text-navy">{row.name}</h2>
                <div className="text-xs text-ink/60">{row.department} • {row.articles} published pieces</div>
                <div className="flex flex-wrap gap-1.5 mt-1.5">
                  {row.badges.map((b) => (
                    <span key={b} className="inline-flex items-center gap-1 text-[10px] font-semibold bg-sand border border-navy/10 text-navy px-2 py-0.5 rounded">
                      <Medal className="w-3 h-3 text-terracotta" /> {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="font-mono text-xl font-bold text-terracotta">{row.points} pts</div>
          </div>
        ))}
      </div>
    </div>
  );
}
