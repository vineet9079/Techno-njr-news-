import React from 'react';
import { GraduationCap, Briefcase, HeartHandshake } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';

export default function AlumniCornerPage() {
  const { alumni } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-gold inline-flex items-center gap-1.5">
          <GraduationCap className="w-4 h-4" /> Global Network
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Alumni Corner</h1>
        <p className="text-sm text-ink/70 mt-1">
          Career journeys, interviews, mentorship milestones, and contributions from Techno India NJR graduates.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {alumni.map((alum) => (
          <article key={alum.id} className="bg-ivory border border-navy/15 rounded overflow-hidden shadow-editorial flex flex-col">
            <img src={alum.image} alt={alum.name} className="w-full h-44 object-cover bg-navy" />
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-terracotta">
                  {alum.batch}
                </div>
                <h2 className="font-editorial text-xl font-bold text-navy mt-1">{alum.name}</h2>
                <div className="text-xs text-ink/70 inline-flex items-center gap-1.5 mt-1">
                  <Briefcase className="w-3.5 h-3.5 text-gold shrink-0" /> {alum.role}
                </div>
                <h3 className="font-semibold text-sm text-navy mt-3">{alum.headline}</h3>
                <p className="text-xs text-ink/75 mt-1.5 leading-relaxed">{alum.story}</p>
              </div>
              <div className="p-3 rounded bg-sand border border-navy/10 text-xs text-navy flex items-start gap-2">
                <HeartHandshake className="w-4 h-4 text-terracotta shrink-0 mt-0.5" />
                <span><strong>Campus Contribution:</strong> {alum.contribution}</span>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
