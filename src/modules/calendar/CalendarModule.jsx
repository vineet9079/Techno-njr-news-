import React, { useState } from 'react';
import { Calendar as CalIcon, List, Bell, BellRing, MapPin, Clock, Plus } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';

export default function CalendarModule() {
  const { events, addCalendarEvent, eventReminders, toggleEventReminder } = useAppStore();
  const [view, setView] = useState('month'); // month | list
  const [catFilter, setCatFilter] = useState('All');
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    title: '',
    date: '2026-12-26',
    time: '10:30 AM',
    venue: 'Seminar Hall A',
    category: 'Academic',
    description: '',
  });

  const filtered = catFilter === 'All' ? events : events.filter((e) => e.category === catFilter);

  // December 2026 calendar grid (Dec 1, 2026 is Tuesday -> index 2)
  const daysInDec = Array.from({ length: 31 }, (_, i) => i + 1);
  const leadingBlanks = [0, 1];

  const handleAdd = (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    addCalendarEvent(form);
    setForm({ ...form, title: '', description: '' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-navy/15 pb-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
            Academic & Cultural Schedule
          </span>
          <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Campus Calendar</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex bg-sand border border-navy/15 rounded p-0.5 text-xs">
            <button
              type="button"
              onClick={() => setView('month')}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded ${
                view === 'month' ? 'bg-navy text-ivory' : 'text-ink/75'
              }`}
            >
              <CalIcon className="w-3.5 h-3.5" /> Monthly
            </button>
            <button
              type="button"
              onClick={() => setView('list')}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded ${
                view === 'list' ? 'bg-navy text-ivory' : 'text-ink/75'
              }`}
            >
              <List className="w-3.5 h-3.5" /> List
            </button>
          </div>
          <button
            type="button"
            onClick={() => setShowAdd((s) => !s)}
            className="inline-flex items-center gap-1 bg-terracotta text-ivory text-xs font-semibold px-3 py-2 rounded"
          >
            <Plus className="w-3.5 h-3.5" /> Add Event
          </button>
        </div>
      </div>

      {showAdd && (
        <form onSubmit={handleAdd} className="bg-sand border border-navy/15 rounded p-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <input required placeholder="Event Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="bg-ivory border border-navy/15 rounded px-3 py-2" />
          <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="bg-ivory border border-navy/15 rounded px-3 py-2" />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className="bg-ivory border border-navy/15 rounded px-3 py-2">
            <option value="Academic">Academic</option>
            <option value="Technical">Technical</option>
            <option value="Cultural">Cultural</option>
            <option value="Deadline">Deadline</option>
          </select>
          <input placeholder="Venue" value={form.venue} onChange={(e) => setForm({ ...form, venue: e.target.value })} className="bg-ivory border border-navy/15 rounded px-3 py-2" />
          <input placeholder="Short description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="bg-ivory border border-navy/15 rounded px-3 py-2" />
          <button type="submit" className="bg-navy text-ivory font-semibold rounded py-2">Save Event</button>
        </form>
      )}

      <div className="flex flex-wrap gap-2">
        {['All', 'Academic', 'Technical', 'Cultural', 'Deadline'].map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCatFilter(c)}
            className={`px-3 py-1 rounded text-xs font-medium border ${
              catFilter === c ? 'bg-navy text-ivory border-navy' : 'bg-ivory border-navy/15 text-ink/75'
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {view === 'month' ? (
        <div className="bg-ivory border border-navy/15 rounded overflow-hidden shadow-editorial">
          <div className="bg-navy text-ivory px-4 py-2.5 font-editorial font-bold">
            December 2026 — Techno India NJR
          </div>
          <div className="grid grid-cols-7 bg-sand border-b border-navy/10 text-center text-[11px] font-bold text-navy py-2">
            {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
              <div key={d}>{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 divide-x divide-y divide-navy/10">
            {leadingBlanks.map((b) => (
              <div key={`b-${b}`} className="min-h-[90px] bg-sand/30" />
            ))}
            {daysInDec.map((day) => {
              const iso = `2026-12-${String(day).padStart(2, '0')}`;
              const dayEvents = filtered.filter((e) => e.date === iso);
              return (
                <div key={day} className="min-h-[92px] p-1.5 bg-ivory">
                  <div className="text-xs font-semibold text-navy/70">{day}</div>
                  <div className="space-y-1 mt-1">
                    {dayEvents.map((ev) => (
                      <div
                        key={ev.id}
                        className="text-[10px] p-1 rounded bg-terracotta/15 border-l-2 border-terracotta text-navy font-medium leading-tight"
                        title={ev.description}
                      >
                        {ev.title}
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((ev) => {
            const hasRem = eventReminders.includes(ev.id);
            return (
              <div key={ev.id} className="bg-ivory border border-navy/15 rounded p-4 flex flex-wrap items-center justify-between gap-4 shadow-editorial">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="px-2 py-0.5 rounded bg-terracotta text-ivory font-bold text-[10px] uppercase">
                      {ev.category}
                    </span>
                    <span className="font-mono font-semibold text-navy">{ev.date}</span>
                    <span className="inline-flex items-center gap-1 text-ink/60">
                      <Clock className="w-3 h-3" /> {ev.time}
                    </span>
                  </div>
                  <h3 className="font-editorial text-lg font-bold text-navy">{ev.title}</h3>
                  <p className="text-xs text-ink/75">{ev.description}</p>
                  <div className="text-xs text-ink/60 inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-gold" /> {ev.venue}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => toggleEventReminder(ev.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 rounded text-xs font-semibold border transition ${
                    hasRem
                      ? 'bg-gold/15 border-gold text-navy'
                      : 'bg-sand border-navy/15 text-navy hover:bg-navy hover:text-ivory'
                  }`}
                >
                  {hasRem ? <BellRing className="w-3.5 h-3.5 text-terracotta" /> : <Bell className="w-3.5 h-3.5" />}
                  <span>{hasRem ? 'Reminder Set' : 'Set Reminder'}</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
