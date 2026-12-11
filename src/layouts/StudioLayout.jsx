import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  LayoutDashboard,
  FileText,
  GitPullRequest,
  BookOpen,
  Film,
  FileCode2,
  MonitorPlay,
  Settings2,
  BarChart2,
  Shield,
} from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import { USER_ROLES } from '../data/seedData';

export const STUDIO_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'articles', label: 'Articles & News', icon: FileText },
  { id: 'workflow', label: 'Editorial Queue', icon: GitPullRequest },
  { id: 'flipbook', label: '3D Flipbook Studio PRO', icon: BookOpen, badge: 'PRO' },
  { id: 'media', label: 'Media Editing Studio', icon: Film, badge: 'NLE' },
  { id: 'documents', label: 'Smart Document Studio', icon: FileCode2 },
  { id: 'display', label: 'Display & Automation', icon: MonitorPlay },
  { id: 'managers', label: 'Portal Managers', icon: Settings2 },
  { id: 'analytics', label: 'Analytics', icon: BarChart2 },
];

export default function StudioLayout({ activeTab, onSelectTab, children }) {
  const { currentUser, setCurrentUser } = useAppStore();

  return (
    <div className="min-h-screen bg-[#0B1120] text-ivory flex flex-col">
      {/* Studio Top Bar */}
      <header className="bg-navy border-b border-white/10 px-4 py-2.5 flex flex-wrap items-center justify-between gap-3 sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs text-ivory/75 hover:text-ivory bg-white/5 hover:bg-white/10 px-2.5 py-1.5 rounded border border-white/10 transition"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Public Portal</span>
          </Link>
          <div className="h-5 w-px bg-white/15" />
          <div className="flex items-center gap-2">
            <img
              src="/images/techno-njr-logo.png"
              alt="Logo"
              className="h-7 bg-white rounded p-0.5"
            />
            <div>
              <div className="font-editorial text-sm font-bold tracking-wide text-ivory">
                PUBLISHING STUDIO <span className="text-gold">V9</span>
              </div>
              <div className="text-[10px] text-ivory/55">
                Editorial Control Room • Local Prototype Persistence Active
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2.5 text-xs">
          <div className="flex items-center gap-1.5 bg-white/5 border border-white/10 rounded px-2.5 py-1">
            <Shield className="w-3.5 h-3.5 text-gold" />
            <span className="text-ivory/60 hidden sm:inline">Simulated Role:</span>
            <select
              value={currentUser.role}
              onChange={(e) => setCurrentUser((u) => ({ ...u, role: e.target.value }))}
              className="bg-transparent text-ivory font-medium focus:outline-none cursor-pointer"
            >
              {USER_ROLES.map((r) => (
                <option key={r.id} value={r.id} className="bg-navy text-ivory">
                  {r.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </header>

      {/* Studio Module Tabs */}
      <div className="bg-navy/95 border-b border-white/10 px-3 py-1.5 overflow-x-auto">
        <div className="flex items-center gap-1 min-w-max">
          {STUDIO_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onSelectTab(tab.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded text-xs font-medium transition ${
                  active
                    ? 'bg-terracotta text-ivory shadow'
                    : 'text-ivory/70 hover:text-ivory hover:bg-white/10'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span
                    className={`text-[9px] font-bold px-1.5 py-0.5 rounded ${
                      active ? 'bg-navy text-gold' : 'bg-gold/20 text-gold'
                    }`}
                  >
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Studio Workspace */}
      <div className="flex-1 p-4 lg:p-5 overflow-x-hidden">{children}</div>
    </div>
  );
}
