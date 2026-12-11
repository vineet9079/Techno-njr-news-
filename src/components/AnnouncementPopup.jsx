import React from 'react';
import { X, Megaphone, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAppStore } from '../hooks/useAppStore';

export default function AnnouncementPopup() {
  const { displayConfig, dismissedPopupId, setDismissedPopupId } = useAppStore();

  const popupSignature = `${displayConfig.popupTitle}::${displayConfig.popupMessage}`;
  if (!displayConfig.popupEnabled || dismissedPopupId === popupSignature) {
    return null;
  }

  return (
    <div className="fixed bottom-4 right-4 z-40 max-w-sm w-[calc(100vw-2rem)] bg-navy text-ivory border border-gold/40 rounded shadow-2xl p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-2 text-gold text-xs font-bold uppercase tracking-wider">
          <Megaphone className="w-4 h-4 shrink-0" />
          <span>{displayConfig.popupType || 'Campus Announcement'}</span>
        </div>
        <button
          type="button"
          onClick={() => setDismissedPopupId(popupSignature)}
          className="text-ivory/60 hover:text-ivory p-0.5"
          aria-label="Dismiss announcement"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <h4 className="font-editorial text-base font-bold mt-2 leading-snug">
        {displayConfig.popupTitle}
      </h4>
      <p className="text-xs text-ivory/80 mt-1.5 leading-relaxed">
        {displayConfig.popupMessage}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <Link
          to="/magazine"
          onClick={() => setDismissedPopupId(popupSignature)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-gold hover:underline"
        >
          <span>Explore Now</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </Link>
        <button
          type="button"
          onClick={() => setDismissedPopupId(popupSignature)}
          className="text-[11px] text-ivory/60 hover:text-ivory"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
}
