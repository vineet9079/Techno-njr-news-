import React from 'react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
          Editorial Charter
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">About TECHNO NJR NEWS</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <figure className="bg-ivory border border-navy/15 rounded overflow-hidden">
          <img src="/images/campus-gate.png" alt="Techno NJR Knowledge Campus Gate" className="w-full h-52 object-cover" />
          <figcaption className="p-2.5 text-xs text-ink/70">Techno NJR Knowledge Campus Main Entrance, Kaladwas, Udaipur</figcaption>
        </figure>
        <figure className="bg-ivory border border-navy/15 rounded overflow-hidden">
          <img src="/images/campus-building.png" alt="Techno India NJR Institute of Technology Main Building" className="w-full h-52 object-cover" />
          <figcaption className="p-2.5 text-xs text-ink/70">Techno India NJR Institute of Technology Academic Block</figcaption>
        </figure>
      </div>

      <div className="bg-ivory border border-navy/15 rounded p-6 space-y-4 text-sm text-ink/85 leading-relaxed">
        <p>
          <strong>TECHNO NJR NEWS V9</strong> is the complete campus newsroom, digital magazine platform, and student creative publishing suite built for <strong>Techno India NJR Institute of Technology, Udaipur</strong>.
        </p>
        <p>
          Combining a classic newspaper editorial aesthetic with interactive 3D flipbook publishing, a Premiere-inspired media timeline studio, smart document workspaces, and a transparent 9-stage student review workflow, the platform empowers students, faculty, and alumni to chronicle campus innovation.
        </p>
      </div>
    </div>
  );
}
