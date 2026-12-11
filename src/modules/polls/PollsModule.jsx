import React, { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { CheckCircle2, Plus } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';

export default function PollsModule() {
  const { polls, votedPolls, voteInPoll, createPoll, currentUser } = useAppStore();
  const [selectedChoice, setSelectedChoice] = useState({});
  const [showCreate, setShowCreate] = useState(false);
  const [newQ, setNewQ] = useState('');
  const [newOpts, setNewOpts] = useState('Yes, Definitely\nMaybe Later\nNeed More Info');

  const isStaff = ['editor', 'admin'].includes(currentUser.role);
  const activePolls = polls.filter((p) => p.status === 'Active');
  const pastPolls = polls.filter((p) => p.status !== 'Active');

  const handleCreate = (e) => {
    e.preventDefault();
    const opts = newOpts.split('\n').map((s) => s.trim()).filter(Boolean);
    if (!newQ.trim() || opts.length < 2) return;
    createPoll({ question: newQ, options: opts, category: 'Campus Life' });
    setNewQ('');
    setShowCreate(false);
  };

  const renderPollCard = (poll) => {
    const total = poll.options.reduce((s, o) => s + o.votes, 0);
    const hasVoted = Boolean(votedPolls[poll.id]);
    const showResults = hasVoted || poll.status !== 'Active';

    return (
      <div key={poll.id} className="bg-ivory border border-navy/15 rounded p-5 shadow-editorial space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
            {poll.category}
          </span>
          <span className="text-xs text-ink/60">
            {poll.status === 'Active' ? `Closes ${poll.closesAt}` : 'Closed Poll'} • {total} votes
          </span>
        </div>

        <h3 className="font-editorial text-xl font-bold text-navy">{poll.question}</h3>

        {!showResults ? (
          <div className="space-y-2">
            {poll.options.map((opt) => (
              <label
                key={opt.id}
                className={`flex items-center gap-3 p-3 rounded border cursor-pointer transition ${
                  selectedChoice[poll.id] === opt.id
                    ? 'bg-sand border-terracotta'
                    : 'bg-white border-navy/10 hover:bg-sand/60'
                }`}
              >
                <input
                  type="radio"
                  name={poll.id}
                  checked={selectedChoice[poll.id] === opt.id}
                  onChange={() => setSelectedChoice((prev) => ({ ...prev, [poll.id]: opt.id }))}
                  className="accent-terracotta"
                />
                <span className="text-sm font-medium text-navy">{opt.label}</span>
              </label>
            ))}
            <button
              type="button"
              disabled={!selectedChoice[poll.id]}
              onClick={() => voteInPoll(poll.id, selectedChoice[poll.id])}
              className="mt-2 bg-terracotta hover:bg-terracotta/90 disabled:opacity-45 text-ivory text-xs font-semibold px-4 py-2 rounded"
            >
              Submit Vote
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {hasVoted && (
              <div className="inline-flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                <CheckCircle2 className="w-4 h-4" /> Your vote has been recorded.
              </div>
            )}
            <div className="h-44">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={poll.options} layout="vertical" margin={{ left: 10, right: 20 }}>
                  <XAxis type="number" hide />
                  <YAxis type="category" dataKey="label" width={140} tick={{ fontSize: 11, fill: '#0F172A' }} />
                  <Tooltip />
                  <Bar dataKey="votes" fill="#BD4221" radius={[0, 4, 4, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy/15 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Campus Democracy
          </span>
          <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Campus Polls</h1>
          <p className="text-sm text-ink/70 mt-1">
            Vote on workshops, campus initiatives, and weekly magazine features.
          </p>
        </div>
        {isStaff && (
          <button
            type="button"
            onClick={() => setShowCreate((s) => !s)}
            className="inline-flex items-center gap-1.5 bg-navy text-ivory text-xs font-semibold px-3.5 py-2 rounded"
          >
            <Plus className="w-4 h-4 text-gold" /> Create New Poll
          </button>
        )}
      </div>

      {showCreate && (
        <form onSubmit={handleCreate} className="bg-sand border border-navy/15 rounded p-4 space-y-3">
          <input
            required
            placeholder="Poll Question..."
            value={newQ}
            onChange={(e) => setNewQ(e.target.value)}
            className="w-full bg-ivory border border-navy/15 rounded px-3 py-2 text-sm"
          />
          <textarea
            rows={3}
            value={newOpts}
            onChange={(e) => setNewOpts(e.target.value)}
            placeholder="One option per line"
            className="w-full bg-ivory border border-navy/15 rounded p-2.5 text-sm"
          />
          <button type="submit" className="bg-terracotta text-ivory text-xs font-semibold px-4 py-2 rounded">
            Publish Poll
          </button>
        </form>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">{activePolls.map(renderPollCard)}</div>

      {pastPolls.length > 0 && (
        <div className="space-y-3 pt-4 border-t border-navy/15">
          <h2 className="font-editorial text-xl font-bold text-navy">Past Polls Archive</h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">{pastPolls.map(renderPollCard)}</div>
        </div>
      )}
    </div>
  );
}
