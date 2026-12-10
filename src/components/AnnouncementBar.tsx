import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';

const DISMISS_KEY = 'rcn_announcement_bar_dismissed_v1';

export const AnnouncementBar: React.FC = () => {
  const { cms } = useCms();
  const { banner } = cms.announcements;
  const [dismissedMsg, setDismissedMsg] = useState<string>(() => {
    try {
      return sessionStorage.getItem(DISMISS_KEY) || '';
    } catch {
      return '';
    }
  });

  if (!banner.enabled || !banner.message.trim()) return null;
  if (banner.dismissible && dismissedMsg === banner.message) return null;

  const isExternal = /^https?:\/\//i.test(banner.ctaTo || '');

  const handleDismiss = () => {
    setDismissedMsg(banner.message);
    try {
      sessionStorage.setItem(DISMISS_KEY, banner.message);
    } catch {
      // ignore
    }
  };

  return (
    <div
      className={`cms-announcement-bar cms-announcement-bar--${banner.theme}`}
      role="region"
      aria-label="Site announcement"
    >
      <div className="cms-announcement-bar__inner">
        <div className="cms-announcement-bar__content">
          {banner.badge.trim() && (
            <span className="cms-announcement-bar__badge">{banner.badge}</span>
          )}
          <span className="cms-announcement-bar__text">{banner.message}</span>
          {banner.ctaLabel.trim() && banner.ctaTo.trim() && (
            isExternal ? (
              <a
                href={banner.ctaTo}
                target="_blank"
                rel="noopener noreferrer"
                className="cms-announcement-bar__cta"
              >
                {banner.ctaLabel} →
              </a>
            ) : (
              <Link to={banner.ctaTo} className="cms-announcement-bar__cta">
                {banner.ctaLabel} →
              </Link>
            )
          )}
        </div>

        {banner.dismissible && (
          <button
            type="button"
            className="cms-announcement-bar__close"
            aria-label="Dismiss announcement"
            onClick={handleDismiss}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
};
