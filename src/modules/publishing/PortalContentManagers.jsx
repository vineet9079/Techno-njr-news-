import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { generateId } from '../../utils/helpers';

export default function PortalContentManagers() {
  const {
    polls,
    createPoll,
    events,
    addCalendarEvent,
    alumni,
    setAlumni,
    problems,
    setProblems,
    faqs,
    setFaqs,
    leaderboard,
    setLeaderboard,
    language,
    setLanguage,
  } = useAppStore();

  const [tab, setTab] = useState('polls');
  const [pollQ, setPollQ] = useState('');
  const [pollOpts, setPollOpts] = useState('Option A, Option B, Option C');
  const [evtForm, setEvtForm] = useState({ title: '', date: '2026-12-28', time: '10:00 AM', venue: 'Main Auditorium', category: 'Technical', description: '' });
  const [faqQ, setFaqQ] = useState('');
  const [faqA, setFaqA] = useState('');
  const [alumName, setAlumName] = useState('');
  const [alumRole, setAlumRole] = useState('');
  const [probTitle, setProbTitle] = useState('');
  const [probDomain, setProbDomain] = useState('AI');

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap gap-1.5 border-b border-white/10 pb-3">
        {[
          ['polls', 'Polls'],
          ['calendar', 'Calendar'],
          ['alumni', 'Alumni'],
          ['problems', 'Tech Problems'],
          ['faqs', 'FAQs'],
          ['leaderboard', 'Leaderboard'],
          ['lang', 'Audio & Language'],
        ].map(([id, label]) => (
          <button
            key={id}
            type="button"
            onClick={() => setTab(id)}
            className={`px-3 py-1.5 rounded font-medium ${
              tab === id ? 'bg-terracotta text-ivory' : 'bg-navy border border-white/10 text-ivory/75'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {tab === 'polls' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <h3 className="font-bold text-gold uppercase">Create Campus Poll</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input
              value={pollQ}
              onChange={(e) => setPollQ(e.target.value)}
              placeholder="Poll Question..."
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            />
            <input
              value={pollOpts}
              onChange={(e) => setPollOpts(e.target.value)}
              placeholder="Comma-separated options"
              className="bg-[#0B1120] border border-white/15 rounded px-3 py-2"
            />
          </div>
          <button
            type="button"
            onClick={() => {
              if (!pollQ.trim()) return;
              createPoll({
                question: pollQ,
                options: pollOpts.split(',').map((s) => s.trim()).filter(Boolean),
              });
              setPollQ('');
            }}
            className="inline-flex items-center gap-1 bg-terracotta px-3 py-1.5 rounded font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Publish Poll
          </button>
          <div className="pt-2 space-y-1.5">
            {polls.map((p) => (
              <div key={p.id} className="p-2.5 rounded bg-[#0B1120] border border-white/10 flex justify-between">
                <span>{p.question}</span>
                <span className="text-gold">{p.status}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'calendar' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <h3 className="font-bold text-gold uppercase">Add Campus Calendar Event</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
            <input
              placeholder="Event Title"
              value={evtForm.title}
              onChange={(e) => setEvtForm({ ...evtForm, title: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5"
            />
            <input
              type="date"
              value={evtForm.date}
              onChange={(e) => setEvtForm({ ...evtForm, date: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5"
            />
            <select
              value={evtForm.category}
              onChange={(e) => setEvtForm({ ...evtForm, category: e.target.value })}
              className="bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5"
            >
              <option value="Academic">Academic</option>
              <option value="Technical">Technical</option>
              <option value="Cultural">Cultural</option>
              <option value="Deadline">Deadline</option>
            </select>
          </div>
          <button
            type="button"
            onClick={() => {
              if (!evtForm.title.trim()) return;
              addCalendarEvent(evtForm);
              setEvtForm({ ...evtForm, title: '', description: '' });
            }}
            className="inline-flex items-center gap-1 bg-terracotta px-3 py-1.5 rounded font-semibold"
          >
            <Plus className="w-3.5 h-3.5" /> Add Event
          </button>
          <div className="space-y-1.5">
            {events.map((ev) => (
              <div key={ev.id} className="p-2 rounded bg-[#0B1120] border border-white/10 flex justify-between">
                <span>{ev.date} — {ev.title}</span>
                <span className="text-gold">{ev.category}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'alumni' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <h3 className="font-bold text-gold uppercase">Alumni Corner Manager</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <input value={alumName} onChange={(e) => setAlumName(e.target.value)} placeholder="Alumnus Name" className="bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5" />
            <input value={alumRole} onChange={(e) => setAlumRole(e.target.value)} placeholder="Role & Company" className="bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5" />
          </div>
          <button
            type="button"
            onClick={() => {
              if (!alumName.trim()) return;
              setAlumni((prev) => [
                {
                  id: generateId('alum'),
                  name: alumName,
                  batch: 'B.Tech • Alumni',
                  role: alumRole || 'Industry Engineer',
                  headline: `${alumName} Shares Career Insights with Techno NJR Students`,
                  story: 'Added via Publishing Studio Alumni Manager.',
                  contribution: 'Student mentorship & career guidance.',
                  image: '/images/placeholders/alumni-portrait.svg',
                },
                ...prev,
              ]);
              setAlumName('');
              setAlumRole('');
            }}
            className="bg-terracotta px-3 py-1.5 rounded font-semibold"
          >
            Add Alumni Profile
          </button>
          <div className="space-y-1.5">
            {alumni.map((a) => (
              <div key={a.id} className="p-2 rounded bg-[#0B1120] border border-white/10 flex justify-between">
                <span>{a.name} ({a.role})</span>
                <button type="button" onClick={() => setAlumni((p) => p.filter((x) => x.id !== a.id))} className="text-red-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'problems' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <h3 className="font-bold text-gold uppercase">Technical Problem Statements</h3>
          <div className="flex gap-2">
            <input value={probTitle} onChange={(e) => setProbTitle(e.target.value)} placeholder="Problem Statement Title" className="flex-1 bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5" />
            <select value={probDomain} onChange={(e) => setProbDomain(e.target.value)} className="bg-[#0B1120] border border-white/15 rounded px-2 py-1.5">
              <option value="AI">AI</option>
              <option value="Software">Software</option>
              <option value="Electronics">Electronics</option>
              <option value="IoT">IoT</option>
              <option value="Cybersecurity">Cybersecurity</option>
            </select>
            <button
              type="button"
              onClick={() => {
                if (!probTitle.trim()) return;
                setProblems((prev) => [
                  {
                    id: generateId('ps'),
                    code: `TNJR-${probDomain.slice(0, 2).toUpperCase()}-0${prev.length + 1}`,
                    domain: probDomain,
                    title: probTitle,
                    status: 'Open',
                    difficulty: 'Intermediate',
                    description: 'Published from Publishing Studio Innovation Manager.',
                    objectives: ['Deliver working campus prototype'],
                    constraints: ['Open-source documentation required'],
                    submissions: [],
                  },
                  ...prev,
                ]);
                setProbTitle('');
              }}
              className="bg-terracotta px-3 py-1.5 rounded font-semibold"
            >
              Add
            </button>
          </div>
          {problems.map((p) => (
            <div key={p.id} className="p-2 rounded bg-[#0B1120] border border-white/10 flex justify-between">
              <span>[{p.code}] {p.title}</span>
              <span className="text-gold">{p.submissions.length} solutions</span>
            </div>
          ))}
        </div>
      )}

      {tab === 'faqs' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <h3 className="font-bold text-gold uppercase">FAQ & Help Manager</h3>
          <input value={faqQ} onChange={(e) => setFaqQ(e.target.value)} placeholder="Question" className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5" />
          <textarea rows={2} value={faqA} onChange={(e) => setFaqA(e.target.value)} placeholder="Answer" className="w-full bg-[#0B1120] border border-white/15 rounded p-2" />
          <button
            type="button"
            onClick={() => {
              if (!faqQ.trim()) return;
              setFaqs((prev) => [{ id: generateId('faq'), category: 'Portal Use', question: faqQ, answer: faqA }, ...prev]);
              setFaqQ('');
              setFaqA('');
            }}
            className="bg-terracotta px-3 py-1.5 rounded font-semibold"
          >
            Add FAQ Entry
          </button>
          {faqs.map((f) => (
            <div key={f.id} className="p-2 rounded bg-[#0B1120] border border-white/10 flex justify-between">
              <span>{f.question}</span>
              <button type="button" onClick={() => setFaqs((p) => p.filter((x) => x.id !== f.id))} className="text-red-400">
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}

      {tab === 'leaderboard' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-2">
          <h3 className="font-bold text-gold uppercase mb-2">Student Leaderboard Points</h3>
          {leaderboard.map((row) => (
            <div key={row.id} className="p-2.5 rounded bg-[#0B1120] border border-white/10 flex items-center justify-between">
              <div>
                <div className="font-semibold">{row.name}</div>
                <div className="text-[10px] text-ivory/55">{row.department}</div>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-gold font-bold">{row.points} pts</span>
                <button
                  type="button"
                  onClick={() =>
                    setLeaderboard((prev) =>
                      prev.map((x) => (x.id === row.id ? { ...x, points: x.points + 25 } : x))
                    )
                  }
                  className="bg-white/10 hover:bg-terracotta px-2 py-1 rounded text-[11px]"
                >
                  +25 Award
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'lang' && (
        <div className="bg-navy border border-white/10 rounded p-4 space-y-3">
          <h3 className="font-bold text-gold uppercase">Audio News & Language Controls</h3>
          <p className="text-ivory/75">
            Audio News uses the browser’s native Web Speech API (SpeechSynthesis) for English (en-IN) and Hindi (hi-IN) playback where supported by the operating system.
          </p>
          <div className="flex items-center gap-3">
            <span>Default Portal Language:</span>
            <button
              type="button"
              onClick={() => setLanguage('en')}
              className={`px-3 py-1 rounded ${language === 'en' ? 'bg-terracotta' : 'bg-white/10'}`}
            >
              English
            </button>
            <button
              type="button"
              onClick={() => setLanguage('hi')}
              className={`px-3 py-1 rounded ${language === 'hi' ? 'bg-terracotta' : 'bg-white/10'}`}
            >
              हिंदी (Hindi)
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
