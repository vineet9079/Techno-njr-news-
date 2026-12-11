import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import SidebarNav from '../components/SidebarNav';
import EditorialHeader from '../components/EditorialHeader';
import BreakingTicker from '../components/BreakingTicker';
import AnnouncementPopup from '../components/AnnouncementPopup';

export default function PortalLayout() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex bg-ivory text-ink">
      <SidebarNav
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <EditorialHeader onToggleMobileMenu={() => setMobileMenuOpen(true)} />
        <BreakingTicker />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 max-w-[1440px] w-full mx-auto">
          <Outlet />
        </main>

        <footer className="bg-navy text-ivory border-t-4 border-terracotta mt-12">
          <div className="max-w-[1440px] mx-auto px-6 py-8 grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            <div className="flex items-start gap-3">
              <img
                src="/images/techno-njr-logo.png"
                alt="TECHNO NJR NEWS"
                className="h-10 bg-white rounded p-1 shrink-0"
              />
              <div>
                <div className="font-editorial text-base font-bold">TECHNO NJR NEWS</div>
                <p className="text-ivory/70 mt-1 leading-relaxed">
                  The Official Campus Media & Digital Publishing Platform of Techno India NJR Institute of Technology, Udaipur.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-x-6 gap-y-2 items-center text-ivory/80">
              <Link to="/campus-news" className="hover:text-gold">Campus News</Link>
              <Link to="/magazine" className="hover:text-gold">Digital Magazine</Link>
              <Link to="/campus-voice" className="hover:text-gold">Campus Voice</Link>
              <Link to="/faqs" className="hover:text-gold">FAQs & Help</Link>
              <Link to="/about" className="hover:text-gold">About</Link>
              <Link to="/studio" className="hover:text-gold font-semibold">Publishing Studio</Link>
            </div>

            <div className="md:text-right text-ivory/60 flex flex-col justify-center">
              <div>© 2026 TECHNO NJR NEWS • Version 9.0 Prototype</div>
              <div className="mt-1">Kaladwas, Udaipur, Rajasthan • Affiliated to RTU, Kota</div>
            </div>
          </div>
        </footer>
      </div>

      <AnnouncementPopup />
    </div>
  );
}
