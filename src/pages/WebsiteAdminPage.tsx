import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useCms } from '../context/CmsContext';
import { CmsContentState } from '../types/cms';
import { AdminPagesModule } from '../components/admin/AdminPagesModule';
import { AdminImagesModule } from '../components/admin/AdminImagesModule';
import { AdminPostsModule } from '../components/admin/AdminPostsModule';
import { AdminAnnouncementsModule } from '../components/admin/AdminAnnouncementsModule';
import { AdminCarouselsModule } from '../components/admin/AdminCarouselsModule';
import { AdminSectionsModule } from '../components/admin/AdminSectionsModule';

type AdminTab =
  | 'overview'
  | 'pages'
  | 'images'
  | 'posts'
  | 'announcements'
  | 'carousels'
  | 'sections'
  | 'settings';

const NAV_ITEMS: Array<{ id: AdminTab; label: string; badge?: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'pages', label: 'Pages' },
  { id: 'images', label: 'Images' },
  { id: 'posts', label: 'Posts' },
  { id: 'announcements', label: 'Announcements' },
  { id: 'carousels', label: 'Carousels' },
  { id: 'sections', label: 'Website Sections' },
  { id: 'settings', label: 'Backup & Security' },
];

export const WebsiteAdminPage: React.FC = () => {
  const {
    cms,
    isHydrated,
    storageMode,
    allMedia,
    snapshots,
    isAdminAuthed,
    loginAdmin,
    logoutAdmin,
    publishCms,
    restoreSnapshot,
    resetToDefaults,
    importCmsJson,
    uploadMediaFile,
  } = useCms();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [draft, setDraft] = useState<CmsContentState>(cms);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [loginError, setLoginError] = useState('');
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [newPasscode, setNewPasscode] = useState('');
  const toastTimerRef = useRef<number | null>(null);
  const importInputRef = useRef<HTMLInputElement | null>(null);

  // Sync draft when remote/hydrated CMS updates and there are no local pending edits
  const hasUnsavedChanges = useMemo(
    () => JSON.stringify(draft) !== JSON.stringify(cms),
    [draft, cms]
  );

  useEffect(() => {
    setDraft(cms);
  }, [cms.updatedAt, isHydrated]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 3600);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  const handlePublish = async (label?: string) => {
    setSaving(true);
    try {
      const tabLabel = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Website';
      const result = await publishCms(draft, label || `Updated ${tabLabel}`);
      showToast(
        result.syncedToServer
          ? 'Published live to website & synced to server!'
          : 'Published live to website (saved in browser storage).'
      );
    } catch (err) {
      showToast(`Publish error: ${String(err)}`);
    } finally {
      setSaving(false);
    }
  };

  // Ctrl+S / Cmd+S quick publish shortcut inside Website Admin
  useEffect(() => {
    if (!isAdminAuthed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        if (hasUnsavedChanges && !saving) {
          handlePublish();
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleDiscard = () => {
    setDraft(cms);
    showToast('Discarded unpublished changes.');
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rcnwarri-cms-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Downloaded JSON backup.');
  };

  const handleImportFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      await importCmsJson(text);
      showToast('Imported & published CMS backup successfully.');
    } catch {
      showToast('Invalid JSON backup file.');
    } finally {
      if (importInputRef.current) importInputRef.current.value = '';
    }
  };

  const handleUploadWithRegistration = async (file: File, category = 'Uploaded') => {
    const asset = await uploadMediaFile(file, category);
    setDraft((prev) => ({
      ...prev,
      customMedia: [asset, ...prev.customMedia.filter((m) => m.url !== asset.url)],
    }));
    showToast(`Uploaded "${asset.name}" to Media Library.`);
    return asset;
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginAdmin(passcodeInput)) {
      setLoginError('');
      setPasscodeInput('');
    } else {
      setLoginError('Invalid admin passcode. Default passcode is rcnwarri2026.');
    }
  };

  // --- ADMIN ACCESS GATE ---
  if (!isAdminAuthed) {
    return (
      <div className="wa-login-page">
        <div className="wa-login-card">
          <div className="wa-login-brand">
            <img src={cms.imageSlots.logoLight} alt="RCN Warri" className="wa-login-logo" />
            <span className="wa-login-kicker">WEBSITE ADMIN</span>
          </div>
          <h1>RCN Warri Control Center</h1>
          <p className="wa-muted">
            Sign in to control everything published on the public website: Pages, Images, Posts,
            Announcements, Carousels, and Website Sections.
          </p>

          <form onSubmit={handleLoginSubmit} className="wa-login-form">
            <div className="wa-field">
              <label htmlFor="wa-passcode" className="wa-label">
                Admin Passcode
              </label>
              <input
                id="wa-passcode"
                type="password"
                className="wa-input"
                placeholder="Enter admin passcode"
                value={passcodeInput}
                onChange={(e) => {
                  setPasscodeInput(e.target.value);
                  if (loginError) setLoginError('');
                }}
                autoFocus
                required
              />
            </div>

            {loginError && (
              <div className="wa-alert wa-alert--error" role="alert">
                {loginError}
              </div>
            )}

            <button type="submit" className="wa-btn wa-btn--primary wa-btn--full">
              Unlock Website Admin →
            </button>

            <button
              type="button"
              className="wa-btn wa-btn--secondary wa-btn--full"
              onClick={() => loginAdmin(cms.settings.adminPasscode || 'rcnwarri2026')}
            >
              Quick Sign-In (Default Passcode)
            </button>
          </form>

          <div className="wa-login-footer">
            <span className="wa-muted">Default passcode: <code>rcnwarri2026</code></span>
            <Link to="/" className="wa-link">
              ← Back to Public Website
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Stats for Overview
  const stats = [
    {
      label: 'Published Pages',
      value: draft.pages.filter((p) => p.status === 'published').length,
      total: `${draft.pages.length} total`,
      tab: 'pages' as AdminTab,
    },
    {
      label: 'Images in Library',
      value: allMedia.length,
      total: `${draft.customMedia.length} custom`,
      tab: 'images' as AdminTab,
    },
    {
      label: 'Posts & Testimonies',
      value:
        draft.posts.testimonies.filter((t) => t.status === 'published').length +
        draft.posts.articles.filter((a) => a.status === 'published').length,
      total: `${draft.posts.testimonies.length} testimonies · ${draft.posts.articles.length} articles`,
      tab: 'posts' as AdminTab,
    },
    {
      label: 'Announcements',
      value: draft.announcements.items.filter((a) => a.status === 'published').length,
      total: draft.announcements.banner.enabled ? 'Top bar LIVE' : 'Top bar off',
      tab: 'announcements' as AdminTab,
    },
    {
      label: 'Carousel Slides',
      value:
        draft.carousels.homePrograms.filter((x) => x.visible).length +
        draft.carousels.upcomingPrograms.filter((x) => x.visible).length +
        draft.carousels.books.filter((x) => x.visible).length,
      total: '5 interactive carousels',
      tab: 'carousels' as AdminTab,
    },
    {
      label: 'Website Sections',
      value: draft.sections.filter((s) => s.visible).length,
      total: `of ${draft.sections.length} homepage blocks`,
      tab: 'sections' as AdminTab,
    },
  ];

  const currentTabTitle = NAV_ITEMS.find((n) => n.id === activeTab)?.label || 'Overview';

  return (
    <div className="wa-shell">
      {/* Left Sidebar */}
      <aside className={`wa-sidebar${mobileNavOpen ? ' is-open' : ''}`} aria-label="Admin navigation">
        <div className="wa-sidebar__brand">
          <img src={draft.imageSlots.logoLight} alt="RCN Warri" className="wa-sidebar__logo" />
          <div>
            <div className="wa-sidebar__title">WEBSITE ADMIN</div>
            <div className="wa-sidebar__sub">RCN Warri CMS</div>
          </div>
          <button
            type="button"
            className="wa-sidebar__mobile-close"
            aria-label="Close sidebar"
            onClick={() => setMobileNavOpen(false)}
          >
            ×
          </button>
        </div>

        <nav className="wa-sidebar__nav">
          {NAV_ITEMS.map((item) => (
            <button
              key={item.id}
              type="button"
              className={`wa-nav-btn${activeTab === item.id ? ' is-active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setMobileNavOpen(false);
              }}
            >
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="wa-sidebar__footer">
          <div className={`wa-sync-pill wa-sync-pill--${storageMode}`}>
            <span className="wa-sync-dot" aria-hidden="true" />
            <span>
              {storageMode === 'server' ? 'Live Server Sync' : 'Browser Storage Mode'}
            </span>
          </div>
          <div className="wa-sidebar__footer-actions">
            <Link to="/" className="wa-btn wa-btn--secondary wa-btn--sm wa-btn--full">
              View Public Site ↗
            </Link>
            <button
              type="button"
              className="wa-btn wa-btn--ghost wa-btn--sm wa-btn--full"
              onClick={logoutAdmin}
            >
              Sign Out
            </button>
          </div>
        </div>
      </aside>

      {mobileNavOpen && (
        <div
          className="wa-sidebar-backdrop"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Main Workspace */}
      <div className="wa-main">
        <header className="wa-topbar">
          <div className="wa-topbar__left">
            <button
              type="button"
              className="wa-mobile-menu-btn"
              aria-label="Open admin menu"
              onClick={() => setMobileNavOpen(true)}
            >
              ☰
            </button>
            <div>
              <h1 className="wa-topbar__title">{currentTabTitle}</h1>
              <span className="wa-topbar__sub">
                Controls everything published on the public website
              </span>
            </div>
          </div>

          <div className="wa-topbar__right">
            {hasUnsavedChanges ? (
              <span className="wa-dirty-pill">Unsaved changes</span>
            ) : (
              <span className="wa-clean-pill">All changes published</span>
            )}

            {hasUnsavedChanges && (
              <button type="button" className="wa-btn wa-btn--ghost wa-btn--sm" onClick={handleDiscard}>
                Discard
              </button>
            )}

            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="wa-btn wa-btn--secondary wa-btn--sm"
            >
              Preview Site ↗
            </a>

            <button
              type="button"
              className="wa-btn wa-btn--primary wa-btn--sm"
              disabled={saving || !hasUnsavedChanges}
              onClick={() => handlePublish()}
            >
              {saving ? 'Publishing...' : 'Publish Changes'}
            </button>
          </div>
        </header>

        {toast && (
          <div className="wa-toast" role="status" aria-live="polite">
            {toast}
          </div>
        )}

        <div className="wa-content">
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="wa-module">
              <div className="wa-stats-grid">
                {stats.map((st) => (
                  <button
                    key={st.label}
                    type="button"
                    className="wa-stat-card"
                    onClick={() => setActiveTab(st.tab)}
                  >
                    <span className="wa-stat-card__label">{st.label}</span>
                    <strong className="wa-stat-card__val">{st.value}</strong>
                    <span className="wa-stat-card__sub">{st.total}</span>
                  </button>
                ))}
              </div>

              <div className="wa-grid-2">
                <section className="wa-card">
                  <div className="wa-card__header">
                    <div>
                      <h2>Quick Publishing Actions</h2>
                      <p className="wa-muted">Jump straight into any public website area.</p>
                    </div>
                  </div>
                  <div className="wa-quick-grid">
                    <button
                      type="button"
                      className="wa-quick-tile"
                      onClick={() => setActiveTab('pages')}
                    >
                      <strong>Pages &amp; Link Preview</strong>
                      <span>Create custom pages, edit copy &amp; social link preview metadata</span>
                    </button>
                    <button
                      type="button"
                      className="wa-quick-tile"
                      onClick={() => setActiveTab('images')}
                    >
                      <strong>Images &amp; Media Library</strong>
                      <span>Upload images, swap logos, banners &amp; site graphics</span>
                    </button>
                    <button
                      type="button"
                      className="wa-quick-tile"
                      onClick={() => setActiveTab('posts')}
                    >
                      <strong>Posts &amp; Our Testimonies</strong>
                      <span>Publish testimonies, ministry articles &amp; social gallery tiles</span>
                    </button>
                    <button
                      type="button"
                      className="wa-quick-tile"
                      onClick={() => setActiveTab('announcements')}
                    >
                      <strong>Announcements</strong>
                      <span>Toggle top notice bar, homepage popup &amp; noticeboard items</span>
                    </button>
                    <button
                      type="button"
                      className="wa-quick-tile"
                      onClick={() => setActiveTab('carousels')}
                    >
                      <strong>Carousels</strong>
                      <span>Edit Hero, Home Programs, Upcoming Deck, Books &amp; Loop Dial</span>
                    </button>
                    <button
                      type="button"
                      className="wa-quick-tile"
                      onClick={() => setActiveTab('sections')}
                    >
                      <strong>Website Sections</strong>
                      <span>Show/hide, reorder homepage blocks &amp; edit footer/socials</span>
                    </button>
                  </div>
                </section>

                <section className="wa-card">
                  <div className="wa-card__header">
                    <div>
                      <h2>Live Publishing Status</h2>
                      <p className="wa-muted">
                        Last published: {new Date(cms.updatedAt).toLocaleString()}
                      </p>
                    </div>
                  </div>
                  <ul className="wa-status-list">
                    <li>
                      <span>Storage Mode</span>
                      <strong>
                        {storageMode === 'server'
                          ? 'Live Dev/Tunnel Server (public/cms-data.json)'
                          : 'Browser IndexedDB (Export JSON for static deploy)'}
                      </strong>
                    </li>
                    <li>
                      <span>Top Announcement Bar</span>
                      <span
                        className={`wa-badge ${draft.announcements.banner.enabled ? 'wa-badge--published' : 'wa-badge--draft'}`}
                      >
                        {draft.announcements.banner.enabled ? 'Enabled' : 'Off'}
                      </span>
                    </li>
                    <li>
                      <span>Homepage Announcement Popup</span>
                      <span
                        className={`wa-badge ${draft.announcements.popup.enabled ? 'wa-badge--published' : 'wa-badge--draft'}`}
                      >
                        {draft.announcements.popup.enabled ? 'Enabled' : 'Off'}
                      </span>
                    </li>
                    <li>
                      <span>Saved Snapshots</span>
                      <strong>{snapshots.length} revision{snapshots.length === 1 ? '' : 's'}</strong>
                    </li>
                  </ul>
                  <div className="wa-inline-actions" style={{ marginTop: 18 }}>
                    <button
                      type="button"
                      className="wa-btn wa-btn--secondary wa-btn--sm"
                      onClick={handleExportJson}
                    >
                      Export JSON Backup
                    </button>
                    <button
                      type="button"
                      className="wa-btn wa-btn--secondary wa-btn--sm"
                      onClick={() => setActiveTab('settings')}
                    >
                      View History &amp; Backup
                    </button>
                  </div>
                </section>
              </div>
            </div>
          )}

          {/* PAGES */}
          {activeTab === 'pages' && (
            <AdminPagesModule
              draft={draft}
              setDraft={setDraft}
              allMedia={allMedia}
              onUploadFile={handleUploadWithRegistration}
            />
          )}

          {/* IMAGES */}
          {activeTab === 'images' && (
            <AdminImagesModule
              draft={draft}
              setDraft={setDraft}
              allMedia={allMedia}
              onUploadFile={handleUploadWithRegistration}
              onToast={showToast}
            />
          )}

          {/* POSTS */}
          {activeTab === 'posts' && (
            <AdminPostsModule
              draft={draft}
              setDraft={setDraft}
              allMedia={allMedia}
              onUploadFile={handleUploadWithRegistration}
            />
          )}

          {/* ANNOUNCEMENTS */}
          {activeTab === 'announcements' && (
            <AdminAnnouncementsModule
              draft={draft}
              setDraft={setDraft}
              allMedia={allMedia}
              onUploadFile={handleUploadWithRegistration}
            />
          )}

          {/* CAROUSELS */}
          {activeTab === 'carousels' && (
            <AdminCarouselsModule
              draft={draft}
              setDraft={setDraft}
              allMedia={allMedia}
              onUploadFile={handleUploadWithRegistration}
            />
          )}

          {/* WEBSITE SECTIONS */}
          {activeTab === 'sections' && (
            <AdminSectionsModule draft={draft} setDraft={setDraft} />
          )}

          {/* BACKUP, SNAPSHOTS & SECURITY */}
          {activeTab === 'settings' && (
            <div className="wa-module">
              <section className="wa-card">
                <div className="wa-card__header">
                  <div>
                    <h2>Backup, Export &amp; Restore</h2>
                    <p className="wa-muted">
                      Export all website content as JSON for deployment or restore from a previous
                      backup.
                    </p>
                  </div>
                </div>
                <div className="wa-inline-actions">
                  <button type="button" className="wa-btn wa-btn--primary" onClick={handleExportJson}>
                    Download JSON Backup
                  </button>
                  <button
                    type="button"
                    className="wa-btn wa-btn--secondary"
                    onClick={() => importInputRef.current?.click()}
                  >
                    Import JSON Backup
                  </button>
                  <button
                    type="button"
                    className="wa-btn wa-btn--danger"
                    onClick={async () => {
                      if (
                        window.confirm(
                          'Reset all Website Admin content back to default RCN Warri settings?'
                        )
                      ) {
                        await resetToDefaults();
                        showToast('Reset website content to defaults.');
                      }
                    }}
                  >
                    Reset to Defaults
                  </button>
                  <input
                    ref={importInputRef}
                    type="file"
                    accept="application/json"
                    style={{ display: 'none' }}
                    onChange={handleImportFile}
                  />
                </div>
              </section>

              <section className="wa-card">
                <div className="wa-card__header">
                  <div>
                    <h2>Change Admin Passcode</h2>
                    <p className="wa-muted">Update the passcode used to unlock /admin.</p>
                  </div>
                </div>
                <form
                  className="wa-inline-actions"
                  onSubmit={async (e) => {
                    e.preventDefault();
                    if (newPasscode.trim().length < 4) {
                      showToast('Passcode must be at least 4 characters.');
                      return;
                    }
                    const nextDraft: CmsContentState = {
                      ...draft,
                      settings: { ...draft.settings, adminPasscode: newPasscode.trim() },
                    };
                    setDraft(nextDraft);
                    await publishCms(nextDraft, 'Updated admin passcode');
                    setNewPasscode('');
                    showToast('Admin passcode updated and saved.');
                  }}
                >
                  <input
                    type="password"
                    className="wa-input"
                    style={{ maxWidth: 280 }}
                    placeholder="Enter new passcode (min 4 chars)"
                    value={newPasscode}
                    onChange={(e) => setNewPasscode(e.target.value)}
                  />
                  <button type="submit" className="wa-btn wa-btn--primary">
                    Save Passcode
                  </button>
                </form>
              </section>

              <section className="wa-card">
                <div className="wa-card__header">
                  <div>
                    <h2>Revision History ({snapshots.length})</h2>
                    <p className="wa-muted">
                      Every published update creates an automatic rollback snapshot.
                    </p>
                  </div>
                </div>
                {snapshots.length === 0 ? (
                  <div className="wa-empty">
                    No published snapshots yet. Make an edit and click &ldquo;Publish Changes&rdquo;.
                  </div>
                ) : (
                  <div className="wa-stack-sm">
                    {snapshots.map((snap) => (
                      <div key={snap.id} className="wa-snapshot-row">
                        <div>
                          <strong>{snap.label}</strong>
                          <div className="wa-muted wa-text-sm">
                            {new Date(snap.savedAt).toLocaleString()}
                          </div>
                        </div>
                        <button
                          type="button"
                          className="wa-btn wa-btn--secondary wa-btn--sm"
                          onClick={async () => {
                            await restoreSnapshot(snap.id);
                            showToast(`Restored snapshot: ${snap.label}`);
                          }}
                        >
                          Restore Version
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
