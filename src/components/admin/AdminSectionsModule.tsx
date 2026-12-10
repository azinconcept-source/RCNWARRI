import React, { useState } from 'react';
import { CmsContentState, CmsWebsiteSection } from '../../types/cms';

interface AdminSectionsModuleProps {
  draft: CmsContentState;
  setDraft: React.Dispatch<React.SetStateAction<CmsContentState>>;
}

export const AdminSectionsModule: React.FC<AdminSectionsModuleProps> = ({ draft, setDraft }) => {
  const [expandedId, setExpandedId] = useState<string | null>('testimonies');

  const updateSection = (id: CmsWebsiteSection['id'], patch: Partial<CmsWebsiteSection>) => {
    setDraft((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const moveSection = (idx: number, dir: -1 | 1) => {
    setDraft((prev) => {
      const list = [...prev.sections];
      const target = idx + dir;
      if (target < 0 || target >= list.length) return prev;
      [list[idx], list[target]] = [list[target], list[idx]];
      return { ...prev, sections: list };
    });
  };

  return (
    <div className="wa-module">
      {/* Homepage Sections Order, Visibility & Copy */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Homepage Website Sections</h2>
            <p className="wa-muted">
              Show, hide, reorder, and customize the headings and buttons of every section on the
              public homepage.
            </p>
          </div>
          <span className="wa-badge wa-badge--published">
            {draft.sections.filter((s) => s.visible).length} of {draft.sections.length} visible
          </span>
        </div>

        <div className="wa-stack-sm">
          {draft.sections.map((sec, idx) => {
            const isExpanded = expandedId === sec.id;
            return (
              <div
                key={sec.id}
                className={`wa-section-row${sec.visible ? '' : ' is-hidden-section'}`}
              >
                <div className="wa-section-row__bar">
                  <div className="wa-section-row__left">
                    <span className="wa-order-num">{String(idx + 1).padStart(2, '0')}</span>
                    <div>
                      <strong>{sec.label}</strong>
                      <div className="wa-muted wa-text-sm">{sec.description}</div>
                    </div>
                  </div>

                  <div className="wa-inline-actions">
                    <button
                      type="button"
                      className="wa-mini-btn"
                      disabled={idx === 0}
                      title="Move section up"
                      onClick={() => moveSection(idx, -1)}
                    >
                      ↑
                    </button>
                    <button
                      type="button"
                      className="wa-mini-btn"
                      disabled={idx === draft.sections.length - 1}
                      title="Move section down"
                      onClick={() => moveSection(idx, 1)}
                    >
                      ↓
                    </button>

                    <label className="wa-switch-inline">
                      <input
                        type="checkbox"
                        checked={sec.visible}
                        onChange={(e) => updateSection(sec.id, { visible: e.target.checked })}
                      />
                      <span>{sec.visible ? 'Visible' : 'Hidden'}</span>
                    </label>

                    <button
                      type="button"
                      className="wa-btn wa-btn--secondary wa-btn--xs"
                      onClick={() => setExpandedId(isExpanded ? null : sec.id)}
                    >
                      {isExpanded ? 'Close' : 'Edit Copy'}
                    </button>
                  </div>
                </div>

                {isExpanded && (
                  <div className="wa-section-row__editor">
                    <div className="wa-grid-2">
                      <div className="wa-field">
                        <label className="wa-label">Section Heading</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={sec.heading || ''}
                          onChange={(e) => updateSection(sec.id, { heading: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Eyebrow / Kicker (Optional)</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={sec.eyebrow || ''}
                          onChange={(e) => updateSection(sec.id, { eyebrow: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="wa-field">
                      <label className="wa-label">Subheading / Description (Optional)</label>
                      <input
                        type="text"
                        className="wa-input"
                        value={sec.subheading || ''}
                        onChange={(e) => updateSection(sec.id, { subheading: e.target.value })}
                      />
                    </div>

                    <div className="wa-grid-3">
                      <div className="wa-field">
                        <label className="wa-label">Primary CTA Label</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={sec.ctaLabel || ''}
                          onChange={(e) => updateSection(sec.id, { ctaLabel: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Primary CTA Link</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={sec.ctaTo || ''}
                          onChange={(e) => updateSection(sec.id, { ctaTo: e.target.value })}
                        />
                      </div>
                      <div className="wa-field">
                        <label className="wa-label">Secondary Action / Play Label</label>
                        <input
                          type="text"
                          className="wa-input"
                          value={sec.secondaryLabel || ''}
                          placeholder="e.g. Watch Testimony"
                          onChange={(e) =>
                            updateSection(sec.id, { secondaryLabel: e.target.value })
                          }
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Global Footer & Social Links */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Global Footer &amp; Social Links</h2>
            <p className="wa-muted">
              Controls the site-wide footer newsletter sidebar, copyright line, and social handles.
            </p>
          </div>
        </div>

        <div className="wa-field">
          <label className="wa-label">Footer Newsletter Description</label>
          <textarea
            className="wa-textarea"
            rows={2}
            value={draft.settings.footerNewsletterText}
            onChange={(e) =>
              setDraft((prev) => ({
                ...prev,
                settings: { ...prev.settings, footerNewsletterText: e.target.value },
              }))
            }
          />
        </div>

        <div className="wa-grid-3">
          <div className="wa-field">
            <label className="wa-label">Newsletter CTA Button</label>
            <input
              type="text"
              className="wa-input"
              value={draft.settings.footerNewsletterCtaLabel}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, footerNewsletterCtaLabel: e.target.value },
                }))
              }
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">Newsletter Link</label>
            <input
              type="text"
              className="wa-input"
              value={draft.settings.footerNewsletterCtaTo}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, footerNewsletterCtaTo: e.target.value },
                }))
              }
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">Footer Copyright Text</label>
            <input
              type="text"
              className="wa-input"
              value={draft.settings.footerCopyright}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: { ...prev.settings, footerCopyright: e.target.value },
                }))
              }
            />
          </div>
        </div>

        <div className="wa-grid-2">
          <div className="wa-field">
            <label className="wa-label">Instagram URL</label>
            <input
              type="url"
              className="wa-input"
              value={draft.settings.socialLinks.instagram}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    socialLinks: { ...prev.settings.socialLinks, instagram: e.target.value },
                  },
                }))
              }
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">Facebook URL</label>
            <input
              type="url"
              className="wa-input"
              value={draft.settings.socialLinks.facebook}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    socialLinks: { ...prev.settings.socialLinks, facebook: e.target.value },
                  },
                }))
              }
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">YouTube URL</label>
            <input
              type="url"
              className="wa-input"
              value={draft.settings.socialLinks.youtube}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    socialLinks: { ...prev.settings.socialLinks, youtube: e.target.value },
                  },
                }))
              }
            />
          </div>
          <div className="wa-field">
            <label className="wa-label">Spotify / Audio URL</label>
            <input
              type="url"
              className="wa-input"
              value={draft.settings.socialLinks.spotify}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  settings: {
                    ...prev.settings,
                    socialLinks: { ...prev.settings.socialLinks, spotify: e.target.value },
                  },
                }))
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
};
