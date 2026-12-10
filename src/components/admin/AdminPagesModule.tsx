import React, { useMemo, useState } from 'react';
import { CmsContentState, CmsMediaAsset, CmsPageItem, PublishStatus } from '../../types/cms';
import { ASSETS } from '../../data/assets';
import { AdminImageField } from './AdminImageField';

interface AdminPagesModuleProps {
  draft: CmsContentState;
  setDraft: React.Dispatch<React.SetStateAction<CmsContentState>>;
  allMedia: CmsMediaAsset[];
  onUploadFile: (file: File, category?: string) => Promise<CmsMediaAsset>;
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export const AdminPagesModule: React.FC<AdminPagesModuleProps> = ({
  draft,
  setDraft,
  allMedia,
  onUploadFile,
}) => {
  const [filterType, setFilterType] = useState<'all' | 'core' | 'ministry' | 'custom'>('all');
  const [search, setSearch] = useState('');
  const [selectedPageId, setSelectedPageId] = useState<string>(draft.pages[0]?.id || '');

  const filteredPages = useMemo(() => {
    const q = search.trim().toLowerCase();
    return draft.pages.filter((p) => {
      const typeOk = filterType === 'all' || p.type === filterType;
      const qOk =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.kicker.toLowerCase().includes(q);
      return typeOk && qOk;
    });
  }, [draft.pages, filterType, search]);

  const selectedPage =
    draft.pages.find((p) => p.id === selectedPageId) || filteredPages[0] || draft.pages[0];

  const updatePage = (id: string, patch: Partial<CmsPageItem>) => {
    setDraft((prev) => ({
      ...prev,
      pages: prev.pages.map((p) =>
        p.id === id ? { ...p, ...patch, updatedAt: new Date().toISOString() } : p
      ),
    }));
  };

  const handleCreateCustomPage = () => {
    const index = draft.pages.filter((p) => p.type === 'custom').length + 1;
    const newPage: CmsPageItem = {
      id: `page-custom-${Date.now()}`,
      slug: `new-page-${index}`,
      type: 'custom',
      status: 'published',
      kicker: 'RCN Warri',
      title: `New Church Page ${index}`,
      subtitle: 'Add a compelling subtitle for this page.',
      heroImage: ASSETS.home.heroBg1,
      plainBanner: false,
      body: [
        'Write your page content here. You can add multiple paragraphs, link a call-to-action button, and publish it directly into the website menu.',
      ],
      ctaLabel: 'Contact RCN Warri',
      ctaTo: '/contact-us/',
      showConnectForm: true,
      showInMenu: true,
      updatedAt: new Date().toISOString(),
    };
    setDraft((prev) => ({ ...prev, pages: [newPage, ...prev.pages] }));
    setFilterType('all');
    setSearch('');
    setSelectedPageId(newPage.id);
  };

  const handleDeleteCustomPage = (id: string) => {
    setDraft((prev) => ({
      ...prev,
      pages: prev.pages.filter((p) => p.id !== id),
    }));
    const remaining = draft.pages.filter((p) => p.id !== id);
    setSelectedPageId(remaining[0]?.id || '');
  };

  return (
    <div className="wa-module">
      {/* Site Link Share & Global SEO Card */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Site Metadata &amp; Link Sharing Preview</h2>
            <p className="wa-muted">
              Controls browser title and the preview card shown when sharing links on WhatsApp,
              Telegram, X, and Facebook.
            </p>
          </div>
        </div>

        <div className="wa-grid-2">
          <div>
            <div className="wa-field">
              <label className="wa-label">Site Name</label>
              <input
                type="text"
                className="wa-input"
                value={draft.settings.siteName}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, siteName: e.target.value },
                  }))
                }
              />
            </div>

            <div className="wa-field">
              <label className="wa-label">Share Preview Title (&lt;title&gt; &amp; og:title)</label>
              <input
                type="text"
                className="wa-input"
                value={draft.settings.shareTitle}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, shareTitle: e.target.value },
                  }))
                }
              />
            </div>

            <div className="wa-field">
              <label className="wa-label">Share Preview Description</label>
              <textarea
                className="wa-textarea"
                rows={3}
                value={draft.settings.shareDescription}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    settings: { ...prev.settings, shareDescription: e.target.value },
                  }))
                }
              />
            </div>
          </div>

          <div>
            <div className="wa-share-preview">
              <div className="wa-share-preview__label">Live Link Share Card Preview</div>
              <div className="wa-share-preview__card">
                <div className="wa-share-preview__img">
                  <img
                    src={draft.imageSlots.shareImage || draft.settings.shareImage}
                    alt="Share preview"
                  />
                </div>
                <div className="wa-share-preview__body">
                  <div className="wa-share-preview__domain">{draft.settings.siteName}</div>
                  <div className="wa-share-preview__title">{draft.settings.shareTitle}</div>
                  <div className="wa-share-preview__desc">{draft.settings.shareDescription}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pages Split Editor */}
      <section className="wa-card">
        <div className="wa-card__header">
          <div>
            <h2>Public Website Pages ({draft.pages.length})</h2>
            <p className="wa-muted">
              Edit existing pages or create new custom public pages with their own URLs.
            </p>
          </div>
          <button type="button" className="wa-btn wa-btn--primary" onClick={handleCreateCustomPage}>
            + Create New Page
          </button>
        </div>

        <div className="wa-split-editor">
          {/* Left Page List */}
          <div className="wa-split-editor__list">
            <div className="wa-filter-bar">
              <input
                type="search"
                className="wa-input"
                placeholder="Search pages..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              <div className="wa-pill-tabs">
                {(['all', 'core', 'ministry', 'custom'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    className={`wa-pill-tab${filterType === t ? ' is-active' : ''}`}
                    onClick={() => setFilterType(t)}
                  >
                    {t === 'all' ? 'All' : t[0].toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="wa-list-scroll">
              {filteredPages.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={`wa-list-item${selectedPage?.id === p.id ? ' is-active' : ''}`}
                  onClick={() => setSelectedPageId(p.id)}
                >
                  <div className="wa-list-item__top">
                    <strong>{p.title}</strong>
                    <span className={`wa-badge wa-badge--${p.status}`}>{p.status}</span>
                  </div>
                  <div className="wa-list-item__meta">
                    <span>/{p.slug ? `${p.slug}/` : ''}</span>
                    <span>• {p.type}</span>
                  </div>
                </button>
              ))}
              {filteredPages.length === 0 && (
                <div className="wa-empty">No pages matched your filter.</div>
              )}
            </div>
          </div>

          {/* Right Page Editor */}
          {selectedPage ? (
            <div className="wa-split-editor__detail">
              <div className="wa-detail-header">
                <div>
                  <h3>{selectedPage.title}</h3>
                  <div className="wa-muted">
                    Public URL:{' '}
                    <a
                      href={selectedPage.slug ? `/${selectedPage.slug}/` : '/'}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="wa-link"
                    >
                      /{selectedPage.slug ? `${selectedPage.slug}/` : ''} ↗
                    </a>
                  </div>
                </div>
                <div className="wa-inline-actions">
                  <select
                    className="wa-select wa-select--sm"
                    value={selectedPage.status}
                    aria-label="Page publish status"
                    onChange={(e) =>
                      updatePage(selectedPage.id, { status: e.target.value as PublishStatus })
                    }
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                    <option value="hidden">Hidden</option>
                  </select>
                  {selectedPage.type === 'custom' && (
                    <button
                      type="button"
                      className="wa-btn wa-btn--danger wa-btn--sm"
                      onClick={() => handleDeleteCustomPage(selectedPage.id)}
                    >
                      Delete Page
                    </button>
                  )}
                </div>
              </div>

              <div className="wa-grid-2">
                <div className="wa-field">
                  <label className="wa-label">Page Title</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={selectedPage.title}
                    onChange={(e) => updatePage(selectedPage.id, { title: e.target.value })}
                  />
                </div>
                <div className="wa-field">
                  <label className="wa-label">Eyebrow / Kicker</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={selectedPage.kicker}
                    onChange={(e) => updatePage(selectedPage.id, { kicker: e.target.value })}
                  />
                </div>
              </div>

              {selectedPage.type === 'custom' && (
                <div className="wa-grid-2">
                  <div className="wa-field">
                    <label className="wa-label">URL Slug</label>
                    <input
                      type="text"
                      className="wa-input"
                      value={selectedPage.slug}
                      onChange={(e) =>
                        updatePage(selectedPage.id, { slug: slugify(e.target.value) })
                      }
                    />
                  </div>
                  <div className="wa-field wa-field--checkbox">
                    <label className="wa-check">
                      <input
                        type="checkbox"
                        checked={Boolean(selectedPage.showInMenu)}
                        onChange={(e) =>
                          updatePage(selectedPage.id, { showInMenu: e.target.checked })
                        }
                      />
                      <span>Show page link in Navigation Quick Links</span>
                    </label>
                  </div>
                </div>
              )}

              <div className="wa-field">
                <label className="wa-label">Page Subtitle</label>
                <textarea
                  className="wa-textarea"
                  rows={2}
                  value={selectedPage.subtitle}
                  onChange={(e) => updatePage(selectedPage.id, { subtitle: e.target.value })}
                />
              </div>

              <AdminImageField
                label="Hero Banner Image"
                value={selectedPage.heroImage}
                onChange={(url) => updatePage(selectedPage.id, { heroImage: url })}
                mediaList={allMedia}
                onUploadFile={(file) => onUploadFile(file, 'Page Banners')}
              />

              <div className="wa-field">
                <div className="wa-field__row">
                  <label className="wa-label">Page Body Paragraphs</label>
                  <button
                    type="button"
                    className="wa-btn wa-btn--secondary wa-btn--sm"
                    onClick={() =>
                      updatePage(selectedPage.id, {
                        body: [...selectedPage.body, 'New paragraph content...'],
                      })
                    }
                  >
                    + Add Paragraph
                  </button>
                </div>
                <div className="wa-stack-sm">
                  {selectedPage.body.map((para, idx) => (
                    <div key={idx} className="wa-para-row">
                      <textarea
                        className="wa-textarea"
                        rows={3}
                        value={para}
                        onChange={(e) => {
                          const next = [...selectedPage.body];
                          next[idx] = e.target.value;
                          updatePage(selectedPage.id, { body: next });
                        }}
                      />
                      {selectedPage.body.length > 1 && (
                        <button
                          type="button"
                          className="wa-icon-btn"
                          title="Remove paragraph"
                          onClick={() => {
                            const next = selectedPage.body.filter((_, i) => i !== idx);
                            updatePage(selectedPage.id, { body: next });
                          }}
                        >
                          ×
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="wa-grid-2">
                <div className="wa-field">
                  <label className="wa-label">CTA Button Label (Optional)</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={selectedPage.ctaLabel || ''}
                    placeholder="Leave empty to hide button"
                    onChange={(e) => updatePage(selectedPage.id, { ctaLabel: e.target.value })}
                  />
                </div>
                <div className="wa-field">
                  <label className="wa-label">CTA Destination URL</label>
                  <input
                    type="text"
                    className="wa-input"
                    value={selectedPage.ctaTo || ''}
                    placeholder="/contact-us/"
                    onChange={(e) => updatePage(selectedPage.id, { ctaTo: e.target.value })}
                  />
                </div>
              </div>

              <div className="wa-inline-checks">
                <label className="wa-check">
                  <input
                    type="checkbox"
                    checked={Boolean(selectedPage.plainBanner)}
                    onChange={(e) =>
                      updatePage(selectedPage.id, { plainBanner: e.target.checked })
                    }
                  />
                  <span>Plain light header banner (no photo backdrop)</span>
                </label>
                <label className="wa-check">
                  <input
                    type="checkbox"
                    checked={selectedPage.showConnectForm !== false}
                    onChange={(e) =>
                      updatePage(selectedPage.id, { showConnectForm: e.target.checked })
                    }
                  />
                  <span>Show &ldquo;Connect With Our Team&rdquo; form</span>
                </label>
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </div>
  );
};
