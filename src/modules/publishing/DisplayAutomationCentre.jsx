import React from 'react';
import { Monitor, Smartphone, RotateCcw, Eye } from 'lucide-react';
import { useAppStore } from '../../hooks/useAppStore';
import { INITIAL_DISPLAY_CONFIG } from '../../data/seedData';
import BreakingTicker from '../../components/BreakingTicker';
import VisualNewsCarousel from '../../components/VisualNewsCarousel';

export default function DisplayAutomationCentre() {
  const { displayConfig, setDisplayConfig, articles, setDismissedPopupId, addNotification } =
    useAppStore();

  const updateCfg = (patch) => {
    setDisplayConfig((prev) => ({ ...prev, ...patch }));
  };

  const featured = articles.filter((a) => a.status === 'Published' && a.featured);

  return (
    <div className="space-y-4 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-editorial text-xl font-bold text-ivory">
            Display & Automation Control Centre
          </h2>
          <p className="text-ivory/65">
            Every switch updates the live homepage preview immediately and persists locally for the public portal.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setDismissedPopupId('');
              addNotification('Announcement popup reset so visitors can preview it again.');
            }}
            className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded"
          >
            Re-trigger Popup Preview
          </button>
          <button
            type="button"
            onClick={() => setDisplayConfig(INITIAL_DISPLAY_CONFIG)}
            className="inline-flex items-center gap-1 bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restore Defaults
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Controls Column */}
        <div className="xl:col-span-5 bg-navy border border-white/10 rounded p-4 space-y-4">
          <div className="font-bold uppercase tracking-wider text-gold border-b border-white/10 pb-2">
            Homepage Modules & Visibility
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {[
              ['showBreakingTicker', 'Breaking News Ticker'],
              ['showVisualCarousel', 'Visual News Carousel'],
              ['carouselAutoPlay', 'Auto-Rotate Carousel'],
              ['showLatestStories', 'Latest Stories'],
              ['showPopularStories', 'Popular Stories'],
              ['showAnnouncements', 'Campus Announcements'],
              ['showAchievements', 'Student Achievements'],
              ['showUpcomingEvents', 'Upcoming Events'],
              ['showMagazineHighlight', 'Magazine Highlight'],
              ['showCampusVoiceHighlight', 'Campus Voice Highlight'],
              ['pollReminderEnabled', 'Poll Reminders'],
              ['eventReminderEnabled', 'Event Reminders'],
            ].map(([key, label]) => (
              <label
                key={key}
                className="flex items-center justify-between gap-2 p-2 rounded bg-[#0B1120] border border-white/10 cursor-pointer"
              >
                <span className="truncate">{label}</span>
                <input
                  type="checkbox"
                  checked={Boolean(displayConfig[key])}
                  onChange={(e) => updateCfg({ [key]: e.target.checked })}
                  className="accent-terracotta"
                />
              </label>
            ))}
          </div>

          {/* Timing & Animation Speed */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="font-bold uppercase tracking-wider text-gold">Animation & Timing</div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Breaking Ticker Duration</span>
                <span className="font-mono">{displayConfig.tickerSpeedSeconds}s</span>
              </div>
              <input
                type="range"
                min={14}
                max={60}
                value={displayConfig.tickerSpeedSeconds}
                onChange={(e) => updateCfg({ tickerSpeedSeconds: Number(e.target.value) })}
                className="w-full accent-terracotta"
              />
            </div>
            <div>
              <div className="flex justify-between mb-1">
                <span>Visual Carousel Rotation Interval</span>
                <span className="font-mono">{(displayConfig.carouselIntervalMs / 1000).toFixed(1)}s</span>
              </div>
              <input
                type="range"
                min={2500}
                max={10000}
                step={500}
                value={displayConfig.carouselIntervalMs}
                onChange={(e) => updateCfg({ carouselIntervalMs: Number(e.target.value) })}
                className="w-full accent-terracotta"
              />
            </div>
          </div>

          {/* Announcement Popup & Scheduling */}
          <div className="space-y-2.5 pt-2 border-t border-white/10">
            <div className="flex items-center justify-between">
              <span className="font-bold uppercase tracking-wider text-gold">Announcement Popup</span>
              <input
                type="checkbox"
                checked={displayConfig.popupEnabled}
                onChange={(e) => updateCfg({ popupEnabled: e.target.checked })}
                className="accent-terracotta"
              />
            </div>
            <input
              type="text"
              value={displayConfig.popupTitle}
              onChange={(e) => updateCfg({ popupTitle: e.target.value })}
              className="w-full bg-[#0B1120] border border-white/15 rounded px-2.5 py-1.5"
              placeholder="Popup Title"
            />
            <textarea
              rows={2}
              value={displayConfig.popupMessage}
              onChange={(e) => updateCfg({ popupMessage: e.target.value })}
              className="w-full bg-[#0B1120] border border-white/15 rounded p-2"
            />
            <div className="grid grid-cols-2 gap-2">
              <label>
                <span className="text-[10px] text-ivory/60">Start Date</span>
                <input
                  type="date"
                  value={displayConfig.scheduleStartDate}
                  onChange={(e) => updateCfg({ scheduleStartDate: e.target.value })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1 mt-0.5"
                />
              </label>
              <label>
                <span className="text-[10px] text-ivory/60">End Date</span>
                <input
                  type="date"
                  value={displayConfig.scheduleEndDate}
                  onChange={(e) => updateCfg({ scheduleEndDate: e.target.value })}
                  className="w-full bg-[#0B1120] border border-white/15 rounded px-2 py-1 mt-0.5"
                />
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <label className="inline-flex items-center gap-1.5">
                <Monitor className="w-3.5 h-3.5 text-gold" />
                <input
                  type="checkbox"
                  checked={displayConfig.showOnDesktop}
                  onChange={(e) => updateCfg({ showOnDesktop: e.target.checked })}
                  className="accent-terracotta"
                />
                Desktop
              </label>
              <label className="inline-flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-gold" />
                <input
                  type="checkbox"
                  checked={displayConfig.showOnMobile}
                  onChange={(e) => updateCfg({ showOnMobile: e.target.checked })}
                  className="accent-terracotta"
                />
                Mobile
              </label>
              <select
                value={displayConfig.audienceVisibility}
                onChange={(e) => updateCfg({ audienceVisibility: e.target.value })}
                className="ml-auto bg-[#0B1120] border border-white/15 rounded px-2 py-1"
              >
                <option value="All Visitors">All Visitors</option>
                <option value="Registered Students">Registered Students</option>
                <option value="Contributors & Editors">Contributors & Editors</option>
              </select>
            </div>
          </div>
        </div>

        {/* Live Homepage Preview Column */}
        <div className="xl:col-span-7 bg-ivory text-ink border border-navy/20 rounded overflow-hidden shadow-xl">
          <div className="bg-navy text-ivory px-4 py-2 flex items-center justify-between text-xs">
            <span className="inline-flex items-center gap-1.5 font-semibold text-gold">
              <Eye className="w-3.5 h-3.5" /> Live Homepage Preview
            </span>
            <span className="text-[11px] text-ivory/65">
              Audience: {displayConfig.audienceVisibility}
            </span>
          </div>

          <BreakingTicker overrideConfig={displayConfig} />

          <div className="p-4 space-y-4">
            {displayConfig.showVisualCarousel ? (
              <VisualNewsCarousel
                items={featured}
                autoPlay={displayConfig.carouselAutoPlay}
                intervalMs={displayConfig.carouselIntervalMs}
              />
            ) : (
              <div className="p-4 border border-dashed border-navy/25 rounded text-center text-ink/55">
                Visual News Carousel hidden by Display Control Centre.
              </div>
            )}

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              {[
                ['Latest Stories', displayConfig.showLatestStories],
                ['Popular Stories', displayConfig.showPopularStories],
                ['Announcements', displayConfig.showAnnouncements],
                ['Achievements', displayConfig.showAchievements],
                ['Upcoming Events', displayConfig.showUpcomingEvents],
                ['Magazine Highlight', displayConfig.showMagazineHighlight],
                ['Campus Voice', displayConfig.showCampusVoiceHighlight],
                ['Popup Banner', displayConfig.popupEnabled],
              ].map(([name, visible]) => (
                <div
                  key={name}
                  className={`p-2 rounded border text-center font-medium ${
                    visible
                      ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                      : 'bg-sand border-navy/15 text-ink/40 line-through'
                  }`}
                >
                  {name}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
