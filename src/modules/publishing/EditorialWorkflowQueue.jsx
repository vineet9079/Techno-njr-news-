import React, { useState } from 'react';
import { ShieldAlert, CheckCircle2, MessageSquare, Star } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { WORKFLOW_STATES } from '../../data/seedData';

const SCREENING_STAGES = [
  'Submission',
  'Text extraction',
  'Originality checks',
  'Writing indicators',
  'Suitability review',
  'Human editorial decision',
];

export default function EditorialWorkflowQueue() {
  const { voiceSubmissions, updateSubmissionWorkflow } = useAppStore();
  const [selectedId, setSelectedId] = useState(voiceSubmissions[0]?.id || '');
  const selected = voiceSubmissions.find((s) => s.id === selectedId) || voiceSubmissions[0];

  const [reviewerNotes, setReviewerNotes] = useState(selected?.reviewerNotes || '');
  const [revisionMessage, setRevisionMessage] = useState(selected?.revisionMessage || '');

  const selectItem = (item) => {
    setSelectedId(item.id);
    setReviewerNotes(item.reviewerNotes || '');
    setRevisionMessage(item.revisionMessage || '');
  };

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-editorial text-xl font-bold text-ivory">
            Editorial Review Queue & AI-Assisted Screening
          </h2>
          <p className="text-ivory/65">
            9-Stage Workflow: Draft → Submitted → Screening → Under Review → Revision Requested → Approved → Scheduled → Published → Archived
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Queue List */}
        <div className="lg:col-span-5 bg-navy border border-white/10 rounded p-3 space-y-2 max-h-[600px] overflow-y-auto studio-scroll">
          {voiceSubmissions.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => selectItem(item)}
              className={`w-full text-left p-3 rounded border transition ${
                selected?.id === item.id
                  ? 'bg-terracotta/20 border-terracotta'
                  : 'bg-[#0B1120] border-white/10 hover:border-white/25'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[10px] font-bold uppercase text-gold">{item.category}</span>
                <span className="px-2 py-0.5 rounded bg-white/10 text-[10px] font-semibold">
                  {item.status}
                </span>
              </div>
              <div className="font-semibold text-ivory mt-1 line-clamp-1">{item.title}</div>
              <div className="text-[10px] text-ivory/55 mt-1">
                {item.author} • {item.department} • {item.date}
              </div>
            </button>
          ))}
        </div>

        {/* Review & Screening Inspector */}
        {selected && (
          <div className="lg:col-span-7 bg-navy border border-white/10 rounded p-4 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-white/10 pb-3">
              <div>
                <h3 className="font-editorial text-lg font-bold text-ivory">{selected.title}</h3>
                <p className="text-ivory/65 mt-0.5">
                  Submitted by {selected.author} ({selected.department}) on {selected.date}
                </p>
              </div>
              <button
                type="button"
                onClick={() => updateSubmissionWorkflow(selected.id, { featured: !selected.featured })}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded border ${
                  selected.featured
                    ? 'bg-gold text-navy border-gold font-bold'
                    : 'border-white/15 text-ivory/75'
                }`}
              >
                <Star className="w-3.5 h-3.5" />
                {selected.featured ? 'Featured' : 'Feature Entry'}
              </button>
            </div>

            <div className="bg-[#0B1120] border border-white/10 rounded p-3 whitespace-pre-line text-ivory/90 leading-relaxed">
              {selected.content}
            </div>

            {/* Staged AI-Assisted Screening Panel */}
            <div className="bg-[#0B1120] border border-gold/30 rounded p-3 space-y-2.5">
              <div className="flex items-center gap-2 text-gold font-bold uppercase tracking-wider text-[11px]">
                <ShieldAlert className="w-4 h-4" />
                <span>Staged Screening Pipeline (Advisory Only — Human Decision Mandatory)</span>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {SCREENING_STAGES.map((stage, idx) => (
                  <span
                    key={stage}
                    className={`px-2 py-0.5 rounded text-[10px] border ${
                      selected.screening?.stage === stage
                        ? 'bg-terracotta border-terracotta text-ivory font-semibold'
                        : 'bg-white/5 border-white/10 text-ivory/65'
                    }`}
                  >
                    {idx + 1}. {stage}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] text-ivory/80 pt-1">
                <div>
                  <span className="text-ivory/50">Originality Service: </span>
                  <span className="text-amber-300">Not Connected (Simulated Local Check)</span>
                </div>
                <div>
                  <span className="text-ivory/50">Extracted Length: </span>
                  <span>{selected.screening?.extractedWords || 0} words</span>
                </div>
                <div className="sm:col-span-2">
                  <span className="text-ivory/50">Writing Indicators: </span>
                  <span>{selected.screening?.writingIndicator}</span>
                </div>
              </div>

              <p className="text-[10px] text-ivory/60 border-t border-white/10 pt-2">
                Policy Notice: AI-detection heuristics are never proof of plagiarism and never auto-reject student work. Every submission receives human editorial review.
              </p>
            </div>

            {/* Workflow Controls */}
            <div className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-ivory/65 block mb-1">Workflow State</label>
                  <select
                    value={selected.status}
                    onChange={(e) => updateSubmissionWorkflow(selected.id, { status: e.target.value })}
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-2 font-semibold text-ivory"
                  >
                    {WORKFLOW_STATES.map((st) => (
                      <option key={st} value={st}>{st}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-ivory/65 block mb-1">Revision Message (Sent to Student)</label>
                  <input
                    type="text"
                    value={revisionMessage}
                    onChange={(e) => setRevisionMessage(e.target.value)}
                    placeholder="Optional feedback if requesting revision..."
                    className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="text-ivory/65 block mb-1">Internal Reviewer Notes</label>
                <textarea
                  rows={2}
                  value={reviewerNotes}
                  onChange={(e) => setReviewerNotes(e.target.value)}
                  className="w-full bg-[#0B1120] border border-white/15 rounded p-2"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    updateSubmissionWorkflow(selected.id, {
                      status: 'Published',
                      reviewerNotes,
                      revisionMessage,
                      screening: { ...selected.screening, stage: 'Human editorial decision' },
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-ivory font-semibold px-3.5 py-2 rounded"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" /> Approve & Publish
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateSubmissionWorkflow(selected.id, {
                      status: 'Revision Requested',
                      reviewerNotes,
                      revisionMessage: revisionMessage || 'Please expand with specific campus examples.',
                    })
                  }
                  className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-500 text-ivory font-semibold px-3.5 py-2 rounded"
                >
                  <MessageSquare className="w-3.5 h-3.5" /> Request Revision
                </button>
                <button
                  type="button"
                  onClick={() =>
                    updateSubmissionWorkflow(selected.id, { reviewerNotes, revisionMessage })
                  }
                  className="px-3 py-2 rounded bg-white/10 hover:bg-white/20"
                >
                  Save Notes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
