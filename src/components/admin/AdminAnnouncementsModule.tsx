import React from 'react';
import {
  AnnouncementStatus,
  CmsAnnouncementBanner,
  CmsAnnouncementItem,
  CmsContentState,
  CmsMediaAsset,
} from '../../types/cms';
import { AdminImageField } from './AdminImageField';

interface AdminAnnouncementsModuleProps {
  draft: CmsContentState;
  setDraft: React.Dispatch<React.SetStateAction<CmsContentState>>;
  allMedia: CmsMediaAsset[];
  onUploadFile: (file: File, category?: string) => Promise<CmsMediaAsset>;
}

const BANNER_THEMES: Array<{ id: CmsAnnouncementBanner['theme']; label: string }> = [
  { id: 'teal', label: 'Teal (Brand)' },
  { id: 'navy', label: 'Deep Navy' },
  { id: 'coral', label: 'Coral Alert' },
  { id: 'gold', label: 'Warm Gold' },
  { id: 'emerald', label: 'Emerald Green' },
];

export const AdminAnnouncementsModule: React.FC<AdminAnnouncementsModuleProps> = ({
  draft,
  setDraft,
  allMedia,
  onUploadFile,
}) => {
  const { banner, popup, items } = draft.announcements;
  const noticeboardSection = draft.sections.find((s) => s.id === 'announcements');

  const updateBanner = (patch: Partial<typeof banner>) => {
    setDraft((prev) => ({
      ...prev,
      announcements: {
        ...prev.announcements,
        banner: { ...prev.announcements.banner, ...patch },
      },
    }));
  };

  const updatePopup = (patch: Partial<typeof popup>) => {
    setDraft((prev) => ({
      ...prev,
      announcements: {
        ...prev.announcements,
        popup: { ...prev.announcements.popup, ...patch },
      },
    }));
  };

  const updateItem = (id: string, patch: Partial<CmsAnnouncementItem>) => {
    setDraft((prev) => ({
      ...prev,
      announcements: {
        ...prev.announcements,
        items: prev.announcements.items.map((a) => (a.id === id ? { ...a, ...patch } : a)),
      },
    }));
  };

  const addAnnouncement = () => {
    const next: CmsAnnouncementItem = {
      id: `ann-${Date.now()}`,
      title: 'New Church Announcement',
      category: 'Service Notice',
      dateLabel: 'This Sunday • 3:00 PM',
      location: 'The Refinery, Warri',
      summary: 'Share key details, schedule updates, or registration links with the church.',
      ctaLabel: 'Learn More',
      ctaTo: '/visit/',
      pinned: true,
      status: 'published',
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setDraft((prev) => ({
      ...prev,
      announcements: {
        ...prev.announcements,
        items: [next, ...prev.announcements.items],
      },
    }));
  };

  const deleteAnnouncement = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      announcements: {
        ...prev.announcements,
        items: prev.announcements.items.filter((a) => a.id !== id),
      },
    }));
  };

  return (
    <div className="wa-module">
      {/* 1. Top Site-Wide Announcement Banner */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Top Site-Wide Announcement Bar</h2>
            <p className="wa-muted">
              Appears above the navigation header across every page of the public website.
            </p>
          </div>
          <label className="wa-switch-inline">
            <input
              type="checkbox"
              checked={banner.enabled}
              onChange={(e) => updateBanner({ enabled: e.target.checked })}
            />
            <strong>{banner.enabled ? 'Live on Website' : 'Hidden'}</strong>
          </label>
        </div>

        {/* Live strip preview */}
        <div className={`cms-announcement-bar cms-announcement-bar--${banner.theme} wa-preview-strip`}>
          <div className="cms-announcement-bar__inner">
            <div className="cms-announcement-bar__content">
              {banner.badge && <span className="cms-announcement-bar__badge">{banner.badge}</span>}
              <span className="cms-announcement-bar__text">
                {banner.message || 'Enter your announcement message below...'}
              </span>
              {banner.ctaLabel && (
                <span className="cms-announcement-bar__cta">{banner.ctaLabel} →</span>
              )}
            </div>
          </div>
        </div>

        <div className="wa-grid-3">
          <div className="wa-field">
            <label className="wa-label">Badge Label</label>
            <input
              type="text"
              className="wa-input"
              value={banner.badge}
              placeholder="LIVE NOTICE"
              onChange={(e) => updateBanner({ badge: e.target.value })}
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">Banner Color Theme</label>
            <select
              className="wa-select"
              value={banner.theme}
              onChange={(e) =>
                updateBanner({ theme: e.target.value as CmsAnnouncementBanner['theme'] })
              }
            >
              {BANNER_THEMES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>
          <div className="wa-field wa-field--checkbox">
            <label className="wa-check">
              <input
                type="checkbox"
                checked={banner.dismissible}
                onChange={(e) => updateBanner({ dismissible: e.target.checked })}
              />
              <span>Allow visitors to dismiss</span>
            </label>
          </div>
        </div>

        <div className="wa-field">
          <label className="wa-label">Announcement Message</label>
          <input
            type="text"
            className="wa-input"
            value={banner.message}
            onChange={(e) => updateBanner({ message: e.target.value })}
          />
        </div>

        <div className="wa-grid-2">
          <div className="wa-field">
            <label className="wa-label">CTA Link Text (Optional)</label>
            <input
              type="text"
              className="wa-input"
              value={banner.ctaLabel}
              onChange={(e) => updateBanner({ ctaLabel: e.target.value })}
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">CTA Destination URL</label>
            <input
              type="text"
              className="wa-input"
              value={banner.ctaTo}
              placeholder="/visit/ or https://..."
              onChange={(e) => updateBanner({ ctaTo: e.target.value })}
            />
          </div>
        </div>
      </section>

      {/* 2. Homepage Announcement Popup Modal */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Homepage Popup Announcement Modal</h2>
            <p className="wa-muted">
              Full-screen highlight modal displayed when visitors land on the homepage.
            </p>
          </div>
          <label className="wa-switch-inline">
            <input
              type="checkbox"
              checked={popup.enabled}
              onChange={(e) => updatePopup({ enabled: e.target.checked })}
            />
            <strong>{popup.enabled ? 'Enabled' : 'Disabled'}</strong>
          </label>
        </div>

        <div className="wa-grid-2">
          <div>
            <div className="wa-grid-2">
              <div className="wa-field">
                <label className="wa-label">Eyebrow</label>
                <input
                  type="text"
                  className="wa-input"
                  value={popup.eyebrow}
                  onChange={(e) => updatePopup({ eyebrow: e.target.value })}
                />
              </div>
              <div className="wa-field">
                <label className="wa-label">Main Headline</label>
                <input
                  type="text"
                  className="wa-input"
                  value={popup.title}
                  onChange={(e) => updatePopup({ title: e.target.value })}
                />
              </div>
            </div>

            <div className="wa-grid-2">
              <div className="wa-field">
                <label className="wa-label">Subheadline</label>
                <input
                  type="text"
                  className="wa-input"
                  value={popup.subtitle}
                  onChange={(e) => updatePopup({ subtitle: e.target.value })}
                />
              </div>
              <div className="wa-field">
                <label className="wa-label">Dates / Schedule Line</label>
                <input
                  type="text"
                  className="wa-input"
                  value={popup.dates}
                  onChange={(e) => updatePopup({ dates: e.target.value })}
                />
              </div>
            </div>

            <div className="wa-grid-2">
              <div className="wa-field">
                <label className="wa-label">CTA Button Label</label>
                <input
                  type="text"
                  className="wa-input"
                  value={popup.ctaLabel}
                  onChange={(e) => updatePopup({ ctaLabel: e.target.value })}
                />
              </div>
              <div className="wa-field">
                <label className="wa-label">CTA Destination URL</label>
                <input
                  type="text"
                  className="wa-input"
                  value={popup.ctaTo}
                  onChange={(e) => updatePopup({ ctaTo: e.target.value })}
                />
              </div>
            </div>

            <div className="wa-field">
              <label className="wa-label">Footer Caption</label>
              <input
                type="text"
                className="wa-input"
                value={popup.caption}
                onChange={(e) => updatePopup({ caption: e.target.value })}
              />
            </div>

            <AdminImageField
              label="Optional Backdrop Image"
              value={popup.image || ''}
              onChange={(url) => updatePopup({ image: url })}
              mediaList={allMedia}
              onUploadFile={(file) => onUploadFile(file, 'Announcements')}
            />

            <label className="wa-check">
              <input
                type="checkbox"
                checked={popup.showOncePerSession}
                onChange={(e) => updatePopup({ showOncePerSession: e.target.checked })}
              />
              <span>Show only once per visitor session</span>
            </label>
          </div>

          {/* Live Popup Preview */}
          <div className="wa-popup-preview">
            <div className="wa-popup-preview__label">Popup Visual Preview</div>
            <div className="mc-christmas-modal__hero wa-popup-preview__card">
              {popup.image && (
                <img src={popup.image} alt="" className="mc-christmas-modal__bg" />
              )}
              {popup.eyebrow && <div className="mc-christmas-modal__eyebrow">{popup.eyebrow}</div>}
              <h2 className="mc-christmas-modal__title" style={{ fontSize: '2rem' }}>
                {popup.title || 'ANNOUNCEMENT'}
              </h2>
              {popup.subtitle && <div className="mc-christmas-modal__sub">{popup.subtitle}</div>}
              {popup.dates && <div className="mc-christmas-modal__dates">{popup.dates}</div>}
              {popup.ctaLabel && <span className="mc-christmas-modal__pill">{popup.ctaLabel}</span>}
              {popup.caption && <p className="mc-christmas-modal__caption">{popup.caption}</p>}
            </div>
          </div>
        </div>
      </section>

      {/* 3. Announcements Noticeboard Cards */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Announcements Noticeboard ({items.length})</h2>
            <p className="wa-muted">
              Manage church notices, prayer alerts, and service reminders shown in the Homepage
              Announcements section.
            </p>
          </div>
          <div className="wa-inline-actions">
            {noticeboardSection && (
              <label className="wa-switch-inline">
                <input
                  type="checkbox"
                  checked={noticeboardSection.visible}
                  onChange={(e) =>
                    setDraft((prev) => ({
                      ...prev,
                      sections: prev.sections.map((s) =>
                        s.id === 'announcements' ? { ...s, visible: e.target.checked } : s
                      ),
                    }))
                  }
                />
                <span>Show Section on Homepage</span>
              </label>
            )}
            <button type="button" className="wa-btn wa-btn--primary" onClick={addAnnouncement}>
              + New Announcement
            </button>
          </div>
        </div>

        <div className="wa-stack-md">
          {items.map((item) => (
            <div key={item.id} className="wa-item-box">
              <div className="wa-item-box__header">
                <div className="wa-inline-actions">
                  <strong>{item.title || 'Untitled Announcement'}</strong>
                  <span className={`wa-badge wa-badge--${item.status}`}>{item.status}</span>
                  {item.pinned && <span className="wa-badge wa-badge--featured">Pinned</span>}
                </div>
                <div className="wa-inline-actions">
                  <label className="wa-check">
                    <input
                      type="checkbox"
                      checked={item.pinned}
                      onChange={(e) => updateItem(item.id, { pinned: e.target.checked })}
                    />
                    <span>Pin</span>
                  </label>
                  <select
                    className="wa-select wa-select--sm"
                    value={item.status}
                    onChange={(e) =>
                      updateItem(item.id, { status: e.target.value as AnnouncementStatus })
                    }
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="archived">Archived</option>
                  </select>
                  <button
                    type="button"
                    className="wa-btn wa-btn--danger wa-btn--sm"
                    onClick={() => deleteAnnouncement(item.id)}
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="wa-grid-3">
                <div className="wa-field">
                  <label className="wa-label">Title</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={item.title}
                    onChange={(e) => updateItem(item.id, { title: e.target.value })}
                  />
                </div>
                <div className="wa-field">
                  <label className="wa-label">Category</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={item.category}
                    onChange={(e) => updateItem(item.id, { category: e.target.value })}
                  />
                </div>
                <div className="wa-field">
                  <label className="wa-label">Date / Schedule</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={item.dateLabel}
                    onChange={(e) => updateItem(item.id, { dateLabel: e.target.value })}
                  />
                </div>
              </div>

              <div className="wa-grid-3">
                <div className="wa-field">
                  <label className="wa-label">Location</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={item.location}
                    onChange={(e) => updateItem(item.id, { location: e.target.value })}
                  />
                </div>
                <div className="wa-field">
                  <label className="wa-label">CTA Label</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={item.ctaLabel}
                    onChange={(e) => updateItem(item.id, { ctaLabel: e.target.value })}
                  />
                </div>
                <div className="wa-field">
                  <label className="wa-label">CTA URL</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={item.ctaTo}
                    onChange={(e) => updateItem(item.id, { ctaTo: e.target.value })}
                  />
                </div>
              </div>

              <div className="wa-field">
                <label className="wa-label">Announcement Summary</label>
                <textarea
                  className="wa-textarea"
                  rows={2}
                  value={item.summary}
                  onChange={(e) => updateItem(item.id, { summary: e.target.value })}
                />
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
