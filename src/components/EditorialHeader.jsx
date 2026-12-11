import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  Menu,
  Bell,
  Globe,
  PenSquare,
  Sliders,
  UserCheck,
  Shield,
} from 'lucide-react';
import { useAppStore } from '../hooks/useAppStore';
import { USER_ROLES } from '../data/seedData';

export default function EditorialHeader({ onToggleMobileMenu }) {
  const {
    language,
    setLanguage,
    currentUser,
    setCurrentUser,
    notifications,
    setNotifications,
    globalSearch,
    setGlobalSearch,
  } = useAppStore();
  const [showNotifs, setShowNotifs] = useState(false);
  const navigate = useNavigate();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (globalSearch.trim()) {
      navigate('/campus-news');
    }
  };

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <header className="sticky top-0 z-30 bg-ivory/95 backdrop-blur border-b border-navy/10">
      {/* Top Dateline Strip */}
      <div className="bg-sand border-b border-navy/10 px-4 lg:px-6 py-1.5 text-xs text-ink/75 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <span className="font-medium text-navy">Udaipur, Rajasthan</span>
          <span className="text-navy/30">•</span>
          <span>
            {new Date().toLocaleDateString('en-IN', {
              weekday: 'short',
              day: '2-digit',
              month: 'short',
              year: 'numeric',
            })}
          </span>
          <span className="hidden sm:inline text-navy/30">•</span>
          <span className="hidden sm:inline text-ink/60">
            Techno India NJR Institute of Technology
          </span>
        </div>

        <div className="flex items-center gap-3">
          {/* Role Quick Switcher (Prototype Demo) */}
          <div className="flex items-center gap-1.5 bg-ivory border border-navy/15 rounded px-2 py-0.5">
            <Shield className="w-3 h-3 text-terracotta" />
            <label htmlFor="header-role" className="sr-only">
              Simulated Role
            </label>
            <select
              id="header-role"
              value={currentUser.role}
              onChange={(e) =>
                setCurrentUser((u) => ({ ...u, role: e.target.value }))
              }
              className="bg-transparent text-xs font-medium text-navy focus:outline-none cursor-pointer"
              title="Simulated Prototype Role Switcher (Frontend Only)"
            >
              {USER_ROLES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </div>

          {/* Language Switcher */}
          <button
            type="button"
            onClick={() => setLanguage((l) => (l === 'en' ? 'hi' : 'en'))}
            className="flex items-center gap-1 px-2 py-0.5 rounded border border-navy/15 bg-ivory hover:bg-navy hover:text-ivory transition text-xs font-medium"
            title="Switch Portal Language (English / Hindi)"
          >
            <Globe className="w-3 h-3" />
            <span>{language === 'en' ? 'EN / हिंदी' : 'हिंदी / EN'}</span>
          </button>
        </div>
      </div>

      {/* Main Editorial Masthead */}
      <div className="px-4 lg:px-6 py-3 flex items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onToggleMobileMenu}
            className="lg:hidden p-2 rounded border border-navy/15 text-navy hover:bg-sand"
            aria-label="Open Navigation Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-3 min-w-0">
            <img
              src="/images/techno-njr-logo.png"
              alt="TECHNO NJR NEWS Logo"
              className="h-10 sm:h-12 w-auto object-contain rounded bg-white p-0.5 border border-navy/10"
            />
            <div className="hidden sm:block leading-tight">
              <div className="font-editorial text-xl font-bold tracking-tight text-navy">
                TECHNO NJR NEWS
              </div>
              <div className="text-[11px] uppercase tracking-widest text-ink/60">
                {language === 'hi'
                  ? 'टेक्नो इंडिया एनजेआर का आधिकारिक डिजिटल मीडिया पोर्टल'
                  : 'Official Campus Media & Digital Publishing Platform'}
              </div>
            </div>
          </Link>
        </div>

        {/* Search Bar */}
        <form
          onSubmit={handleSearchSubmit}
          className="hidden md:flex items-center flex-1 max-w-md bg-sand border border-navy/15 rounded px-3 py-1.5 focus-within:border-terracotta transition"
        >
          <Search className="w-4 h-4 text-ink/50 mr-2 shrink-0" />
          <input
            type="text"
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder={
              language === 'hi'
                ? 'समाचार, शोध और कैंपस वॉयस खोजें...'
                : 'Search campus news, research, voices...'
            }
            className="w-full bg-transparent text-sm text-ink placeholder:text-ink/45 focus:outline-none"
          />
        </form>

        {/* Action Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/campus-voice"
            className="hidden sm:inline-flex items-center gap-1.5 bg-terracotta hover:bg-terracotta/90 text-ivory text-xs font-semibold px-3 py-2 rounded transition"
          >
            <PenSquare className="w-3.5 h-3.5" />
            <span>{language === 'hi' ? 'स्टोरी भेजें' : 'Submit Story'}</span>
          </Link>

          <Link
            to="/studio"
            className="inline-flex items-center gap-1.5 bg-navy hover:bg-navy/90 text-ivory text-xs font-semibold px-3 py-2 rounded transition"
          >
            <Sliders className="w-3.5 h-3.5 text-gold" />
            <span className="hidden sm:inline">Studio</span>
          </Link>

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setShowNotifs((s) => !s)}
              className="relative p-2 rounded border border-navy/15 bg-sand/70 hover:bg-sand text-navy transition"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-terracotta text-[10px] font-bold text-ivory flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {showNotifs && (
              <div className="absolute right-0 mt-2 w-80 bg-ivory border border-navy/15 rounded shadow-editorial p-3 z-50">
                <div className="flex items-center justify-between pb-2 mb-2 border-b border-navy/10">
                  <span className="text-xs font-bold uppercase tracking-wider text-navy">
                    Newsroom Alerts
                  </span>
                  <button
                    type="button"
                    onClick={markAllRead}
                    className="text-xs text-terracotta hover:underline"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {notifications.length === 0 ? (
                    <p className="text-xs text-ink/60 py-4 text-center">No notifications.</p>
                  ) : (
                    notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-2 rounded text-xs border ${
                          n.read
                            ? 'bg-sand/40 border-transparent text-ink/70'
                            : 'bg-sand border-gold/30 text-ink'
                        }`}
                      >
                        <p>{n.text}</p>
                        <span className="text-[10px] text-ink/50 mt-1 block">{n.time}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/login"
            className="hidden xl:inline-flex items-center gap-1.5 border border-navy/15 bg-ivory hover:bg-sand text-navy text-xs font-medium px-2.5 py-2 rounded transition"
          >
            <UserCheck className="w-3.5 h-3.5 text-terracotta" />
            <span className="max-w-[90px] truncate">{currentUser.name.split(' ')[0]}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
