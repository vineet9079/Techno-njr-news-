import React, { useState } from 'react';
import { ShieldAlert, UserCheck } from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import { USER_ROLES } from '../data/seedData';

export default function LoginRolePage() {
  const { currentUser, setCurrentUser, addNotification } = useAppStore();
  const [name, setName] = useState(currentUser.name);
  const [email, setEmail] = useState(currentUser.email);
  const [department, setDepartment] = useState(currentUser.department);
  const [role, setRole] = useState(currentUser.role);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    setCurrentUser((prev) => ({ ...prev, name, email, department, role, loggedIn: true }));
    addNotification(`Local prototype session updated (${role}).`);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="border-b border-navy/15 pb-4">
        <span className="text-xs font-bold uppercase tracking-widest text-terracotta">
          Local Prototype Access
        </span>
        <h1 className="font-editorial text-3xl font-bold text-navy mt-1">Login & Simulated Role Switcher</h1>
      </div>

      <div className="bg-amber-50 border border-amber-300 text-amber-950 rounded p-4 text-xs flex items-start gap-2.5">
        <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
        <div>
          <strong>Prototype Security Disclosure:</strong> Authentication and role switching on this page are stored locally in browser LocalStorage for frontend demonstration only. Production deployment requires real backend JWT/OAuth authorization.
        </div>
      </div>

      <form onSubmit={handleSaveProfile} className="bg-ivory border border-navy/15 rounded p-6 shadow-editorial space-y-4 text-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-navy block mb-1">Full Name</label>
            <input required value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-sand border border-navy/15 rounded px-3 py-2" />
          </div>
          <div>
            <label className="text-xs font-semibold text-navy block mb-1">Campus Email</label>
            <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-sand border border-navy/15 rounded px-3 py-2" />
          </div>
          <div>
            <label className="text-xs font-semibold text-navy block mb-1">Department / Batch</label>
            <input value={department} onChange={(e) => setDepartment(e.target.value)} className="w-full bg-sand border border-navy/15 rounded px-3 py-2" />
          </div>
          <div>
            <label className="text-xs font-semibold text-navy block mb-1">Simulated Role</label>
            <select value={role} onChange={(e) => setRole(e.target.value)} className="w-full bg-sand border border-navy/15 rounded px-3 py-2">
              {USER_ROLES.map((r) => (
                <option key={r.id} value={r.id}>{r.label}</option>
              ))}
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex items-center gap-2 bg-navy hover:bg-terracotta text-ivory text-xs font-semibold px-5 py-2.5 rounded transition"
        >
          <UserCheck className="w-4 h-4" /> Sign In / Update Local Session
        </button>
      </form>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {USER_ROLES.map((r) => (
          <button
            key={r.id}
            type="button"
            onClick={() => {
              setRole(r.id);
              setCurrentUser((prev) => ({ ...prev, role: r.id }));
            }}
            className={`text-left p-3.5 rounded border text-xs transition ${
              currentUser.role === r.id
                ? 'bg-navy text-ivory border-navy'
                : 'bg-ivory border-navy/15 hover:bg-sand'
            }`}
          >
            <div className="font-bold">{r.label}</div>
            <div className={`mt-1 ${currentUser.role === r.id ? 'text-ivory/75' : 'text-ink/65'}`}>
              {r.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
