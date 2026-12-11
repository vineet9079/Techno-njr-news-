import React from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { useAppStore } from '../../hooks/useAppStore';

const READERSHIP_TREND = [
  { day: 'Mon', views: 1240, magazineReads: 310 },
  { day: 'Tue', views: 1580, magazineReads: 420 },
  { day: 'Wed', views: 1410, magazineReads: 390 },
  { day: 'Thu', views: 1890, magazineReads: 510 },
  { day: 'Fri', views: 2150, magazineReads: 640 },
  { day: 'Sat', views: 1620, magazineReads: 480 },
  { day: 'Sun', views: 1790, magazineReads: 560 },
];

const COLORS = ['#BD4221', '#C27829', '#38BDF8', '#10B981', '#818CF8'];

export default function AnalyticsModule() {
  const { articles, polls, voiceSubmissions } = useAppStore();

  const categoryCounts = Object.entries(
    articles.reduce((acc, a) => {
      acc[a.category] = (acc[a.category] || 0) + (a.views || 100);
      return acc;
    }, {})
  ).map(([name, value]) => ({ name, value }));

  const pollBarData = polls.map((p) => ({
    name: p.category,
    votes: p.options.reduce((s, o) => s + o.votes, 0),
  }));

  return (
    <div className="space-y-5 text-xs">
      <div>
        <h2 className="font-editorial text-xl font-bold text-ivory">Newsroom Analytics & Engagement</h2>
        <p className="text-ivory/65">
          Interactive Recharts telemetry combining live prototype state with sample weekly readership curves.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-navy border border-white/10 rounded p-4">
          <h3 className="font-bold text-gold uppercase mb-3">Weekly Portal Views vs Flipbook Reads</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={READERSHIP_TREND}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="day" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155', color: '#FAF8F4' }} />
                <Area type="monotone" dataKey="views" stroke="#BD4221" fill="#BD4221" fillOpacity={0.28} />
                <Area type="monotone" dataKey="magazineReads" stroke="#C27829" fill="#C27829" fillOpacity={0.25} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-navy border border-white/10 rounded p-4">
          <h3 className="font-bold text-gold uppercase mb-3">Readership Share by Section</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={categoryCounts} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={85} label>
                  {categoryCounts.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155', color: '#FAF8F4' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-navy border border-white/10 rounded p-4 lg:col-span-2">
          <h3 className="font-bold text-gold uppercase mb-3">
            Campus Poll Participation ({voiceSubmissions.length} Campus Voice Entries in Pipeline)
          </h3>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pollBarData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', border: '1px solid #334155', color: '#FAF8F4' }} />
                <Bar dataKey="votes" fill="#C27829" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}
