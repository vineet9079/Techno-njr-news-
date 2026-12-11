import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Newspaper,
  Cpu,
  Trophy,
  MessageSquareText,
  BarChart3,
  GraduationCap,
  Award,
  Lightbulb,
  CalendarDays,
  BookOpen,
  FileSpreadsheet,
  Headphones,
  Gamepad2,
  HelpCircle,
  Info,
  Bookmark,
  History,
  Send,
  Sliders,
  LogIn,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';

const NAV_GROUPS = [
  {
    label: 'DISCOVER',
    items: [
      { to: '/', label: 'Home', icon: Home, end: true },
      { to: '/campus-news', label: 'Campus News', icon: Newspaper },
      { to: '/tech-radar', label: 'Tech Radar', icon: Cpu },
      { to: '/achievements', label: 'Achievements', icon: Trophy },
    ],
  },
  {
    label: 'COMMUNITY',
    items: [
      { to: '/campus-voice', label: 'Campus Voice', icon: MessageSquareText },
      { to: '/polls', label: 'Polls', icon: BarChart3 },
      { to: '/alumni', label: 'Alumni Corner', icon: GraduationCap },
      { to: '/leaderboard', label: 'Leaderboard', icon: Award },
    ],
  },
  {
    label: 'INNOVATION',
    items: [
      { to: '/problem-statements', label: 'Problem Statements', icon: Lightbulb },
      { to: '/calendar', label: 'Campus Calendar', icon: CalendarDays },
    ],
  },
  {
    label: 'PUBLICATIONS',
    items: [
      { to: '/magazine', label: 'Digital Magazine', icon: BookOpen },
      { to: '/weekly-digest', label: 'Weekly Digest', icon: FileSpreadsheet },
      { to: '/audio-news', label: 'Audio News', icon: Headphones },
    ],
  },
  {
    label: 'EXPLORE',
    items: [
      { to: '/games', label: 'Games Zone', icon: Gamepad2 },
      { to: '/faqs', label: 'FAQs & Help', icon: HelpCircle },
      { to: '/about', label: 'About', icon: Info },
    ],
  },
  {
    label: 'MY SPACE',
    items: [
      { to: '/my-space?tab=bookmarks', label: 'Bookmarks', icon: Bookmark },
      { to: '/my-space?tab=history', label: 'Reading History', icon: History },
      { to: '/my-space?tab=submissions', label: 'My Submissions', icon: Send },
    ],
  },
  {
    label: 'EDITORIAL',
    items: [
      { to: '/studio', label: 'Publishing Studio', icon: Sliders },
      { to: '/login', label: 'Login & Roles', icon: LogIn },
    ],
  },
];

export default function SidebarNav({
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const renderNavContent = (isMobile = false) => (
    <div className="flex flex-col h-full bg-navy text-ivory">
      <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/10">
        {(!collapsed || isMobile) && (
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-terracotta shrink-0" />
            <span className="font-editorial text-sm font-bold tracking-wider truncate">
              EDITION V9
            </span>
          </div>
        )}
        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            className="p-1.5 rounded hover:bg-white/10 text-ivory"
            aria-label="Close Sidebar"
          >
            <X className="w-4 h-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            className="p-1.5 rounded hover:bg-white/10 text-ivory/80 ml-auto"
            aria-label={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 overflow-y-auto studio-scroll px-2.5 py-3 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {(!collapsed || isMobile) && (
              <div className="px-2.5 mb-1.5 text-[10px] font-bold tracking-[0.16em] text-gold/90 uppercase">
                {group.label}
              </div>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.end}
                    onClick={isMobile ? onCloseMobile : undefined}
                    title={collapsed && !isMobile ? item.label : undefined}
                    className={({ isActive }) =>
                      `flex items-center gap-2.5 px-2.5 py-2 rounded text-xs font-medium transition ${
                        isActive
                          ? 'bg-terracotta text-ivory shadow-sm'
                          : 'text-ivory/75 hover:text-ivory hover:bg-white/10'
                      }`
                    }
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {(!collapsed || isMobile) && (
        <div className="p-3 border-t border-white/10 text-[11px] text-ivory/55 leading-relaxed">
          <div className="font-semibold text-ivory/80">Techno India NJR</div>
          <div>Kaladwas, Udaipur • RTU</div>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 sticky top-0 h-screen transition-all duration-200 border-r border-navy/15 ${
          collapsed ? 'w-16' : 'w-60'
        }`}
      >
        {renderNavContent(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
            onClick={onCloseMobile}
          />
          <div className="relative w-64 max-w-[82vw] h-full z-10 shadow-2xl">
            {renderNavContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
